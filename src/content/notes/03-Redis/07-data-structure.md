---
title: Redis 有哪些数据结构, 他们的使用场景是什么 ?
volume: redis
chapter: Data Structure
order: 1
updatedAt: 2026-12-1
---

Redis 提供了 5 种基础数据结构, 还有 3 种特殊数据结构.

- String: 用来缓存对象, 利用 `INCR` 做计数器, 实现分布式锁.

- List: 用来实现简易的消息队列, 用 `LTRIM` 维护用户最新 n 条消息.

- Hash: 保存需要经常修改的对象, 如保存购物车对象 (key = userId, field = goodsID, value = count).

- Set: 用来实现点赞功能, 天然去重. 用 `SINTER` 命令求交集做共同好友.

- ZSet: 实现排行榜. `score` 存时间戳, 轮询取出小于当前时间的元素进行处理.

如果数据量特别大, 我们可以用 Bitmap 做签到, 极省内存. 用 HyperLoglog 做 UV (Unique Visitor) 仅占用 12KB.