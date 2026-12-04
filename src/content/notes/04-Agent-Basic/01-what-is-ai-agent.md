---
title: 什么是 Agent, 他与传统的 AI 有什么区别 ?
volume: agent-basic
chapter: Agent Basic
order: 1
updatedAt: 2026-12-4
---

简单来说 Agent 是以 LLM 作为核心, 结合了 **规划, 记忆, 工具调用** 能力的系统.

与传统 AI "输入到输出" 的单次推理相比, Agent 最大的特点在于它会不断的与环境交互, 直到它认为任务完成为止.

就比如用户需要 "汇总本周的销售情况发送给主管", 传统 LLM 最多生成一份模板, 但 Agent 可以真正地去数据库查数据, 调用邮件接口发送邮件.

Agent 工作的整条链路是完全由他自己规划出来的, 这是 Agent 最大的价值.

## 追问

### AI Agent 一定要基于 LLM 吗 ?

不一定, Agent 的本质是 `感知 -> 决策 -> 执行 -> 反馈` 的循环.

在现在的大模型语境下 Agent 一般是指 LLM 作为核心的那种, 实际上也有基于机器学习的 Agent (比如 Alpha Go) 等.