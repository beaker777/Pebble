---
title: 为什么阿里开发手册禁止使用 JDK 自带的线程池 ?
volume: juc
chapter: Thread Pool
order: 8
updatedAt: 2026-12-4
---

这个策略主要是为了规避 **OOM**, 虽然 Java 提供的默认线程池非常方便, 但他在实际生产中是非常危险的.

## 队列无界

以 FixedThreadPool 为例, 它的队列没有限制最大容量.

如果由于任务处理缓慢会无限制的积压在任务队列中, 最终导致 OOM, 整个服务宕机.

## 线程数无界

以 CachedThreadPool 为例, 它的最大线程数是 Integer.Max_Value.

如果任务提交速度极快, 可能瞬间创建成千上万个线程, 不仅会浪费大量 CPU 资源在上下文切换上, 最终还会导致 OOM.