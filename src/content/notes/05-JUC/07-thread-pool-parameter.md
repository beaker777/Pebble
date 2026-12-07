---
title: 线程池有哪些核心参数 ?
volume: juc
chapter: Thread Pool
order: 3
updatedAt: 2026-12-4
---

线程池一共有 7 个核心参数, 大致可以分为三类.

## 工作线程配置

- corePoolSize: 核心线程数, 即使空闲也不会被回收.

- maximumPoolSize: 最大线程数, 限制当核心线程已满时额外创建的线程数量.

- keepAliveTime: 非核心线程的保活时间, 线程等待超过这个时间还没有任务直接销毁.

- unit: 保活时间的单位.

## 等待队列配置

- workQueue: 用于存放因为线程不足需要等待的任务.

## 兜底和辅助参数

- threadFactory: 用来创建线程, 我们通常会自定义它来给线程设置有意义的名字, 用于后续排查.

- handler: 当等待队列已满, 线程池就会使用 handler 来处理新任务.