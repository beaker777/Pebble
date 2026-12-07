---
title: 锁升级的过程是怎样的 ?
volume: juc
chapter: Lock
order: 2
updatedAt: 2026-12-4
---

synchronized 的锁升级主要分为四个阶段.

## 无锁 (0 | 01)

此时对象刚被 new 出来, 还没被加过锁. 锁的偏向位为 `0`, 标志位为 `01`.

## 偏向锁 (1 | 01)

当线程 A 尝试获取锁, JVM 通过一次 CAS 将线程 ID 写入 Mark Word, 后续线程 A 再尝试获取锁只需要比较一下即可.

当线程 B 尝试获取锁, JVM 等到 STW 检查线程 A 的状态, 如果线程 A 还在运行, 升级为轻量级锁.

## 轻量级锁 

线程 A 创建 Lock Record, 保存 Mark Word. 通过 CAS 将 Mark Word 改为指向 Lock Record 的指针.

当线程 B 尝试 CAS 超过一定次数, 或出现第三个线程前来竞争, 升级为重量级锁.

## 重量级锁

由 JVM 创建一个 Monitor 对象, 将 Mark Word 改为指向 Monitor 的指针.

抢不到锁的线程进入 cxq 或 EntryList 被操作系统挂起休眠, 等待锁释放时再唤醒.