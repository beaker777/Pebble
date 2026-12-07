---
title: 父子线程之间如何通信 ?
volume: juc
chapter: Thread Local
order: 3
updatedAt: 2026-12-4
---

在 Java 中父子线程之间进行通信一般有两种方式.

## 基于共享变量

父子线程之间共享同一个变量. 为了保证可见性我们通常会使用 `volatile` 修饰变量, 或者加 synchronized 锁保证线程安全.

## 基于 InheritableThreadLocal

当我们使用 InheritableThreadLocal 时, 子线程会拷贝父线程中的全部 ThreadLocal 变量.

通常用来将 RequestId 或 UserId 传给子线程, 保证日志不断层.