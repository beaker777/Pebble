---
title: 为什么在竞争激烈的场景下 AtomicInteger 性能会下降 ?
volume: juc
chapter: Concurrent Tool
order: 2
updatedAt: 2026-12-4
---

在高并发场景中, n 个线程同时尝试更新 AtomicInteger 只有一个线程能成功.

其余线程并不会被挂起, 而是一直在 CAS 自旋, 造成大量的 CPU 开销.

## 解决方案

使用 JDK 8 引入的 LongAdder.

LongAdder 在没有竞争的时候会直接 CAS 更新 base, 发生 CAS 冲突时初始化一个 cell 数组.

每个线程根据自己的哈希值 CAS 更新对应 cell 的槽位, 如果发生 hash 冲突严重时就对 cell 数组进行扩容.

最后获取 LongAdder 值的时候调用 sum() 方法, 将 base 和 cell 累加在一起.