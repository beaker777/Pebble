---
title: Redis 的 String 如何实现 ?
volume: redis
chapter: Data Structure
order: 2
updatedAt: 2026-12-1
---

Redis String 的实现分为 **外层编码** 和 **底层 SDS** 两层.

## 外层编码 redisObject

- 对于 8B 以内的数字, 可以直接保存在 redisObject 中, 无需创建 SDS.

- 对于长度 <= 44B 的字符串, 将 redisObject 和 SDS **分配在一块内存里**, 只需一次内存分配.

- 对于长度 > 44B 的字符串, 需要将 redisObject 和 SDS **做 2 次内存分配**, `ptr` 指向 SDS 位置.

## 底层 SDS

底层没有使用 C 语言的原生字符串, 而是自研了 SDS (Simple Dynamic String).

- O(1) 获取长度: C 语言获取字符串长度需要遍历, 是 O(n) 的. Redis 作为高性能数据库不能接受这种开销, 所以使用 `len` 字段保存字符串长度.

- 二进制安全: 靠 len 判断字符串末尾而不是 "/0", 使得 Redis 可以安全保存二进制数据.

- 减少内存重分配开销: **空间预分配** 会在长度 < 1MB 时翻倍分配空间, **惰性释放** 在字符串缩短时不会立即释放空间, 防止频繁重分配.