---
title: 什么是 STW ?
volume: jvm
chapter: Garbage Collection
order: 4
updatedAt: 2026-12-7
---

STW (Stop The World) 是在 GC 时产生的一种特殊状态.

当 GC 发生时, JVM 会强制暂停所有用户线程, 只有 GC 线程在工作, 整个系统就像卡死了一样.

## STW 作用

如果垃圾回收时线程还在运行可能会更新已经分析过的部分.

比如本来是 A -> B -> C, GC 已经分析完 A 准备开始分析 B, 用户线程突然将关系改为 A -> C.

由于 GC 不能回头扫描, 就会回收掉正在被引用的 C 对象.

