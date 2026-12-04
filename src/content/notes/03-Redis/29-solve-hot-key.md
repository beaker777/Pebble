---
title: Hot Key 问题怎么解决 ?
volume: redis
chapter: Cache Design
order: 6
updatedAt: 2026-12-2
---

Hot Key 问题本质是大量流量倾斜到 Redis Cluster 的某个节点, 导致单个节点成为性能瓶颈.

## 定位 Hot Key

- 客户端上报: 引入一个原子计数器记录 Key 的访问次数, 如果发现超过 QPS 就上报.

- Redis 原生扫描: 在低峰期使用 redis-cli --hotkeys 扫描分析 hot key 作为辅助手段.

## 解决方案

- 多级缓存: 发现某个 key 是 Hot Key 后将他放入本地缓存, 这样请求就不会到达 Redis 了.

- 分片: 如果一致性要求比较高, 我们会将 Hot Key 保存多份, 在访问的时候随机路由到一个节点.