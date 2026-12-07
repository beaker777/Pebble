---
title: 线程池有哪些拒绝策略 ?
volume: juc
chapter: Thread Pool
order: 6
updatedAt: 2026-12-4
---

Java 提供了四种拒绝策略.

## AbortPolicy

这是线程池的默认策略, 直接抛出 RejectedExecutionException, 适合那些需要及时感知系统瓶颈的场景.

## CallerRunsPolicy

将任务交给提交任务的线程执行, 适合不允许丢失数据的线程执行.

## DiscardPolicy

不做出任何处理, 适合那些不太重要的业务, 比如收集某些非核心的日志.

## DiscardOldestPolicy

丢弃掉队列里等待最久的任务 (也就是队头), 适合关注 "最新数据" 的业务. 在 priorityQueue 中会丢弃最优先的任务, 需要谨慎使用.