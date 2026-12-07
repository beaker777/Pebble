---
title: Runnable 和 Callable 有什么区别 ?
volume: juc
chapter: Basic
order: 6
updatedAt: 2026-12-4
---

这两个接口都用来定义线程要执行的任务, Callable 可以视为 Runnable 的全面升级版.

## 返回值

- Runnable 的 run() 方法是 void 的, 没办法获取到返回值.

- Callable 可以配合 Future.get() 获取返回值, 这在需要 "并行计算汇总结果" 的场景很有用.

## 异常处理

- Runnable 不允许抛出异常, 异常只能在 run 方法内部通过 try-catch 处理.

- Callable 的 call() 方法允许抛出异常, 由外层调用者获取和处理异常, 大大提高了程序健壮性.

## 使用方法

- Runnable 可以直接传给 Thread 类, 也可以直接提交到线程池.

- Callable 需要用 FutureTask 包装, 或交给线程池的 submit() 方法执行.

> 由于 submit 底层也是将 callable 包装成 FutureTask, 所以不能将 FutureTask 传入 submit 方法.