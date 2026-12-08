export type VolumeId =
  | 'mysql'
  | 'rag'
  | 'redis'
  | 'agent-basic'
  | 'juc'
  | 'elasticsearch'
  | 'jvm'
  | 'game-theory';

export interface ChapterMeta {
  title: string;
  subtitle?: string;
}

export interface VolumeMeta {
  id: VolumeId;
  aliases?: string[];
  dirName: string;
  number: string;
  title: string;
  subtitle: string;
  authorLine: string;
  description: string;
  coverBg: string;
  coverText: string;
  coverAccent: string;
  accentInk: string;
  spineBg: string;
  spineText: string;
  spineAccent: string;
  stageBg: string;
  stageAccent: string;
  clothName: string;
  edition: string;
  designKey: 'mysql' | 'rag' | 'redis' | 'agent' | 'juc' | 'elasticsearch' | 'jvm' | 'game-theory';
  chapters: ChapterMeta[];
}

export const VOLUMES: VolumeMeta[] = [
  {
    id: 'mysql',
    dirName: '01-MySQL',
    number: '01',
    title: 'MySQL',
    subtitle: 'Storage Engines, B+ Trees & MVCC',
    authorLine: 'InnoDB Internals',
    description: '深入 InnoDB 存储引擎内核：B+ 树索引演进、回表与覆盖索引、MVCC 版本链、Redo/Undo 日志落盘与锁机制剖析。',
    coverBg: '#42473B',
    coverText: '#E4C879',
    coverAccent: '#DFC06C',
    accentInk: '#42473B',
    spineBg: '#3D4236',
    spineText: '#E4C879',
    spineAccent: '#DFC06C',
    stageBg: '#1A1E16',
    stageAccent: '#E2C675',
    clothName: 'Olive Buckram Cloth',
    edition: 'First Edition',
    designKey: 'mysql',
    chapters: [
      { title: '索引与查询优化', subtitle: 'B+ 树结构、回表、覆盖索引与执行计划' },
      { title: '事务、锁与 MVCC', subtitle: '隔离级别、版本链、临键锁与日志体系' },
    ],
  },
  {
    id: 'rag',
    dirName: '02-RAG',
    number: '02',
    title: 'RAG',
    subtitle: 'Retrieval, Embeddings & Reranking',
    authorLine: 'Retrieval-Augmented Generation',
    description: '系统梳理文档切分、向量嵌入、稠密与稀疏混合检索、HNSW 近邻索引、重排模型与上下文增强生成等核心架构与工程实践。',
    coverBg: '#192B42',
    coverText: '#EFEBE0',
    coverAccent: '#DDA15E',
    accentInk: '#192B42',
    spineBg: '#152438',
    spineText: '#EFEBE0',
    spineAccent: '#DDA15E',
    stageBg: '#0F1622',
    stageAccent: '#E8E2D4',
    clothName: 'Prussian Indigo Linen',
    edition: 'First Edition',
    designKey: 'rag',
    chapters: [],
  },
  {
    id: 'redis',
    dirName: '03-Redis',
    number: '03',
    title: 'Redis',
    subtitle: 'In-Memory Data Structures & Caching',
    authorLine: 'Florentine Marbled Edition',
    description: '剖析单线程 I/O 多路复用事件循环、跳表与 SDS 底层数据结构、RDB/AOF 混合持久化、16384 集群哈希槽以及高并发缓存架构实践。',
    coverBg: '#6B2421',
    coverText: '#F5EFE2',
    coverAccent: '#C69747',
    accentInk: '#6B2421',
    spineBg: '#5C201E',
    spineText: '#1F1816',
    spineAccent: '#F5EFE2',
    stageBg: '#1D1312',
    stageAccent: '#EDE0C9',
    clothName: 'Ebru Marbled Paper',
    edition: 'First Edition',
    designKey: 'redis',
    chapters: [],
  },
  {
    id: 'agent-basic',
    aliases: ['agent'],
    dirName: '04-Agent-Basic',
    number: '04',
    title: 'AI Agent Basics',
    subtitle: 'Foundations, Planning & Tool Use',
    authorLine: 'Part I · Agent Basics',
    description: '系统梳理大语言模型智能体核心基石：ReAct 推理与行动闭环、任务规划与反思、短期与长期记忆、Function Calling / MCP 工具编排及多智能体协作。',
    coverBg: '#1D3536',
    coverText: '#EFECE4',
    coverAccent: '#DFAD63',
    accentInk: '#1D4446',
    spineBg: '#182D2E',
    spineText: '#EFECE4',
    spineAccent: '#DFAD63',
    stageBg: '#101B1C',
    stageAccent: '#E7E4DC',
    clothName: 'Mineral Verdigris Washi',
    edition: 'First Edition',
    designKey: 'agent',
    chapters: [],
  },
  {
    id: 'juc',
    dirName: '05-JUC',
    number: '05',
    title: 'JUC',
    subtitle: 'Concurrency, Locks & Executors',
    authorLine: 'Java.Util.Concurrent',
    description: '系统梳理 JMM 内存模型与 volatile 屏障、CAS 原子操作、AQS 同步队列与 ReentrantLock 源码、ConcurrentHashMap 并发容器及线程池工程实践。',
    coverBg: '#224B8F',
    coverText: '#F4F2EC',
    coverAccent: '#E8A638',
    accentInk: '#1E4380',
    spineBg: '#1D417D',
    spineText: '#F4F2EC',
    spineAccent: '#E8A638',
    stageBg: '#111A2B',
    stageAccent: '#EAE7DF',
    clothName: 'Swiss Cobalt Felt Board',
    edition: 'First Edition',
    designKey: 'juc',
    chapters: [],
  },
  {
    id: 'elasticsearch',
    aliases: ['es'],
    dirName: '06-Elasticsearch',
    number: '06',
    title: 'Elasticsearch',
    subtitle: 'Inverted Index, Lucene & Sharding',
    authorLine: 'Distributed Search Engine',
    description: '系统剖析 Lucene 倒排索引与 FST 词典、BM25 相关性评分、近实时写入（Translog / Refresh / Flush）、分片路由与深度分页等分布式检索核心原理。',
    coverBg: '#C88F35',
    coverText: '#171A1D',
    coverAccent: '#0F5D61',
    accentInk: '#9A6818',
    spineBg: '#BA822B',
    spineText: '#171A1D',
    spineAccent: '#171A1D',
    stageBg: '#1A150E',
    stageAccent: '#EFE4CE',
    clothName: 'Tuscan Ochre Mulberry',
    edition: 'First Edition',
    designKey: 'elasticsearch',
    chapters: [],
  },
  {
    id: 'jvm',
    dirName: '07-JVM',
    number: '07',
    title: 'JVM',
    subtitle: 'Memory Model, Bytecode & GC',
    authorLine: 'HotSpot Virtual Machine',
    description: '系统剖析类加载与双亲委派、运行时数据区与对象内存布局、可达性分析与三色标记、CMS/G1/ZGC 垃圾回收器、JIT 即时编译及线上 OOM 调优实战。',
    coverBg: '#261E1A',
    coverText: '#F2ECE0',
    coverAccent: '#E39B4B',
    accentInk: '#7A421D',
    spineBg: '#1F1815',
    spineText: '#F2ECE0',
    spineAccent: '#E39B4B',
    stageBg: '#15110F',
    stageAccent: '#ECE4D6',
    clothName: 'Espresso Morocco Leather',
    edition: 'First Edition',
    designKey: 'jvm',
    chapters: [],
  },
  {
    id: 'game-theory',
    dirName: '08-Game-Theory',
    number: '08',
    title: 'Game Theory',
    subtitle: 'Equilibrium, Strategy & Rational Choice',
    authorLine: 'Princeton Monograph Edition',
    description: '系统梳理完全与不完全信息博弈、纳什均衡、扩展式博弈树与子博弈精炼均衡、逆向归纳、机制设计及演化博弈的经典策略分析框架。',
    coverBg: '#EAE4D7',
    coverText: '#17191D',
    coverAccent: '#9B2D26',
    accentInk: '#9B2D26',
    spineBg: '#E3DDD0',
    spineText: '#17191D',
    spineAccent: '#9B2D26',
    stageBg: '#171514',
    stageAccent: '#EAE4D7',
    clothName: 'Handmade Laid Cotton Rag',
    edition: 'First Edition',
    designKey: 'game-theory',
    chapters: [],
  },
];

export const VOLUME_MAP: Record<VolumeId, VolumeMeta> = Object.fromEntries(
  VOLUMES.map((v) => [v.id, v])
) as Record<VolumeId, VolumeMeta>;
