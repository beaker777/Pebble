---
title: 什么是 JIT ?
volume: jvm
chapter: Execute
order: 2
updatedAt: 2026-12-7
---

JIT 的全称是 Just In Time Compiler, 他是 JVM 优化执行性能的核心.

- JVM 会逐行解释执行 .class 文件中的字节码.

- 在运行过程中, JVM 会通过计数器记录代码执行的频率, 如果执行频率达到阈值, 就将其认定为 "热点代码".

- 对于热点代码, JIT 会将它们编译成机器码, 并缓存到 Code Cache 中. 后续再执行这些代码就无需解释, 直接运行机器码.

除此之外, JIT 还负责了做**逃逸分析**, **小代码内连**.