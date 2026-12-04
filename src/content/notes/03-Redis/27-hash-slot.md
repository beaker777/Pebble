---
title: Redis 的哈希槽为什么是 16384 个 ?
volume: redis
chapter: High Availability
order: 2
updatedAt: 2026-12-3
---

Redis 选择哈希槽为 16384 个, 没有设置为 CRC16 的哈希空间, 也就是 65536 个.

## 减少网络传输开销

Redis Cluster 节点之间会频繁发送 PING / PONG 消息来确定节点状态.

在这些信息的头部包含一个 BitMap 记录这个节点负责管理哪些哈希槽, 如果设置为 65536 会导致 BitMap 大小直接扩大 4 倍.

8 KB 的包头过于庞大, 会占用大量网络带宽, 甚至引起网络拥堵.

## Redis Cluster 的限制

Redis Cluster 设计之初就不是用来做超大规模集群的, 最多有大概 1000 个节点.

在 1000 个节点的情况下, 16384 个节点足够保证分配均匀, 每必要上更多的节点.