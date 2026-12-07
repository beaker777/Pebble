---
title: synchronized 和 ReentrantLock 有什么区别 ?
volume: juc
chapter: Lock
order: 3
updatedAt: 2026-12-4
---

这两者都是可重入锁, 主要区别如下.

## 层级不同

synchronized 是 Java 的关键字, 依赖 Monitor 对象实现.

ReentrantLock 是 JDK 的 API 类, 是基于 AQS 实现的软件层面的锁.

## 使用方式不同

synchronized 是自动加锁和释放锁的, 使用起来相对简单.

ReentrantLock 需要手动 lock 和 unlock, 为了防止死锁, 需要在 **finally** 中释放锁.

## 功能丰富度不同

ReentrantLock 相比 synchronized 增加了 3 个功能:

- 实现了公平锁: ReentrantLock 支持通过参数设置为公平锁.

- 超时获取: ReentrantLock 的 tryLock 方法允许等待超过指定时间后就放弃等待.

- 多条件唤醒: synchronized 只支持一个 waitSet, ReentrantLock 可以通过 Condition 设置多个 WaitSet 单独唤醒.