---
title: Stdio 类型的 MCP 是如何优雅退出的 ?
volume: agent-basic
chapter: Agent Basic
order: 6
updatedAt: 2026-12-4
---

调用 mcp 的 close 方法时不会直接关闭进程, 这样会导致它的所有子进程与主进程失去联系, 变成孤儿进程.

## 清理顺序

这里最核心的地方是将进程树中的进程全部记录下来, 保证后续可以全部关闭, 排序只是锦上添花.

我们会遍历进程树, 按照进程的深度从深到浅的顺序排序, 优先清理叶子节点.

需要注意的是这里不能直接按照 PID 大小排序, 原因是 OS 的 PID 存在回绕, 会导致子进程的 PID 更小.

## 清理进程

清理进程的时候我们优先发送 SIGTERM 尝试优雅退出, 整个进程树共用 2s 的时间.

如果超时还未退出完, 对每个子进程发送 SIGKILL 强制退出.

## clearOrphans

当第一次启动 mcp 时, 每次调用 send 时如果上次刷新进程树超过 5s, 我们都会刷新一次.

所有的进程除了记录在 tracked 中, 还会持久化到文件, 记录 ownerPid, ownerStart, start.

如果 PaiCLI 非正常关闭, 而是被任务管理器强杀或终端直接崩溃, 没有调用 close 就会由 clearOrphans 负责清理.

- 通过比对 ownerPid, ownerStart 确保多开 PaiCLI 窗口共用一个 PID 文件时不会误删.

- 对于 PID 一致的进程, 由于 OS 分配 PID 存在回绕的情况, 还会额外比较 start 避免误删.

## 好处

虽然我们可以直接遍历 tracked 逐个删除, 但那样做可能会先关闭外层不那么占用资源的进程.

如果主进程执行到一半出现错误, 此时真正最消耗资源的子线程仍然没有被删除.