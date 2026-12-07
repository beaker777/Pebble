---
title: CountdownLatch 和 CyclicBarrier 有什么区别 ?
volume: juc
chapter: Concurrent Tool
order: 1
updatedAt: 2026-12-4
---

## 底层实现不同

CountDownLatch 基于 AQS 实现, 使用 state 维护计数, 调用 await 的线程在 CLH 队列中等待.

CyclicBarrier 是基于 ReentrantLock 和 Condition 实现的, 是更高级的封装.

## 功能不同

等待的主体不同:

- CountDownLatch 倾向于一个或多个线程**等待其他线程**全部完成后再运行.

- CyclicBarrier 侧重于多个线程**互相等待**, 全部就绪后再运行.

复用性不同:

- CountDownLatch 在归零之后无法再次使用, 想再使用只能 new 一个新的.

- CyclicBarrier 是可循环的, 在归零之后会重置回最开始的数字, 可以多次使用.