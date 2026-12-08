---
title: G1 对比 CMS 有什么优势 ?
volume: jvm
chapter: Garbage Collection
order: 6
updatedAt: 2026-12-7
---

我认为 G1 相比于 CMS 的优势主要体现在三个方面:

## 内存碎片问题

- CMS 采用标记清除算法, 会产生大量的内存碎片, 当碎片过多时保存大对象就会触发 Full GC.

- G1 采用 Region 之间是标记复制算法, 从集体上看是标记整理算法, 避免了内存碎片, 减少 Full GC 风险.

## 可预测的停顿

- CMS 的停顿时间是不可控的, 会随着堆内存线性增长.

- G1 可以指定停顿时间, 回收时会统计回收收益最高的 Region, 在预算的时间内回收.