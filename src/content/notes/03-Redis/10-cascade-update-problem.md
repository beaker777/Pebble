---
title: ListPack 如何解决连锁更新 ?
volume: redis
chapter: Data Structure
order: 4
updatedAt: 2026-12-2
---

## ZipList 的缺陷

ZipList 为了支持双向遍历, 在每个节点的头部设置了 `prev_len` 字段保存上一个节点的长度.

prev_len 是一个变长字段, 长度为 1B 或 5B, 分界线是 254B.'

这就导致如果有一连串长度在 250- 253B 之间的数据, 如果在头部插入一个 255B 的数据就会触发连锁更新. 插入操作从 O(n) 退化到 O(n^2).

## ListPack 的优化

ListPack 重新设计了节点, 移除了 `prev_len`, 添加了 `back_len` 字段保存本节点的总长度.

通过 `back_len` 字段支持逆序遍历的同时不会被前一个节点影响, 彻底避免连锁更新问题.