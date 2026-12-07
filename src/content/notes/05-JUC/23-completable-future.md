---
title: CompletableFuture 底层是如何实现的 ?
volume: juc
chapter: Basic
order: 8
updatedAt: 2026-12-4
---

CompletableFuture 的核心字段是 `result` 和 `stack`.

当调用 thenApply 方法时, 会判断上一个任务是否执行完毕:

- 如果执行完了, 将上一个任务得到的结果通过 CAS 存入当前 CompletableFuture 的 `result`.

- 如果还没有执行完, 将当前任务封装后通过 CAS 压入上一个 CompletableFuture 的 `stack`.

当任务执行完成后, 进入触发阶段:

- 通过 CAS 将执行结果保存进自己的 `result`.

- 弹出 `stack` 中所有正在等待的任务, 将它们全部唤醒.

> supplyAsync() 方法, 提交任务, 默认交给 commonPool 执行, 可以传入参数指定使用的线程池.
> 
> thenApply 可以继续向下一步传递值, 而 thenAccept 则不可以.