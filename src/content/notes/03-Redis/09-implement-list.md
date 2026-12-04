---
title: Redis 的 List 如何实现 ?
volume: redis
chapter: Data Structure
order: 3
updatedAt: 2026-12-1
---

## ZipList + LinkedList

在老版本的 Redis 中, List 的底层实现是根据情况从 ZipList 和 LinkedList 二选一.

但是这两种实现都存在一定的问题:

- LinkedList: 修改速度快, 但双向链表**指针占用空间开销过大**. 还存在**数据碎片化**的问题, 节点散落在内存的各处.

- ZipList: 在一整块内存中连续存储数据,  但存在**重分配内存开销大**, **连锁更新**的问题.

## QuickList

QuickList 相当于两种链表的混合体, 从宏观来看它类似双向链表, 但每个节点保存的都是一个 ZipList.

在 `Redis 3.2` 之后, 使用 QuickList 作为 List 的底层结构. 这种设计完美解决了两种链表的问题:

- 浪费内存空间问题: QuickList 中, 多个元素合并存储在一个节点中, 共用一个指针. 存储在一个节点还能有效避免数据碎片化的问题.

- 大链表的修改代价: 使用 QuickList 将一个大 ZipList 切分成多个小块, 修改数据时无需全局拷贝.

## ListPack

QuickList 的节点是限制最大大小为 `8KB` 的 ZipList, 仍然没有解决连锁更新问题.

在 `Redis 7.0` 后彻底将 ZipList 更换为 ListPack 来解决这一问题. 每个元素将自己的长度记录在尾部, 不再记录前一个元素的长度.