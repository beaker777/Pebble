---
title: RAG 如何解决长上下文问题 ?
volume: rag
chapter: Optimize
order: 3
updatedAt: 2026-11-29
---

RAG 的长上下文问题有两个层面. 一是检索到的内容过多, 全部放进 prompt 性价比不高. 二是 LLM 的 "Lost in Middle" 现象.

有几种处理策略:

- 动态 top-K: 实现起来最简单, 简单问题用小 top-K, 复杂问题用大 top-K.

- 内容压缩: 在把检索内容注入到 prompt 之前先提取出关键内容再注入, 大大减少上下文长度的同时保留关键信息.

- V 字形排列: 用来缓解 "Lost in Middle" 问题, 最相关的文档放在 prompt 头尾, 次相关的放在中间.