---
title: 介绍一下并行流, 它使用什么线程池 ?
volume: juc
chapter: Thread Pool
order: 2
updatedAt: 2026-12-4
---

并行流是 Java Stream API 提供的能力, 通过 `list.parallelStream` 调用. 它底层基于**分治思想 (Fork/Join)**.

使用 Spliterator (迭代分割器) 把数据源切分成多个小块, 交给多个线程并行执行, 最后把各部分结果合并.

## 使用的线程池

默认使用的是 JVM 全局共享的 `ForkJoinPool.commonPool()`.

- 默认线程数: `CPU 核心数 - 1`, 之所以减一是因为主线程也会参与计算, 加起来正好等于 CPU 核心数.

- 核心算法: 底层使用**工作窃取**算法, 每个线程维护一个双端队列, 空闲线程会窃取其他线程队列另一端的任务.

需要注意的是, 由于 commonPool 是整个 JVM 全局共用, 严禁在里面执行 IO 型任务, 导致其他业务卡死.