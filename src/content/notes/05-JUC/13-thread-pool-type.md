---
title: 线程池有哪些类型 ?
volume: juc
chapter: Thread Pool
order: 7
updatedAt: 2026-12-4
---

Java 主要提供了 4 种线程池, 在 `Java 8` 之后扩充为 5 种.

## FixedThreadPool

`核心线程数 = 最大线程数`, 特点是线程数固定, 适合流量比较稳定的业务.

缺点是使用无界队列, 大量任务堆积在队列可能导致 OOM.

## CachedThreadPool

`核心线程数 = 0, 最大线程数 = Max_Value`, 适合执行大量, 短时间的任务.

缺点是如果任务提交速度极快, 它会创建成千上万个线程, 直接耗尽系统资源.

## SingleThreadPool

`核心线程数 = 最大线程数 = 1`, 能够保证任务 FIFO, 适合需要任务顺序执行的场景.

缺点是使用无界队列, 大量任务堆积在队列可能导致 OOM.

## ScheduledThreadPool

用于定时执行任务, 替代了 Timer 类, 更加安全.

## WorkStealingPool

他是基于 ForkJoinPool 实现的, 实现了工作窃取算法, 适合执行非常耗时的并行计算任务.