---
title: InheritableThreadLocal 在线程池中有什么问题 ?
volume: juc
chapter: Thread Local
order: 4
updatedAt: 2026-12-4
---

在线程池环境下, 我们严禁使用 InheritableThreadLocal, 因为它会导致严重的上下文污染.

- 假如第一个请求进来, 创建核心线程继承父线程的消息, ThreadLocal 保存 UserA 的信息.

- 第二个请求进来, 复用核心线程, 此时 UserB 可能看到 UserA 的信息.

我们通常会在线程池场景下引入阿里巴巴的 TransmittableThreadLocal 来解决这个问题.