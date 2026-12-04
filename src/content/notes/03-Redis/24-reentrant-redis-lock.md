---
title: Redisson 的分布式锁是可重入的吗, 是如何实现的 ?
volume: redis
chapter: Application
order: 4
updatedAt: 2026-12-2
---

Redisson 的锁是可重入的, 它底层依赖于 Hash 结构和 Lua 脚本实现.

## Hash

普通的分布式锁使用 String 存储, Redisson 选择使用 Hash 实现分布式锁.

Hash 的 `key` 是锁的名字, `filed` 是 客户端 ID + 线程 ID, `value` 是重入次数.

## Lua

为了保证并发安全, Redis 将加锁和释放锁的逻辑封装在 Lua 脚本中, 发送给 Redis 执行:

- 加锁: 加锁时判断锁是否存在, 不存在就创建 Hash 将 value 置为 1. 如果存在且 filed 匹配, 将 value + 1.

- 解锁: 将 value - 1, 只有减为 0 时, 才会执行 DEL 命令真正释放锁.