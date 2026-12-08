---
title: 强引用, 软引用, 弱引用, 虚引用的区别是什么 ?
volume: jvm
chapter: Garbage Collection
order: 2
updatedAt: 2026-12-7
---

这四种引用的区别是 GC 发生时的回收策略不同.

## 强引用

这是最常见地引用, 比如 `User u = new User();`.

强引用的对象不会在 GC 时被回收, JVM 宁愿抛出 OOM 也不会动它.

## 软引用

它描述的是有用但非必须的对象, 需要用 `SoftReference` 包裹.

软引用的对象在内存充足时不会被回收, 如果内存不足 GC 才会回收掉软引用的对象.

## 弱引用

它的强度比软引用更低, 需要用 `WeakReference` 包裹.

弱引用的对象即使内存充足, 也会在 GC 时直接被回收掉, 最典型的是 ThreadLocal 的 key.

## 虚引用

它是最弱的, 需要用 `PhantomReference` 包裹.

我们通过 phantomRef.get() 获取对象的时候永远返回 null, 唯一的作用就是在对象被回收时收到通知.