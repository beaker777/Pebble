---
title: Java 是编译型语言还是解释型语言 ?
volume: jvm
chapter: Execute
order: 1
updatedAt: 2026-12-7
---

Java 是一种 "半编译, 半解释" 的混合型语言, 执行分为两个阶段.

## 编译

写好的 .java 文件通过 javac 编译成编译成 .class 字节码文件.

生成的 .class 文件与平台无关, 可以跨平台执行.

## 执行

在执行阶段, JVM 采用的是 "编译 + 解释" 的混合模式:

- class 文件不能直接交给 CPU, 需要通过 JVM 的解释器逐行翻译成机器码执行.

- 为了优化性能, JVM 的 JIT 会将热点代码编译成字节码缓存起来, 后续再执行就无需解释了.