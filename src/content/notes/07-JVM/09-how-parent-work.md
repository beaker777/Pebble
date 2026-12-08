---
title: 什么是双亲委派, 目的是什么 ?
volume: jvm
chapter: Class Loading
order: 2
updatedAt: 2026-12-7
---

双亲委派是 JVM 类加载的核心机制, 简单来说就是 "向上委派, 向下加载".

## 工作流程

双亲委派的核心是 Java 的三个类加载器: 

- Bootstrap Class Loader: 启动类加载器. 最顶层, 负责加载核心 JDK 库.

- Extension Class Loader: 扩展类加载器. 负责加载 JDK 的拓展目录.

- Application Class Loader: 应用类加载器. 负责加载我们自己写的代码.

具体的工作流程 (以加载 User.class 为例) :

- 检查缓存: 检查 Applicant 本地是否有 User.class 的缓存, 如果没有直接抛给父加载器.

- 向上委托: Extension 也没有, 继续抛给它的父加载器.

- 向下加载: 从顶层开始判断能否由自己完成加载, 如果可以将 class 返回, 如果不可以交给子加载器.

- 抛出异常: 如果最后到发起请求的加载器都无法完成加载, 就抛出 ClassNotFoundException.

## 作用

- 防止核心类被篡改: 即使开发者自己定义了一个 java.lang.String, 最后也是由 Bootstrap 完成的加载, 不会覆盖掉.

- 避免重复加载: 加载器已经加载过一次的类不会被重复加载, 节省内存.