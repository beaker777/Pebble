---
title: 什么是 ThreadLocal, 如何实现 ?
volume: juc
chapter: Thread Local
order: 1
updatedAt: 2026-12-4
---

ThreadLocal 是用来实现**多线程间数据隔离**的工具.

它为每个线程提供一个独立的变量副本, 每个线程只能读写自己的那份数据, 互不干扰.

在 Web 项目中经常用来保存用户登录消息, 实现跨方法跨类的传递消息, 不需要在方法中传递参数.

## 底层实现

每个 Thread 对象内部维护了一个 ThreadLocalMap<ThreadLocal, Value>.

ThreadLocalMap 并没有真正实现 Map 接口, 它底层基于一个 Entry 数组, key 是 ThreadLocal, value 是线程的本地变量.

ThreadLocalMap 计算 key 的 hash 后对 Entry 数组的长度取模得到 key 在数组中的位置. 使用**开放定址法**解决哈希冲突.