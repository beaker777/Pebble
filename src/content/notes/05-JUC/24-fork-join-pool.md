---
title: 什么是 ForkJoinPool ?
volume: juc
chapter: Thread Pool
order: 9
updatedAt: 2026-12-4
---

ForkJoinPool 是专门用来处理 "分而治之" 任务的线程池, 它和常规的 ThreadPool 有三个区别.

## 设计初衷不同

- ThreadPool 适合用来处理互相独立, 耗时较短的任务, 如 Web 请求等.

- ForkJoinPool 适合执行可以递归拆分的任务, 比如大数据排序, 计算密集型任务.

## 任务队列不同

- ThreadPool 维护一个公共队列, 所有线程都去这个队列获取任务, 在高并发时会有锁竞争.

- ForkJoinPool 每个线程都有自己的任务队列, 任务是分散存储的, 减少了资源的竞争.

## 调度算法不同

ForkJoinPool 实现了**工作窃取算法**.

线程优先处理自己的任务, 当自己的任务全部执行完毕, 会去其他线程任务队列的**头部**窃取任务执行, 本线程优先执行队列尾部的任务.