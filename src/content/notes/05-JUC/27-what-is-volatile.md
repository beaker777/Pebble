---
title: volatile 的作用是什么, 如何理解 JMM ?
volume: juc
chapter: JMM
order: 1
updatedAt: 2026-12-4
---

这个问题分为两部分, volatile 的作用和对 JMM 的理解.

## volatile

volatile 是 Java 中**最轻量的同步**手段, 主要用来解决并发编程中的两个问题:

- 可见性: volatile 保证对共享变量的修改会直接刷新到主内存, 线程读取时必须从主内存将变量刷新到本地.

- 有序性: volatile 通过插入屏障来保证指令执行顺序, 避免重排序导致的并发问题.

注意 volatile 并不能保证原子性.

## JMM

JMM 是一种抽象概念, 它定义了 Java 中主内存与线程本地内存之间的关系.

它的核心思想是共享变量存在于主内存, 线程操作的只是这些变量在本地的副本.