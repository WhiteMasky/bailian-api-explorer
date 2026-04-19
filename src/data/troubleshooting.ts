export interface TroubleshootItem {
  id: string;
  category: string;
  problem: string;
  cause: string;
  solution: string;
  severity: "error" | "warning" | "info";
}

export interface GuideItem {
  id: string;
  category: string;
  title: string;
  content: string;
}

export const troubleshootCategories = [
  "认证与权限",
  "参数错误",
  "限流与配额",
  "服务端错误",
  "性能优化",
  "参数调优",
  "模型选择",
  "成本优化",
  "Function Calling",
  "多模态",
  "上下文长度",
];

export const troubleshootItems: TroubleshootItem[] = [
  // ===== 认证与权限 =====
  {
    id: "auth-1",
    category: "认证与权限",
    problem: "401 InvalidApiKey：API Key 无效或过期",
    cause: "API Key 被删除、过期，或拼写错误。",
    solution: "登录百炼控制台重新生成 API Key，检查环境变量 DASHSCOPE_API_KEY 是否正确设置。重启 IDE/终端使环境变量生效。",
    severity: "error",
  },
  {
    id: "auth-2",
    category: "认证与权限",
    problem: "403 AccessDenied：模型需要白名单权限",
    cause: "该模型需要申请访问权限后才能使用。",
    solution: "在百炼控制台的模型广场中找到该模型，点击申请开通。子账号需要主账号授权。",
    severity: "error",
  },
  {
    id: "auth-3",
    category: "认证与权限",
    problem: "403 Model.AccessDenied：子账号无模型调用权限",
    cause: "RAM 子账号未被授权使用指定模型。",
    solution: "使用主账号登录百炼控制台，在「业务空间」中为子账号授权指定模型的访问权限。",
    severity: "error",
  },

  // ===== 参数错误 =====
  {
    id: "param-1",
    category: "参数错误",
    problem: "400 InvalidParameter：temperature 超出范围",
    cause: "temperature 参数不在 [0.0, 2.0) 有效范围内。",
    solution: "将 temperature 调整为 0.0 到 1.99 之间的浮点数。常用值：创意写作 1.0-1.5，通用对话 0.7，确定性输出 0.1-0.3。",
    severity: "error",
  },
  {
    id: "param-2",
    category: "参数错误",
    problem: "400 InvalidParameter：输入长度超限",
    cause: "消息总 token 数超出模型的上下文窗口限制。",
    solution: "方案一：切换到更大上下文窗口的模型（如 qwen-long 10M）。方案二：裁剪历史消息或使用摘要压缩。方案三：使用 RAG 检索替代全文输入。",
    severity: "error",
  },
  {
    id: "param-3",
    category: "参数错误",
    problem: "400 DataInspectionFailed：内容安全审核未通过",
    cause: "输入或输出内容触发了平台的敏感内容检测机制。",
    solution: "审核并调整输入内容，避免包含违规信息。如认为误判，可通过工单反馈。",
    severity: "warning",
  },
  {
    id: "param-4",
    category: "参数错误",
    problem: "400 JSON 输出模式报错",
    cause: '启用了 response_format: {"type":"json_object"} 但 prompt 中未提到 "json"。',
    solution: '在 system message 或 user message 中明确包含 "json" 关键词，例如"请以 JSON 格式输出"。',
    severity: "error",
  },
  {
    id: "param-5",
    category: "参数错误",
    problem: "Qwen-Omni 报错：非流式输出不支持",
    cause: "Qwen-Omni 系列模型仅支持流式输出。",
    solution: "必须设置 stream=True。如果只需要文本输出，添加 modalities=[\"text\"] 避免生成不必要的音频。",
    severity: "error",
  },

  // ===== 限流与配额 =====
  {
    id: "rate-1",
    category: "限流与配额",
    problem: "429 Throttling：调用频率触发限流",
    cause: "每秒/每分钟的请求数（RPM）或 token 消耗（TPM）超出限额。",
    solution: "立即方案：使用指数退避重试（建议从 1 秒起，每次翻倍，最大 32 秒）。长期方案：匀速调度请求、申请临时提额（控制台操作，立即生效）。",
    severity: "warning",
  },
  {
    id: "rate-2",
    category: "限流与配额",
    problem: "429 Throttling.AllocationQuota：Token 配额耗尽",
    cause: "当前计费周期的 Token 配额已用完。",
    solution: "在百炼控制台检查配额使用量，申请增加限额。或切换到其他模型分散用量。",
    severity: "warning",
  },
  {
    id: "rate-3",
    category: "限流与配额",
    problem: "Arrearage：账户欠费",
    cause: "阿里云账户余额不足。",
    solution: "充值阿里云账户。建议开通余额预警通知。",
    severity: "error",
  },

  // ===== 服务端错误 =====
  {
    id: "server-1",
    category: "服务端错误",
    problem: "500 InternalError：服务端内部错误",
    cause: "后端服务临时故障。",
    solution: "使用指数退避重试。如果持续出现，提交阿里云工单并附上请求的 request_id。",
    severity: "error",
  },
  {
    id: "server-2",
    category: "服务端错误",
    problem: "503 ModelUnavailable：模型临时不可用",
    cause: "模型实例正在升级或系统容量饱和。",
    solution: "稍后重试。建议在代码中实现备用模型自动切换逻辑（如 qwen-max 不可用时切换到 qwen-plus）。",
    severity: "warning",
  },

  // ===== 性能优化 =====
  {
    id: "perf-1",
    category: "性能优化",
    problem: "首 token 响应时间（TTFT）太长",
    cause: "输入过长导致 prefill 时间增加，或模型冷启动。",
    solution: "精简 system prompt 和历史消息。使用上下文缓存减少重复计算。对于低延迟需求，使用 qwen-flash 系列。",
    severity: "info",
  },
  {
    id: "perf-2",
    category: "性能优化",
    problem: "流式输出中途中断",
    cause: "网络超时或连接被意外关闭。",
    solution: "设置合理的超时时间（建议 60-120 秒）。实现断线重连和续传逻辑。使用 SSE 而非 WebSocket。",
    severity: "warning",
  },
  {
    id: "perf-3",
    category: "性能优化",
    problem: "输出被截断，内容不完整",
    cause: "max_tokens 设置过小或未设置。",
    solution: "根据需要设置足够大的 max_tokens（最大可达 65,536 甚至 131,072）。在 prompt 中要求模型给出完整回答。",
    severity: "info",
  },
  {
    id: "perf-4",
    category: "性能优化",
    problem: "上下文缓存未命中",
    cause: "请求前缀内容发生了变化（包括顺序、字段等细微差异）。",
    solution: "确保缓存前缀完全一致（包括工具定义的顺序和字段顺序）。将固定内容置于 prompt 开头，差异内容放末尾。显式缓存命中后输入价格仅 10%。",
    severity: "info",
  },
];

