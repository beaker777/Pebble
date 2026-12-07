---
title: 为什么 Key 要设计成弱引用 ?
volume: juc
chapter: Thread Local
order: 2
updatedAt: 2026-12-4
---

如果将 key 设计为强引用, 只要线程不死, 这个 ThreadLocal 永远也不会被回收.

设计为弱引用, 只要外部没有强引用了, 下次 GC 的时候就会将 ThreadLocal 回收掉, key 变为 null.

## 为什么设计成弱引用还会内存泄露

虽然 key 会被释放掉但 value 一直被 ThreadLocalMap 强引用.

即使 get()/set() 方法可以顺便清理掉 `key == null` 的 value, 但这只是**兜底方法**, 如果长时间未调用这些方法 value 还是不会被清理.

更常见的情况是我们将 ThreadLocal 声明为 `static final`, 此时 key 不会被清理, value 一直占用内存.

因此最稳妥的方法是及时调用 `threadLoacl.remove()`, 防止内存泄露.