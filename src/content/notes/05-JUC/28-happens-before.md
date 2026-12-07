---
title: 什么是 happens before ?
volume: juc
chapter: JMM
order: 2
updatedAt: 2026-12-4
---

happens before 是 JMM 定义的一套规则, 用来限制操作之间的可见性.

需要注意该规则并不是严格限制时间上的执行顺序, 如果后面的操作与前面的操作没有形成依赖, 那么我们允许进行重排序.

常见的 happens before 规则:

- 程序顺序: 在同一个线程内, 前面的代码 happens before 后面的代码.

- volatile 规则: 对 volatile 的写操作 happens before 读操作.

- 锁规则: 对一把锁的解锁操作 happens before 后面的加锁操作.

- 传递规则: A happens before B, B happens before C, 那么 A happens before C.