export const guideItems: GuideItem[] = [
  // ===== 参数调优 =====
  {
    id: "tune-1",
    category: "参数调优",
    title: "temperature 与 top_p 如何搭配？",
    content: "核心原则：只调其中一个，另一个保持默认。高确定性场景（法律、代码、事实问答）用 temperature=0.1-0.3 + top_p=0.3-0.5。通用均衡场景（客服、文档）用 temperature=0.5-0.8 + top_p=0.6-0.8。创意写作（文案、故事）用 temperature=1.0-1.5 + top_p=0.8-0.95。极端探索（艺术实验）用 temperature=1.5-2.0，不建议生产使用。",
  },
  {
    id: "tune-2",
    category: "参数调优",
    title: "什么时候用思考模式 (enable_thinking)？",
    content: "Qwen3 系列默认开启思考模式。对于复杂推理、数学和代码任务，建议保持开启。对于简单对话、Function Calling 场景，建议关闭（enable_thinking=false）以提升速度和稳定性。思考模式会额外消耗 token（思考过程也计费），简单任务开启会增加不必要的成本。",
  },
  {
    id: "tune-3",
    category: "参数调优",
    title: "如何让输出更稳定、更可复现？",
    content: "设置固定的 seed 值。将 temperature 调低至 0.1-0.3。将 top_p 调低至 0.3-0.5。注意：即使参数完全相同，不同时间的输出仍可能有细微差异，这是大模型的固有特性。",
  },

  // ===== 模型选择 =====
  {
    id: "select-1",
    category: "模型选择",
    title: "日常对话/客服应该用哪个模型？",
    content: "推荐 qwen3.6-plus（效果好、成本适中）或 qwen3.6-flash（极低成本 0.15 元/百万Token）。对于要求较高的客服场景可以用 plus，对于简单FAQ类可以用 flash。",
  },
  {
    id: "select-2",
    category: "模型选择",
    title: "处理超长文档应该用哪个模型？",
    content: "qwen-long 支持 10M token 上下文，是处理超长文档的首选。支持通过 file-id 方式上传 TXT/DOCX/PDF/EPUB/MD 文件。单条消息超过 9000 token 时必须使用 file-id 方式。替代方案：qwen3.6-plus/flash 支持 1M token 上下文，配合 RAG 也能处理大量文档。",
  },
  {
    id: "select-3",
    category: "模型选择",
    title: "代码生成应该用哪个模型？",
    content: "首选 qwen3-coder-plus/flash（代码专用优化），在代码生成、理解和调试方面表现最好。替代方案：qwq-plus 擅长代码推理和复杂逻辑。通用的 qwen3-max/plus 也具备较好的代码能力。",
  },
  {
    id: "select-4",
    category: "模型选择",
    title: "需要实时语音交互用什么模型？",
    content: "Qwen3.5-Omni-Realtime 系列支持流式语音输入输出和内置 VAD（语音活动检测），专为实时语音交互设计。如果只是简单的 TTS/ASR，可以分别使用 CosyVoice（合成）和 Paraformer-V2（识别）。",
  },

  // ===== 成本优化 =====
  {
    id: "cost-1",
    category: "成本优化",
    title: "Batch API：非实时任务半价处理",
    content: "对于不需要实时返回结果的大批量任务（如数据标注、内容审核、批量翻译），使用 Batch API 可以享受输入和输出 token 均为实时价格 50% 的优惠。提交任务后 24 小时内返回结果。",
  },
  {
    id: "cost-2",
    category: "成本优化",
    title: "上下文缓存：高频调用省 90%",
    content: "显式缓存：在固定前缀的 content 中添加 cache_control: {type: \"ephemeral\"}，命中后输入 token 仅按 10% 计费。缓存有效期 5 分钟（命中后重置）。隐式缓存：自动开启，命中后按 20% 计费。确保将固定内容放在 prompt 开头，工具定义保持顺序一致。",
  },
  {
    id: "cost-3",
    category: "成本优化",
    title: "模型降级策略：智能路由节省成本",
    content: "实现分级路由逻辑：简单问题 -> qwen-flash（0.15元/百万Token）-> 中等复杂度 -> qwen-plus（0.8元）-> 高复杂度 -> qwen-max（2.4元）。可以先用 flash 判断任务复杂度，再决定是否升级。",
  },
  {
    id: "cost-4",
    category: "成本优化",
    title: "节省计划与资源包",
    content: "AI 通用型节省计划：月承诺金额 1000 元起，最高享 5.3 折。适合多模型大量使用场景。资源包：针对特定模型的预付费包。免费额度：中国内地开通即送各模型 100 万 Token 免费额度（90天有效）。",
  },

  // ===== Function Calling =====
  {
    id: "fc-1",
    category: "Function Calling",
    title: "模型不调用工具怎么办？",
    content: "优化工具的 description 字段，详细描述功能和适用场景。在 system message 中强化工具调用策略（如\"当用户问到天气时，必须调用 get_weather 工具\"）。确保 parameters 中每个字段的 description 足够精确。使用 tool_choice 强制指定工具。",
  },
  {
    id: "fc-2",
    category: "Function Calling",
    title: "多轮 Function Calling 失败",
    content: "必须保留完整消息链：每轮都保留 assistant 消息（含 tool_calls）和 tool 响应消息。Kimi 模型多轮调用必须保留 reasoning_content 字段。建议关闭思考模式（enable_thinking=false）以提升 Function Calling 的稳定性和速度。",
  },

  // ===== 多模态 =====
  {
    id: "mm-1",
    category: "多模态",
    title: "图片输入 token 消耗太大怎么办？",
    content: "使用 max_pixels 参数限制图片最大像素数（如设为 1024*1024=1048576）。关闭 vl_high_resolution_images 高分辨率模式。Token 计算规则：Qwen3-VL 系列每 32x32 像素 = 1 Token，QVQ 系列每 28x28 像素 = 1 Token。",
  },
  {
    id: "mm-2",
    category: "多模态",
    title: "视频 token 消耗巨大如何优化？",
    content: "降低 fps 参数（默认 2.0，可降至 0.5-1.0）。设置 total_pixels 限制总像素。降低 max_pixels 减少每帧分辨率。对于长视频，截取关键片段再输入。",
  },

  // ===== 上下文长度 =====
  {
    id: "ctx-1",
    category: "上下文长度",
    title: "多轮对话上下文不断增长怎么办？",
    content: "方案一：滑动窗口策略，只保留最近 N 轮对话。方案二：定期对历史进行摘要压缩（用一次 API 调用生成摘要替代完整历史）。方案三：切换到大上下文模型（qwen3.6-plus 1M 或 qwen-long 10M）。",
  },
  {
    id: "ctx-2",
    category: "上下文长度",
    title: "长上下文中模型'遗忘'中间内容",
    content: "这是已知的 \"Lost in the Middle\" 问题。解决方案：将最关键的信息放在 prompt 的开头和结尾。使用上下文缓存保持前缀稳定。对于超长文档，使用 RAG 只提取相关片段注入 prompt。",
  },
];

export const rateLimits = [
  { model: "qwen3-max", rpm: "30,000", tpm: "5,000,000" },
  { model: "qwen3.6-plus", rpm: "30,000", tpm: "5,000,000" },
  { model: "qwen3.6-flash", rpm: "30,000", tpm: "5,000,000" },
  { model: "qwen-turbo", rpm: "1,200", tpm: "5,000,000" },
  { model: "deepseek-v3.2", rpm: "15,000", tpm: "1,200,000" },
  { model: "deepseek-r1", rpm: "15,000", tpm: "1,200,000" },
];
