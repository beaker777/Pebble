---
title: 创建线程有哪些方式 ?
volume: juc
chapter: Basic
order: 5
updatedAt: 2026-12-4
---

Java 中创建线程一共有四种方式.

## Thread

创建一个类继承 Thread 类, 由于 Java 是单继承的, 继承了这个类就无法继承其他类, 所以在生产中很少使用.

> new MyThread().start();

## Runnable

这种方式只需要实现 Runnable 接口, 重写 run() 方法, 比继承 Thread 更灵活.

> new Thread(new MyRunnable()).start();

## Callable

这种方式需要实现 Callable 接口, 重写 call() 方法, 可以获取到任务的返回值和抛出的异常.

> FutureTask<String> myTask = new FutureTask(new MyCallable());
> 
> new Thread(myTask).start();

## 线程池

在生产环境中, 我们不应该显式的创建线程, 都是通过线程池来管理和复用线程, 减少资源消耗.

> 可以向线程池直接提交 Runnable 和 Callable 对象, 以及封装后的 FutureTask.