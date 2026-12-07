---
title: 如何实现 synchronized ?
volume: juc
chapter: Lock
order: 1
updatedAt: 2026-12-4
---

synchronized 实现锁主要分为两个层面.

## 字节码层面

通过反编译 Java 代码, 我们可以发现 synchronized 代码块的前后分别被插入了 `monitorenter` 和 `monitorexit` 命令.

前者表示尝试获取锁, 后者表示代码块执行完毕尝试释放锁.

## 锁升级

为了解决重量锁开销过大的问题, Java 提供了锁升级机制.

- 偏向锁: 在第一次加锁的时候用 CAS 将**当前线程 ID** 写入 Mark Word, 后续只需要比较线程 ID 是否一致即可.

- 轻量级锁: 线程在自己的**栈帧**创建一个 Lock Record 保存原本对象 Mark Work. 将 Mark Word 通过 CAS 更改为指向 Lock Record 的指针.

- 重量级锁: 创建一个 ObjectMonitor, Mark Word 改为指向 Monitor 的指针, 抢不到锁的线程被操作系统挂起.

> 在 Java 中每个线程私有自己的栈内存, 共享 JVM 的堆内存, 这是多线程能实现共享的基础.
> 
> 典型场景是 Spring 中的单例 Bean, 整个堆内存只有一个对象, 此时就会存在竞争.