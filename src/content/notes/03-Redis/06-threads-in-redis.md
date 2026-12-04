---
title: 整个 Redis 进程有哪些线程 ?
volume: redis
chapter: Basic
order: 6
updatedAt: 2026-12-1
---

虽然我们常说 Redis 是单线程的, 然而这是指 Redis 的核心命令执行是单线程的.

实际上 Redis 进程是多线程的, 主要可以分为三类线程:

## 主线程

主线程是 Redis 的核心线程, 负责处理网络事件循环, 以及 **执行所有的读写命令**.

## 后台 BIO 线程

启动 Redis 进程时, 为了防止阻塞主进程, 会同时在后台开启三个 BIO 线程:

- bio_close_file: 负责关闭大文件.

- bio_fsync_aof: 负责 AOF 的磁盘同步操作.

- bio_lazy_free: 负责异步释放大对象的内存, 解决 big key 的阻塞问题.

## IO 辅助线程

这是在 Redis 6.0 后引入的线程, 用来提高网络吞吐量. 

默认 **只负责写** 网络数据, 如果需要多线程读需要另外配置, 不负责执行命令.