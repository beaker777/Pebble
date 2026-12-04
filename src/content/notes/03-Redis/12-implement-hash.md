---
title: Hash 是如何实现的 ?
volume: redis
chapter: Data Structure
order: 6
updatedAt: 2026-12-2
---

Hash 的实现底层依赖 **ZipList** 和 **Hashtable** 两种数据结构.

## ZipList

当键值对数小于 512 个, 且每个 field 和 value 的大小都小于 64B 的时候会使用 ZipList.

使用一块连续的内存来保存 Hash, filed 和 value 紧挨着存储.

## Hashtable

底层是 **数组 + 链表** 的设计, 通过拉链法解决哈希冲突. 最核心的设计是内置了两张哈希表 ht[0] 和 ht[1].

hashtable 的扩容需要结合情况具体判断 (负载因子 = ht[0].used / ht[0].size):

- 后台没有进行 AOF 重写和 bgsave 的时候, 负载因子 >= 1 就扩容.

- 为了避免 CoW 导致内存暴涨, 当后台正在进行 AOF 重写或 bgsave 时, 负载因子 >= 5 才扩容.

**渐进式 Rehash**, 扩容会将数组的长度扩大, 这就导致需要进行 rehash:

- 开启: 为 ht[1] 分配空间, 把 `rehash_idx` 从 -1 设置为 0.

- 迁移: 每次请求时, 将 `rehash_idx` 对应桶的数据迁移到 ht[1] 中, 然后 `rehash_idx ++`.

- 收尾: 当 ht[0] 彻底清空后, 将 ht[1] 设置为新的 ht[0], 同时情况 ht[1], 将 `rehash_idx` 置为 -1.

在执行渐进式 rehash 期间, 删改查会同时搜索两张表, 新增数据直接写到 ht[1].