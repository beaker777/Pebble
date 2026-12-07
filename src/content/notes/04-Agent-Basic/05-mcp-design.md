---
title: Agent 的 MCP 是如何设计的 ?
volume: agent-basic
chapter: Agent Basic
order: 5
updatedAt: 2026-12-4
---

以用于使用浏览器的 chrome-devtools 为例.

## 生成和加载配置

### 创建配置文件

检查 ~/.paicli/mcp.json 是否存在, 如果不存在创建文件并写入 mcp 配置.

```json
{
  "mcpServers": {
    "chrome-devtools": {
      "command": "npx",
      "args": ["-y", "chrome-devtools-mcp@latest", "--isolated=true"]
    }
  }
}
```

### startAll

接下来调用 `mcpServerManager.startAll()` 方法.

该方法线程池的设计很谨慎:

- 使用了**守护线程**防止用户想直接关闭 CLI, 但 mcp 仍然在启动导致无法退出. 

- 使用了**自定义的线程池**, 防止 CompletableFuture 直接提交给 commonPool 影响其他任务.

接下来将每个 mcp 的启动任务交给 CompletableFuture 提交, 使用 `allOf` 聚合成一个 CompletableFuture.

使用 shutdown 退出 threadPool, 如果后台还有正在运行的 mcp 启动线程不会被立即回收, 等待运行完自行回收.

### start

对每个 mcpServer 逐个调用 `start(server)` 方法.

对于项目目录下的 mcp 需要用户手动执行 /mcp trust 命令后我们才会启动, 默认情况下 isTrusted 判断为 false.

trust 会将 mcp 配置的 SHA-256 指纹写入 ~/.paicli/mcp-trust.json, 再次调用 isTrusted 即可返回 true.

判断为可信后将 server 状态设置为 `STARTING`, 开始正式启动 mcp.

- 根据 mcp 类型分配 `transport` (配置 url 的是 http, 配置 command 的是 stdio) , 初始化 mcp Client.

- 接着 `client.initialize()` 进行握手, 拿到 mcp capabilities 后再发 notifications/initialized 通知.

- 注册 NotificationRouter, 负责热更新工具, 将发生变化的 mcp resource 无效化.

- 获取 mcp 的所有工具, 如果 mcp 支持 resource 还会将 mcp resource 保存进缓存.

- 将 mcp 的工具注册到 ToolRegistry, 如果支持 resource 还会额外注册两个虚拟工具 `list` 和 `read`.

最后将 server 的状态切换到 `READY`.