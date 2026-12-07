---
title: MCP 的通信协议是如何设计的 ?
volume: agent-basic
chapter: Agent Basic
order: 5
updatedAt: 2026-12-4
---

项目中根据 mcp 的类型, 设计了 StreamableHttpTransport 和 StdioTransport 两种类型.

底层使用了我们自己实现的 Json-RPC 协议, 可以大致分为**业务层, 协议层, 传输层**.

项目中 McpServer, McpClient, JsonRpcClient 是一一对应的.

## 连接 JsonRpcClient 与 McpTransport

JsonRpcClient 负责把业务封装成 Json-RPC 报文.

初始化时将 McpTransport 的 `onReceive()` 设置为自己的 handelMessage 方法, 实现了解耦连接.

`onReceive()` 负责将 handleMessage 注册为 listener.

## 解决双向通知死锁

### 通知死锁

JsonRpcClient 允许 mcp 主动向 PaiCLI 发送信息, mcp 状态发生变化时可以主动发送 notification.

stdio 的 stdout read 线程会读取到 Json-Rpc 请求, 并调用 `listener.accept(message)` 来处理.

listener 实际上是 JsonRpcClient 的 handle 方法, 底层由 NotificationRouter 实现, 它会异步调用另一个线程来发送 Json-Rpc 请求.

避免了 stdout read 线程内部发送请求, 但 stdout reader 此时被阻塞造成死锁.

### PING 死锁

mcp 向 PaiCLI 发起一次 PING 请求, 如果该请求由 stdout read 线程自己回复.

假如此时 stdin 已满, PING 回复无法写入, 就会导致卡死. 使用另一个线程异步写入 PING 回复, 避免死锁.

## 工作流程

调用 JsonRpcClient 的 request 时需要传入 method, params, time.

- 先从 AtomicInteger 获取到 id, 将本次 request 封装成 CompletableFuture 注册到 pending.

- 设置一个定时任务, 如果 60s 后 request 还在 pending 中就将他移除, 并塞入一个 TimeoutException.

- 调用 `transport.send()`, 等待 timeout + 1 s 获取 CompletableFuture 返回值.

两种 transport 类型各自重写了 `send()` 方法:

- Stdio: 向子进程的 outputStream 中写入一行 Json-RPC 请求, 由 Node.js 程序负责处理

- Http: 向 mcp 配置的 url, 发送一个 Post 请求, 如果返回结果中携带了新的 sessionId 就更新.

两种 transport 最后都会调用 `listener.accept(message)` 处理 JSON-Rpc 结果:

- 如果结果**包含 method** 且**无 id** 表明是 mcp 主动发出的通知, 交给 NotificationRouter 执行.

- 如果结果**包含 method** 且**有 id** 表明是 mcp 主动发起的请求 (如 ping), 交给另一个线程异步向 mcp 回复.

- 如果结果**无 method**, 说明是对客户端请求的回复, 提取 requestID 将 result 填充到 CompletableFuture.

> 这里的命名非常诡异, 需要记住 Process 的 Stream 视角是主进程对子进程的, 而 Stdio 的视角是 mcp 对主进程的.
>
> Stdio 类型的 mcp 在启动时会创建一个子进程, 子进程会自动部署好 command 对应的 Node.js 程序.
>
> 接下来 Node.js 会监听子进程的 stdin, 处理命令后将结果写入 stdout.

## 异常处理

为 Stdio 类型的 mcp 提供 unexpectedClose 监听, 处理意外退出.

### failPending

负责在子进程关闭后, 将 JsonRpcClient 所有等待回复的请求全部传入 IOException 并完成.

如果没有 failPending 可能子进程在第 1s 就崩溃了, 但 PaiCLI 需要等待 60s 才放弃.

### onServerDied

当子进程关闭后回调这个方法, 尝试重启 mcp, 按指数退避 1 -> 2 -> 4 秒尝试最多三次.

超过三次还是重启失败提示用户通过 /mcp logs 查询日志或 /mcp restart 手动重启.

### startHeartbeatOnce

McpServerManager 第一次启动 mcp 时调用这个方法.

每隔 30s 对所有 stdio 类型的 mcp PING 一次, 如果连续两次没有接收到结果, 判断为 mcp 下线.

心跳检测会在 mcp 忙时避让, 主要是出于大多 mcp server 都是单线程的, 如果正在执行一个耗时比较久的任务可能被误杀.