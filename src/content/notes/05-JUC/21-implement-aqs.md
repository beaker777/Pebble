---
title: AQS 的底层原理是怎样的 ?
volume: juc
chapter: Lock
order: 4
updatedAt: 2026-12-4
---

AQS (AbstractQueuedSynchronizer) 是 JUC 的基石, ReentrantLock, CountdownLatch, Semaphore 都是基于它实现的.

## 底层结构

AQS 包含一个 `volatile state` 用来表示 AQS 的状态, 还包含一个 CLH 队列, 用来存放获取不到资源的阻塞线程.

## 工作流程

以 ReentrantLock 的工作流程为例:

- 尝试获取锁: CAS 尝试将 state 由 0 改为 1, 如果是重入直接通过 CAS + 1.

- 获取锁失败: 将线程封装为一个  Node 节点, 放在 CLH 队列的尾部.

- 进入队列: 
  - 线程 B 进入到队列发现前一个节点是哨兵节点, 尝试再获取一次锁, 如果获取失败将前一个节点打上 Signal 标记.

  - 打上标记后再尝试获取一次锁, 获取失败后线程 B 进入休眠. 线程 C 进入队列, 前一个节点不是哨兵节点, 打上 Signal 之后直接休眠.

  - 线程 A 释放锁后发现哨兵节点有 Signal 唤醒线程 B, 线程 B 成为新的哨兵节点.

  - 等待线程 B 执行完发现哨兵节点有 Signal 唤醒线程 C.