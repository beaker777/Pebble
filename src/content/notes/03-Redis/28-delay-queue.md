---
title: Redis 怎么实现延时队列 ?
volume: redis
chapter: Application
order: 6
updatedAt: 2026-12-2
---

Redis 实现延时队列最经典的方案是利于 ZSet 实现, 它的 `score` 保存时间戳, 从而实现自动排序.

## 实现

将任务的具体内容作为 ZSet 的 member, 任务执行的时间戳作为 ZSet 的 score.

消费者启动一个线程轮询 ZSet 获取时间戳小于等于当前时间的 member, 进行消费.

## 如果解决并发问题

在并发场景下, 直接查询很容易导致一个任务被多个消费者获取.

我们必须使用 Lua 脚本保证原子性, 先进行查询, 查询到符合条件的任务直接用 ZREM 删除. 只有删除成功的消费者才能执行任务.