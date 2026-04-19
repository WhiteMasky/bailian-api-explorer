"use client";

import { useState, useMemo } from "react";
import {
  Search,
  ChevronDown,
  ChevronRight,
  Cpu,
  Eye,
  Mic,
  ImageIcon,
  Binary,
  ArrowUpDown,
  Film,
  Sparkles,
  Zap,
  DollarSign,
  Layers,
  AlertTriangle,
  Info,
  ExternalLink,
  BookOpen,
  Wrench,
} from "lucide-react";

import {
  models,
  categoryLabels,
  type ModelCategory,
} from "../data/models";

import {
  troubleshootItems,
  guideItems,
  rateLimits,
  troubleshootCategories,
} from "../data/troubleshooting";

/* ─── Helpers ─── */

const categoryIcons: Record<ModelCategory, React.ReactNode> = {
  "text-generation": <Cpu size={16} />,
  vision: <Eye size={16} />,
  audio: <Mic size={16} />,
  "image-generation": <ImageIcon size={16} />,
  embedding: <Binary size={16} />,
  rerank: <ArrowUpDown size={16} />,
  "video-generation": <Film size={16} />,
  omni: <Sparkles size={16} />,
};

const categoryAccent: Record<ModelCategory, string> = {
  "text-generation": "var(--accent-text)",
  vision: "var(--accent-vision)",
  audio: "var(--accent-audio)",
  "image-generation": "var(--accent-image)",
  embedding: "var(--accent-embedding)",
  rerank: "var(--accent-rerank)",
  "video-generation": "var(--accent-video)",
  omni: "var(--accent-omni)",
};

const categoryGlow: Record<ModelCategory, string> = {
  "text-generation": "card-glow-text",
  vision: "card-glow-vision",
  audio: "card-glow-audio",
  "image-generation": "card-glow-image",
  embedding: "card-glow-embedding",
  rerank: "card-glow-rerank",
  "video-generation": "card-glow-video",
  omni: "card-glow-omni",
};

/* ─── Model Card ─── */

