---
title: 为什么 Agent 需要记忆 ?
volume: agent-basic
chapter: Agent Basic
order: 4
updatedAt: 2026-12-4
---

Agent 需要记忆的原因很直接, 没有记忆他就无法记住每一步都做了什么, 多步任务完全无法跑通.

项目中的记忆系统分为三部分:

- 静态记忆: 团队共享, 长期稳定的项目规则或约束, 保存在 .paicli 文件夹中. 会被注入到 System Prompt 中.

- 长期记忆: 用户偏好, 跨对话成立的事实, 保存在 memory 文件夹下. 每轮开始前按关键词检索最多 10 条注入 Prompt.

- 短期记忆: 本次会话中模型回复, 用户输入, 工具调用结果等, 保存在内存中, 每轮都会发送给 LLM.

## 追问

### 项目的长期记忆怎么管理 ?

写入长期记忆有三条路径:

- 用户主动调用 `/save [global/project] <fact>` 命令, 保存长期记忆.

- 当用户在提示词中明确提出 "记住 / 记一下" 时, LLM 会调用 `save_memory` 工具保存长期记忆.

- 在一轮对话结束后, 调用 `AutoFactExtractor` 提取长期记忆. 

> AutoFactExtractor 提取长期记忆流程如下 (以 ReAct 模式为例):
> 
> 触发时机: 在 ReAct 循环结束后, 如果 ExternalContextTracker 判断会话未携带外部不可信数据, 从 userInput 中提取长期记忆.
> 
> 前置过滤: 太短或太长的 userInput 直接跳过, 剔除掉敏感信息, 剩下的 userInput 需要包含我们设置的线索词, 不满足直接返回.
> 
> 提取事实: 调用 LLM (不提供工具) 从 userInput 中提取出事实, 返回格式 `{"facts":[{"quote":"用户原文中的连续片段"}]}`.
> 
> 后置校验: 对提取的事实进行校验, 包括 quote 内容必须完整出现在 userInput, 不能是非用户陈述的内容, 不可以是问句等.
> 
> 受限落盘: 保存进长期记忆文件, 但 source = "auto_user_fact", scope = "project", verification_pending = "true".

长期记忆的召回流程:

- 长期记忆的召回会在每轮用户输入后进行, 同一轮对话中不会重复召回长期记忆.

- 过滤掉 scope 不符合的记忆, 开始对 fact 打分.

- 按分数倒序排序后过滤掉 0 分的 fact 返回 Top-10, 返回时标注 `写入时间, 最后核实时间, 是否太久未核实`.

> 打分规则:
> 
> 如果整句 userInput 包含在 fact 中, 直接打为 1.0 分. 否则将 userInput 分词, 进入下一步.
> 
> keywordScore = 命中词数 / 查询词总数, timeDecay = max(0.5, 1.0 - 写入距今小时数 / 24.0)
> 
> score = keywordScore * timeDecay * 1.2.

### 记忆系统会不会存错误信息 ?

为了保证长期记忆的准确性, 项目做了许多处理:

- 检测是否被外部数据污染过, 如果整个对话期间用户将外部数据带入到上下文就不再提取长期记忆.

- 后台会自动判断 fact 之间是否冲突, 如果两个 fact 去除关键字后完全一致或 Dice 相似度过高都判断为冲突.

> 需要注意的是这里会将完全一致的 fact 也判断为冲突, 起到了去重的作用.