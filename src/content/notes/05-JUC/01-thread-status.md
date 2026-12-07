---
title: Java 线程有哪些状态 ?
volume: juc
chapter: Basic
order: 1
updatedAt: 2026-12-4
---

Java 中的线程一共有 6 个状态:

- New: 线程刚被 new 出来, 还没有调用 `start` 时的状态.

- Running: Java 中的 Running 状态包含就绪和正在运行中的线程两种状态.

- Blocked: 当线程正在等待获取 synchronized 锁时的状态.

- Waiting: 当线程调用 `wait` 或 `join` 方法将自己挂起的状态, 它需要等待被 `notify` 显式唤醒.

- Timed Waiting: 线程调用 `wait(time)` 或 `sleep(time)` 将自己挂起的状态, 有一个超时机制.

- Terminated: 线程运行彻底结束, 或线程**抛出异常**, 生命周期终结.