function ModelCard({ model, index }: { model: (typeof models)[0]; index: number }) {
  const [expanded, setExpanded] = useState(false);
  const accent = categoryAccent[model.category];
  const glow = categoryGlow[model.category];

  return (
    <div
      className={`glass-card ${expanded ? glow : ""} animate-in`}
      style={{
        animationDelay: `${Math.min(index * 60, 600)}ms`,
        borderLeft: `3px solid ${accent}`,
      }}
    >
      <div
        className="p-5 cursor-pointer"
        onClick={() => setExpanded(!expanded)}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2.5 mb-2">
              <span style={{ color: accent }}>{categoryIcons[model.category]}</span>
              <h3 className="text-[15px] font-semibold truncate" style={{ fontFamily: "var(--font-zh)" }}>
                {model.name}
              </h3>
              {model.deprecated && (
                <span className="tag-pill severity-warning">已停用</span>
              )}
            </div>
            <p className="text-[13px] leading-relaxed mb-3" style={{ color: "var(--text-secondary)", fontFamily: "var(--font-zh)" }}>
              {model.description}
            </p>

            <div className="flex flex-wrap gap-x-5 gap-y-1.5 text-[12px]" style={{ fontFamily: "var(--font-mono)" }}>
              {model.contextLength !== "-" && (
                <span style={{ color: "var(--text-muted)" }}>
                  上下文 <span style={{ color: "var(--text-secondary)" }}>{model.contextLength}</span>
                </span>
              )}
              {model.maxOutput !== "-" && model.maxOutput !== "相关性分数" && (
                <span style={{ color: "var(--text-muted)" }}>
                  输出 <span style={{ color: "var(--text-secondary)" }}>{model.maxOutput}</span>
                </span>
              )}
              {model.inputPrice !== "-" && (
                <span style={{ color: "var(--text-muted)" }}>
                  输入 <span style={{ color: "var(--accent-embedding)" }}>{model.inputPrice}</span>
                </span>
              )}
              {model.outputPrice !== "-" && (
                <span style={{ color: "var(--text-muted)" }}>
                  输出 <span style={{ color: "var(--accent-embedding)" }}>{model.outputPrice}</span>
                </span>
              )}
            </div>
          </div>

          <button
            className="mt-1 p-1.5 rounded-lg transition-colors flex-shrink-0"
            style={{ color: "var(--text-muted)" }}
          >
            {expanded ? <ChevronDown size={18} /> : <ChevronRight size={18} />}
          </button>
        </div>

        <div className="flex flex-wrap gap-1.5 mt-3">
          {model.features.map((f) => (
            <span
              key={f}
              className="tag-pill"
              style={{
                background: `color-mix(in srgb, ${accent} 12%, transparent)`,
                color: accent,
              }}
            >
              {f}
            </span>
          ))}
        </div>
      </div>

      {expanded && (
        <div className="px-5 pb-5">
          <div className="border-t" style={{ borderColor: "var(--border-subtle)" }} />
          <div className="mt-4">
            <div className="flex items-center gap-2 mb-3">
              <Wrench size={14} style={{ color: accent }} />
              <span className="text-[12px] font-semibold uppercase tracking-wider" style={{ color: "var(--text-secondary)", fontFamily: "var(--font-zh)" }}>
                API 参数详情
              </span>
              <span className="text-[11px] font-mono" style={{ color: "var(--text-muted)" }}>
                model: &quot;{model.id}&quot;
              </span>
            </div>
            <div className="overflow-x-auto rounded-lg" style={{ border: "1px solid var(--border-subtle)" }}>
              <table className="param-table">
                <thead>
                  <tr>
                    <th>参数名</th>
                    <th>类型</th>
                    <th>范围</th>
                    <th>默认值</th>
                    <th>说明</th>
                  </tr>
                </thead>
                <tbody>
                  {model.params.map((p) => (
                    <tr key={p.name}>
                      <td>{p.name}</td>
                      <td>{p.type}</td>
                      <td>{p.range || "-"}</td>
                      <td>{p.default || "-"}</td>
                      <td style={{ fontFamily: "var(--font-zh)", fontSize: "13px", color: "var(--text-secondary)" }}>
                        {p.description}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-[11px] mt-2.5" style={{ color: "var(--text-muted)", fontFamily: "var(--font-zh)" }}>
              价格单位：元/百万 Token（除特别标注外）。定价信息可能随时变动，请以
              <a
                href="https://help.aliyun.com/zh/model-studio/model-pricing"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 ml-1"
                style={{ color: "var(--accent-text)" }}
              >
                官方定价页面 <ExternalLink size={10} />
              </a>
              为准。
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

/* ─── Troubleshoot Card ─── */

function TroubleshootCard({
  item,
  index,
}: {
  item: (typeof troubleshootItems)[0];
  index: number;
}) {
  const [open, setOpen] = useState(false);
  const severityIcon = {
    error: <AlertTriangle size={16} style={{ color: "#f87171" }} />,
    warning: <AlertTriangle size={16} style={{ color: "#fbbf24" }} />,
    info: <Info size={16} style={{ color: "#60a5fa" }} />,
  };

  return (
    <div
      className="troubleshoot-card animate-in"
      style={{ animationDelay: `${Math.min(index * 40, 400)}ms` }}
    >
      <div className="troubleshoot-header" onClick={() => setOpen(!open)}>
        <span className="mt-0.5 flex-shrink-0">{severityIcon[item.severity]}</span>
        <div className="flex-1 min-w-0">
          <p className="text-[14px] font-medium" style={{ fontFamily: "var(--font-zh)", color: "var(--text-primary)" }}>
            {item.problem}
          </p>
        </div>
        <span style={{ color: "var(--text-muted)" }} className="flex-shrink-0 mt-0.5">
          {open ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
        </span>
      </div>
      {open && (
        <div className="troubleshoot-body">
          <div className="mb-2">
            <span className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: "var(--text-muted)" }}>
              原因
            </span>
            <p className="mt-1" style={{ fontFamily: "var(--font-zh)" }}>{item.cause}</p>
          </div>
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: "var(--accent-text)" }}>
              解决方案
            </span>
            <p className="mt-1" style={{ fontFamily: "var(--font-zh)", color: "var(--text-primary)" }}>{item.solution}</p>
          </div>
        </div>
      )}
    </div>
  );
}

/* ─── Guide Card ─── */

function GuideCard({
  item,
  index,
}: {
  item: (typeof guideItems)[0];
  index: number;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div
      className="troubleshoot-card animate-in"
      style={{ animationDelay: `${Math.min(index * 40, 400)}ms` }}
    >
      <div className="troubleshoot-header" onClick={() => setOpen(!open)}>
        <span className="mt-0.5 flex-shrink-0">
          <BookOpen size={16} style={{ color: "var(--accent-rerank)" }} />
        </span>
        <div className="flex-1 min-w-0">
          <p className="text-[14px] font-medium" style={{ fontFamily: "var(--font-zh)", color: "var(--text-primary)" }}>
            {item.title}
          </p>
        </div>
        <span style={{ color: "var(--text-muted)" }} className="flex-shrink-0 mt-0.5">
          {open ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
        </span>
      </div>
      {open && (
        <div className="troubleshoot-body" style={{ fontFamily: "var(--font-zh)" }}>
          {item.content}
        </div>
      )}
    </div>
  );
}

/* ─── Main Page ─── */

export default function HomePage() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<ModelCategory | "all">("all");
  const [activeSection, setActiveSection] = useState<"models" | "troubleshoot" | "guides">("models");
  const [troubleFilter, setTroubleFilter] = useState<string>("all");

  const filteredModels = useMemo(() => {
    let result = models;
    if (activeCategory !== "all") {
      result = result.filter((m) => m.category === activeCategory);
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (m) =>
          m.name.toLowerCase().includes(q) ||
          m.id.toLowerCase().includes(q) ||
          m.provider.toLowerCase().includes(q) ||
          m.description.toLowerCase().includes(q) ||
          m.features.some((f) => f.toLowerCase().includes(q))
      );
    }
    return result;
  }, [search, activeCategory]);

  const filteredTroubles = useMemo(() => {
    if (troubleFilter === "all") return troubleshootItems;
    return troubleshootItems.filter((i) => i.category === troubleFilter);
  }, [troubleFilter]);

  const filteredGuides = useMemo(() => {
    if (troubleFilter === "all") return guideItems;
    return guideItems.filter((i) => i.category === troubleFilter);
  }, [troubleFilter]);

  const totalModels = models.length;
  const categories = Object.keys(categoryLabels) as ModelCategory[];
  const modelsByCategory = categories.map((c) => ({
    category: c,
    count: models.filter((m) => m.category === c).length,
  }));

  return (
    <div className="relative z-10">
      <div className="noise-overlay" />

      {/* Header */}
      <header className="sticky top-0 z-50" style={{ background: "rgba(10, 14, 26, 0.85)", backdropFilter: "blur(16px)", borderBottom: "1px solid var(--border-subtle)" }}>
        <div className="max-w-[1400px] mx-auto px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "linear-gradient(135deg, var(--accent-text), var(--accent-omni))" }}>
              <Layers size={16} color="#0a0e1a" strokeWidth={2.5} />
            </div>
            <span className="text-[15px] font-semibold" style={{ fontFamily: "var(--font-zh)" }}>
              百炼 API Explorer
            </span>
            <span className="text-[11px] tag-pill" style={{ background: "rgba(96,165,250,0.1)", color: "var(--accent-text)" }}>
              {totalModels} 个模型
            </span>
          </div>
          <nav className="flex items-center gap-1">
            <button
              onClick={() => setActiveSection("models")}
              className={`nav-link ${activeSection === "models" ? "active" : ""}`}
            >
              模型库
            </button>
            <button
              onClick={() => setActiveSection("troubleshoot")}
              className={`nav-link ${activeSection === "troubleshoot" ? "active" : ""}`}
            >
              问题排查
            </button>
            <button
              onClick={() => setActiveSection("guides")}
              className={`nav-link ${activeSection === "guides" ? "active" : ""}`}
            >
              最佳实践
            </button>
            <a
              href="https://help.aliyun.com/zh/model-studio/"
              target="_blank"
              rel="noopener noreferrer"
              className="nav-link flex items-center gap-1.5"
            >
              官方文档 <ExternalLink size={11} />
            </a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="hero-gradient pt-12 pb-8">
        <div className="max-w-[1400px] mx-auto px-6">
          <h1
            className="text-[42px] leading-tight mb-3"
            style={{ fontFamily: "var(--font-display)", fontWeight: 400, letterSpacing: "-0.02em" }}
          >
            <span style={{ color: "var(--accent-text)" }}>阿里云百炼</span>{" "}
            <span style={{ color: "var(--text-primary)" }}>模型 API 速查</span>
          </h1>
          <p className="text-[16px] max-w-2xl leading-relaxed" style={{ color: "var(--text-secondary)", fontFamily: "var(--font-zh)" }}>
            覆盖通义千问、DeepSeek、GLM、Kimi、MiniMax 等全部模型的参数说明、定价信息和常见问题解决方案。点击任意模型卡片展开查看完整 API 参数。
          </p>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3 mt-8">
            {modelsByCategory.map(({ category, count }) => (
              <button
                key={category}
                onClick={() => {
                  setActiveSection("models");
                  setActiveCategory(activeCategory === category ? "all" : category);
                }}
                className="stat-card text-left transition-all hover:scale-[1.02]"
                style={{
                  borderColor: activeCategory === category ? categoryAccent[category] : "var(--border-subtle)",
                }}
              >
                <div className="flex items-center gap-2 mb-2">
                  <span style={{ color: categoryAccent[category] }}>{categoryIcons[category]}</span>
                  <span className="text-[11px] font-medium" style={{ color: "var(--text-muted)", fontFamily: "var(--font-zh)" }}>
                    {categoryLabels[category]}
                  </span>
                </div>
                <div className="text-[22px] font-bold" style={{ color: categoryAccent[category], fontFamily: "var(--font-mono)" }}>
                  {count}
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Content */}
      <main className="max-w-[1400px] mx-auto px-6 pb-20">

        {/* Models Section */}
        {activeSection === "models" && (
          <div className="mt-8">
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <div className="relative flex-1">
                <Search
                  size={18}
                  style={{ color: "var(--text-muted)" }}
                  className="absolute left-4 top-1/2 -translate-y-1/2"
                />
                <input
                  type="text"
                  placeholder="搜索模型名称、ID、能力..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="search-input"
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-2 mb-6">
              <button
                onClick={() => setActiveCategory("all")}
                className={`filter-btn ${activeCategory === "all" ? "active" : ""}`}
              >
                全部 ({totalModels})
              </button>
              {categories.map((c) => {
                const count = models.filter((m) => m.category === c).length;
                return (
                  <button
                    key={c}
                    onClick={() => setActiveCategory(activeCategory === c ? "all" : c)}
                    className={`filter-btn ${activeCategory === c ? "active" : ""}`}
                    style={
                      activeCategory === c
                        ? { background: categoryAccent[c], borderColor: categoryAccent[c] }
                        : {}
                    }
                  >
                    {categoryLabels[c]} ({count})
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {filteredModels.map((model, i) => (
                <ModelCard key={model.id} model={model} index={i} />
              ))}
            </div>
            {filteredModels.length === 0 && (
              <div className="text-center py-20" style={{ color: "var(--text-muted)" }}>
                <Search size={40} className="mx-auto mb-3 opacity-30" />
                <p style={{ fontFamily: "var(--font-zh)" }}>未找到匹配的模型</p>
              </div>
            )}
          </div>
        )}

        {/* Troubleshoot Section */}
        {activeSection === "troubleshoot" && (
          <div className="mt-8">
            <div className="mb-6">
              <h2 className="text-[24px] font-bold mb-2" style={{ fontFamily: "var(--font-zh)" }}>
                问题排查手册
              </h2>
              <p className="text-[14px]" style={{ color: "var(--text-secondary)", fontFamily: "var(--font-zh)" }}>
                遇到错误？在这里找到常见错误码的原因和解决方案。
              </p>
            </div>

            <div className="tab-list mb-6">
              <button
                onClick={() => setTroubleFilter("all")}
                className={`filter-btn ${troubleFilter === "all" ? "active" : ""}`}
              >
                全部
              </button>
              {troubleshootCategories
                .filter((c) => troubleshootItems.some((i) => i.category === c))
                .map((c) => (
                  <button
                    key={c}
                    onClick={() => setTroubleFilter(troubleFilter === c ? "all" : c)}
                    className={`filter-btn ${troubleFilter === c ? "active" : ""}`}
                  >
                    {c}
                  </button>
                ))}
            </div>

            <div className="space-y-3">
              {filteredTroubles.map((item, i) => (
                <TroubleshootCard key={item.id} item={item} index={i} />
              ))}
            </div>

            <div className="mt-10">
              <h3 className="text-[18px] font-bold mb-4" style={{ fontFamily: "var(--font-zh)" }}>
                主要模型限流参考
              </h3>
              <div className="overflow-x-auto rounded-lg" style={{ border: "1px solid var(--border-subtle)" }}>
                <table className="param-table">
                  <thead>
                    <tr>
                      <th>模型</th>
                      <th>RPM (请求/分钟)</th>
                      <th>TPM (Token/分钟)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rateLimits.map((r) => (
                      <tr key={r.model}>
                        <td>{r.model}</td>
                        <td style={{ color: "var(--text-secondary)" }}>{r.rpm}</td>
                        <td style={{ color: "var(--text-secondary)" }}>{r.tpm}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Guides Section */}
        {activeSection === "guides" && (
          <div className="mt-8">
            <div className="mb-6">
              <h2 className="text-[24px] font-bold mb-2" style={{ fontFamily: "var(--font-zh)" }}>
                最佳实践指南
              </h2>
              <p className="text-[14px]" style={{ color: "var(--text-secondary)", fontFamily: "var(--font-zh)" }}>
                参数调优、模型选择、成本优化、Function Calling 等实用建议。
              </p>
            </div>

            <div className="tab-list mb-6">
              <button
                onClick={() => setTroubleFilter("all")}
                className={`filter-btn ${troubleFilter === "all" ? "active" : ""}`}
              >
                全部
              </button>
              {troubleshootCategories
                .filter((c) => guideItems.some((i) => i.category === c))
                .map((c) => (
                  <button
                    key={c}
                    onClick={() => setTroubleFilter(troubleFilter === c ? "all" : c)}
                    className={`filter-btn ${troubleFilter === c ? "active" : ""}`}
                  >
                    {c}
                  </button>
                ))}
            </div>

            <div className="space-y-3">
              {filteredGuides.map((item, i) => (
                <GuideCard key={item.id} item={item} index={i} />
              ))}
            </div>

            {/* Temperature Guide Table */}
            <div className="mt-10">
              <h3 className="text-[18px] font-bold mb-4" style={{ fontFamily: "var(--font-zh)" }}>
                Temperature 与 Top_p 速查表
              </h3>
              <div className="overflow-x-auto rounded-lg" style={{ border: "1px solid var(--border-subtle)" }}>
                <table className="param-table">
                  <thead>
                    <tr>
                      <th>场景</th>
                      <th>temperature</th>
                      <th>top_p</th>
                      <th>效果</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td style={{ fontFamily: "var(--font-zh)", color: "var(--text-primary)" }}>高确定性（法律、代码、事实）</td>
                      <td>0.1 - 0.3</td>
                      <td>0.3 - 0.5</td>
                      <td style={{ fontFamily: "var(--font-zh)", color: "var(--text-secondary)" }}>输出高度一致、确定性强</td>
                    </tr>
                    <tr>
                      <td style={{ fontFamily: "var(--font-zh)", color: "var(--text-primary)" }}>均衡模式（客服、文档）</td>
                      <td>0.5 - 0.8</td>
                      <td>0.6 - 0.8</td>
                      <td style={{ fontFamily: "var(--font-zh)", color: "var(--text-secondary)" }}>兼顾准确性和多样性</td>
                    </tr>
                    <tr>
                      <td style={{ fontFamily: "var(--font-zh)", color: "var(--text-primary)" }}>创意写作（文案、故事）</td>
                      <td>1.0 - 1.5</td>
                      <td>0.8 - 0.95</td>
                      <td style={{ fontFamily: "var(--font-zh)", color: "var(--text-secondary)" }}>多样、富有创意</td>
                    </tr>
                    <tr>
                      <td style={{ fontFamily: "var(--font-zh)", color: "var(--text-primary)" }}>极端探索（艺术实验）</td>
                      <td>1.5 - 2.0</td>
                      <td>0.95 - 1.0</td>
                      <td style={{ fontFamily: "var(--font-zh)", color: "var(--text-secondary)" }}>高度随机，不建议生产使用</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Cost Optimization Card */}
            <div className="mt-10 glass-card p-6" style={{ borderLeft: "3px solid var(--accent-embedding)" }}>
              <div className="flex items-center gap-2 mb-4">
                <DollarSign size={18} style={{ color: "var(--accent-embedding)" }} />
                <h3 className="text-[18px] font-bold" style={{ fontFamily: "var(--font-zh)" }}>
                  成本优化速览
                </h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 rounded-xl" style={{ background: "var(--bg-surface)" }}>
                  <div className="flex items-center gap-2 mb-2">
                    <Zap size={14} style={{ color: "var(--accent-embedding)" }} />
                    <span className="text-[13px] font-semibold" style={{ color: "var(--accent-embedding)", fontFamily: "var(--font-zh)" }}>
                      Batch API
                    </span>
                  </div>
                  <p className="text-[13px] leading-relaxed" style={{ color: "var(--text-secondary)", fontFamily: "var(--font-zh)" }}>
                    非实时任务使用批量接口，输入/输出均<strong style={{ color: "var(--accent-embedding)" }}>半价</strong>。24h 内返回。
                  </p>
                </div>
                <div className="p-4 rounded-xl" style={{ background: "var(--bg-surface)" }}>
                  <div className="flex items-center gap-2 mb-2">
                    <Zap size={14} style={{ color: "var(--accent-rerank)" }} />
                    <span className="text-[13px] font-semibold" style={{ color: "var(--accent-rerank)", fontFamily: "var(--font-zh)" }}>
                      上下文缓存
                    </span>
                  </div>
                  <p className="text-[13px] leading-relaxed" style={{ color: "var(--text-secondary)", fontFamily: "var(--font-zh)" }}>
                    显式缓存命中后输入价格仅 <strong style={{ color: "var(--accent-rerank)" }}>10%</strong>，隐式缓存 20%。
                  </p>
                </div>
                <div className="p-4 rounded-xl" style={{ background: "var(--bg-surface)" }}>
                  <div className="flex items-center gap-2 mb-2">
                    <Zap size={14} style={{ color: "var(--accent-audio)" }} />
                    <span className="text-[13px] font-semibold" style={{ color: "var(--accent-audio)", fontFamily: "var(--font-zh)" }}>
                      模型降级路由
                    </span>
                  </div>
                  <p className="text-[13px] leading-relaxed" style={{ color: "var(--text-secondary)", fontFamily: "var(--font-zh)" }}>
                    简单问题用 Flash (<strong style={{ color: "var(--accent-audio)" }}>0.15</strong> 元/百万Token)，复杂再升级。
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t py-8 px-6" style={{ borderColor: "var(--border-subtle)" }}>
        <div className="max-w-[1400px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[12px]" style={{ color: "var(--text-muted)", fontFamily: "var(--font-zh)" }}>
            数据来源：阿里云百炼官方文档。定价和参数可能随版本更新变化，请以官方为准。
          </p>
          <div className="flex items-center gap-4">
            <a
              href="https://help.aliyun.com/zh/model-studio/getting-started/models"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[12px] flex items-center gap-1"
              style={{ color: "var(--text-secondary)" }}
            >
              模型列表 <ExternalLink size={10} />
            </a>
            <a
              href="https://help.aliyun.com/zh/model-studio/model-pricing"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[12px] flex items-center gap-1"
              style={{ color: "var(--text-secondary)" }}
            >
              模型定价 <ExternalLink size={10} />
            </a>
            <a
              href="https://help.aliyun.com/zh/model-studio/developer-reference/api-reference"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[12px] flex items-center gap-1"
              style={{ color: "var(--text-secondary)" }}
            >
              API 参考 <ExternalLink size={10} />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
