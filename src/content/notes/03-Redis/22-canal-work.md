---
title: Canal 是如何工作的 ?
volume: redis
chapter: Cache Design
order: 5
updatedAt: 2026-12-2
---

Canal 的核心原理简单来说就是通过将自己伪装成 Slave 监听 Binlog 并推送给下游.

## 伪装成 Slave

Canal 会将自己伪装成 Slave 节点, 它实现了 MySQL 底层的通信协议.

启动时 Canal 会向主节点发送请求, 告诉 MySQL: "我是你的从库, 请将 Binlog 发送给我".

## 接收与解析 Binlog

MySQL 主库接收到请求后, 会将 Binlog 以二进制流的形式推送给 Canal.

Canal 接受到数据后, 将数据解析为结构化的数据对象, 包含 `库名, 表名, 字段名, 变更前后的值`.

## 投递给下游

解析好的数据通常会被投递到 MQ 或目标数据库 (如 Redis).

这样业务系统就可以通过监听 MQ 感知数据库的变化, 从而实现缓存同步.