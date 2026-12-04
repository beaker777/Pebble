---
title: Big Key 问题怎么解决 ?
volume: redis
chapter: Cache Design
order: 7
updatedAt: 2026-12-2
---

在生产环境中, Big Key 是严格禁止的, 它会阻塞 Redis 工作, 引起网络卡顿.

## Big Key 的危害

- 读写阻塞: 由于 Redis 是单线程的, 读取一个 Big Key 会占用很长时间, 导致后面的命令被阻塞.

- 网络拥挤: 对 Big Key 的频繁访问会占满带宽, 导致网络不可用.

- 删除阻塞: 删除一个 Big Key 可能需要几秒, 导致 Redis 响应超时.

## 解决

- 拆分: 对于一个大的 Hash 表, 我们可以将其按 field 的哈希值拆分为多个小 Hash.

- 压缩: 一个大的 String 文本应该经过压缩后再保存到 Redis.

## 删除问题

在老版本的 Redis 中, 我们只能用 SCAN 命令一点点的遍历集合, 最后再删除 Key.

新版本中我们可以使用 Unlink 命令, 它只会将 Key 逻辑的与 Redis 解绑, 实际删除由后台线程进行.