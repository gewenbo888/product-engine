"use client";

import { ReactNode } from "react";
import { LangProvider, LangToggle, T, useLang } from "./lang";
import { SECTIONS, FUTURES, BIG_QUESTIONS } from "./content";
import ProductField from "./ProductField";
import CapabilityLadder from "./CapabilityLadder";
import NeedValueMap from "./NeedValueMap";
import InterfaceLab from "./InterfaceLab";
import IndustrialSystem from "./IndustrialSystem";
import SoftwareStack from "./SoftwareStack";
import AttentionLoop from "./AttentionLoop";
import MarketSystems from "./MarketSystems";
import AIProductSim from "./AIProductSim";
import MergeSim from "./MergeSim";
import ProductPowerModel from "./ProductPowerModel";
import ProductAnalyst from "./ProductAnalyst";
import ProductRecursionSim from "./ProductRecursionSim";

const VIS: Record<string, ReactNode> = {
  origin: <CapabilityLadder />,
  needs: <NeedValueMap />,
  design: <InterfaceLab />,
  industry: <IndustrialSystem />,
  software: <SoftwareStack />,
  attention: <AttentionLoop />,
  capital: <MarketSystems />,
  ai: <AIProductSim />,
  future: (
    <div className="space-y-8">
      <MergeSim />
      <FuturesGrid />
    </div>
  ),
  unified: (
    <div className="space-y-8">
      <ProductPowerModel />
      <QuestionsGrid />
    </div>
  ),
};

function Header() {
  return (
    <header className="fixed left-0 right-0 top-0 z-50 flex items-center justify-between border-b border-signal-500/12 bg-ink-950/80 px-5 py-3 backdrop-blur md:px-9">
      <div className="flex items-center gap-3">
        <svg viewBox="0 0 32 32" className="h-8 w-8">
          <rect x="3.5" y="3.5" width="25" height="25" rx="6" fill="none" stroke="#3d8bfd" strokeWidth="1.2" opacity="0.75" />
          <line x1="16" y1="16" x2="9" y2="9" stroke="#9b6dff" strokeWidth="1.2" />
          <line x1="16" y1="16" x2="23" y2="9" stroke="#2fd4a8" strokeWidth="1.2" />
          <line x1="16" y1="16" x2="16" y2="24" stroke="#f5a623" strokeWidth="1.2" />
          <circle cx="9" cy="9" r="2" fill="#9b6dff" />
          <circle cx="23" cy="9" r="2" fill="#2fd4a8" />
          <circle cx="16" cy="24" r="2" fill="#f5a623" />
          <circle cx="16" cy="16" r="3.3" fill="#6fb2ff" />
        </svg>
        <div className="leading-tight">
          <div className="display text-base text-ghost-50">Product Engine</div>
          <div className="zh text-[0.6rem] text-ghost-300">产品引擎</div>
        </div>
      </div>
      <nav className="hidden gap-5 font-mono text-[0.58rem] uppercase tracking-[0.18em] text-ghost-300 xl:flex">
        <a href="#origin" className="hover:text-signal-400">Origin</a>
        <a href="#needs" className="hover:text-signal-400">Needs</a>
        <a href="#design" className="hover:text-signal-400">Design</a>
        <a href="#industry" className="hover:text-signal-400">Industry</a>
        <a href="#software" className="hover:text-signal-400">Software</a>
        <a href="#attention" className="hover:text-signal-400">Attention</a>
        <a href="#ai" className="hover:text-signal-400">AI-native</a>
        <a href="#unified" className="hover:text-signal-400">Model</a>
      </nav>
      <div className="flex items-center gap-3">
        <LangToggle />
        <a href="https://psyverse.fun" className="hidden font-mono text-[0.58rem] uppercase tracking-[0.18em] text-mint-400 hover:text-signal-400 sm:block">← Psyverse</a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden pt-24">
      <div className="absolute inset-0 z-0 opacity-90"><ProductField /></div>
      <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-b from-ink-950/30 via-transparent to-ink-950" />
      <div className="relative z-20 mx-auto w-full max-w-6xl px-6 md:px-12">
        <div className="label-mono">Psyverse · An atlas of products</div>
        <div className="mt-2 font-mono text-[0.6rem] uppercase tracking-[0.3em] text-ghost-300">
          EN · 中文 · stone tool → factory → software → platform → behavioral architecture → agent → neural interface
        </div>
        <h1 className="display mt-6 text-6xl leading-[0.95] text-ghost-50 md:text-8xl">
          Product <span className="signal-text">Engine</span>
        </h1>
        <h2 className="zh mt-3 text-3xl text-ghost-200 md:text-5xl">产品引擎</h2>

        <p className="mt-9 max-w-2xl text-lg leading-relaxed text-ghost-100 md:text-xl">
          <T v={{
            en: "A product is not, at bottom, a thing you can sell. It is crystallized intention — a recurring problem solved once and frozen into a transferable form, so the next person need not solve it again. Civilization advances by externalizing capability into these frozen solutions: first our muscle, then our memory, then our perception, and now our reasoning. This is the story of that act, told from the stone tool to the autonomous agent.",
            zh: "产品，从根本上并不是一件你能拿去卖的东西。它是被结晶的意图——一个反复出现的问题，被解决过一次，并冻结为一种可转移的形态，于是下一个人无需再解一遍。文明，借由把能力外化进这些被冻结的解法而前行：先是我们的肌肉，然后是记忆，然后是感知，如今则是推理。这，是关于那一桩行为的故事，从石器，一路讲到自主代理。",
          }} />
        </p>

        <div className="mt-10 max-w-2xl holo rounded-lg p-6">
          <div className="label-mono">Central thesis · 核心论点</div>
          <p className="mt-3 text-xl leading-relaxed text-ghost-50 md:text-2xl">
            <T v={{
              en: "Products are condensed intelligence: the tools through which a civilization externalizes capability into the physical and digital world — and every product revolution rewrites how humans think, organize, and touch reality.",
              zh: "产品是被压缩的智能：是一个文明借以把能力外化进物理与数字世界的工具——而每一次产品革命，都重写着人类如何思考、如何组织、如何触碰现实。",
            }} />
          </p>
        </div>

        <div className="mt-12 flex flex-wrap gap-x-8 gap-y-2 font-mono text-[0.65rem] uppercase tracking-[0.2em] text-ghost-300">
          <span>10 systems · 十大系统</span>
          <span>live interface sims · 实时界面模拟</span>
          <span>capability ladder · attention loop · autonomy levels · merge sim</span>
        </div>
      </div>
    </section>
  );
}

function SectionBlock({ num, id, title, sub, body, vis }: { num: string; id: string; title: any; sub: any; body: any; vis?: ReactNode }) {
  return (
    <section id={id} className="relative border-t border-signal-500/8 px-6 py-24 md:px-12">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-baseline gap-4">
          <span className="display text-5xl text-signal-500/25">{num}</span>
          <div>
            <h2 className="display text-4xl text-ghost-50 md:text-5xl"><T v={title} /></h2>
            <h3 className="mt-1 text-lg text-mint-400"><T v={sub} /></h3>
          </div>
        </div>
        <div className="mt-5 h-px rule-signal opacity-50" />
        <p className="mt-8 max-w-3xl text-lg leading-relaxed text-ghost-200"><T v={body} /></p>
        {vis && <div className="mt-12">{vis}</div>}
      </div>
    </section>
  );
}

function sectionProps(id: string) {
  const s = SECTIONS.find((x) => x.id === id)!;
  return { num: s.num, id: s.id, title: s.title, sub: s.sub, body: s.body };
}

/* ---- Section 9 : futures grid ---- */
function FuturesGrid() {
  const { lang } = useLang();
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {FUTURES.map((f, i) => (
        <div key={i} className="holo rounded-xl p-5" style={{ borderTopColor: f.accent, borderTopWidth: 2 }}>
          <div className="flex items-center justify-between">
            <span className={`display text-lg text-ghost-50 ${lang === "zh" ? "zh" : ""}`}><T v={f.name} /></span>
            <span className="font-mono text-[0.55rem] uppercase tracking-wider" style={{ color: f.accent }}><T v={f.horizon} /></span>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-ghost-300"><T v={f.desc} /></p>
        </div>
      ))}
    </div>
  );
}

/* ---- Section 10 : open questions ---- */
function QuestionsGrid() {
  const { lang } = useLang();
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      {BIG_QUESTIONS.map((q, i) => (
        <div key={i} className="holo flex gap-4 rounded-xl p-5">
          <span className="mono shrink-0 text-2xl text-signal-400/60">{String(i + 1).padStart(2, "0")}</span>
          <div>
            <div className={`text-base leading-snug text-ghost-50 ${lang === "zh" ? "zh" : "display"}`}><T v={q.q} /></div>
            <p className="mt-2 font-mono text-[0.68rem] leading-relaxed text-mint-400/80">{q.lens.en}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

function Body() {
  const { lang } = useLang();
  return (
    <main className="relative bg-ink-950 text-ghost-100">
      <Header />
      <Hero />

      <div className="grid-bg border-y border-signal-500/12 bg-ink-900/60 py-2.5 overflow-hidden">
        <div className="whitespace-nowrap font-mono text-[0.65rem] uppercase tracking-[0.3em] text-mint-400/70 ticker inline-block">
          {(lang === "zh"
            ? "石器 · 火 · 文字 · 轮子 · 印刷 · 蒸汽机 · 流水线 · 品牌 · 操作系统 · 搜索 · 平台 · 信息流 · 推荐算法 · 应用 · 云 · 模型 · 代理 · 可穿戴 · 脑机接口 · 自适应界面 · "
            : "STONE TOOL · FIRE · WRITING · WHEEL · PRINT · STEAM · ASSEMBLY LINE · BRAND · OPERATING SYSTEM · SEARCH · PLATFORM · FEED · RECOMMENDER · APP · CLOUD · MODEL · AGENT · WEARABLE · NEURAL INTERFACE · ADAPTIVE UI · ").repeat(2)}
        </div>
      </div>

      {SECTIONS.map((s) => (
        <SectionBlock key={s.id} {...sectionProps(s.id)} vis={VIS[s.id]} />
      ))}

      {/* AI layer — the Product Analyst */}
      <section id="analyst" className="relative border-t border-signal-500/8 px-6 py-24 md:px-12">
        <div className="mx-auto max-w-6xl">
          <div className="label-mono">AI layer · 人工智能层</div>
          <h2 className="display mt-3 text-4xl text-ghost-50 md:text-5xl">
            <T v={{ en: "Ask the engine", zh: "向引擎发问" }} />
          </h2>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-ghost-200">
            <T v={{
              en: "Six disciplines, one question at a time. The analyst reads products structurally — as crystallized intention, not slogans — and answers from the lenses of a product strategist, a UX architect, a systems designer, a behavioral analyst, an industrial theorist, and a civilization technologist. It explains mechanisms, not marketing.",
              zh: "六门学科，每次一个问题。这位分析者结构性地阅读产品——把它读作被结晶的意图，而非口号——并从产品策略家、体验架构师、系统设计师、行为分析者、工业理论家与文明技术学者的视角作答。它解释机制，而非营销。",
            }} />
          </p>
          <div className="mt-12"><ProductAnalyst /></div>
        </div>
      </section>

      {/* Recursive engine */}
      <section id="recursion" className="relative border-t border-signal-500/8 px-6 py-24 md:px-12">
        <div className="mx-auto max-w-6xl">
          <div className="label-mono">Recursive engine · 递归引擎</div>
          <h2 className="display mt-3 text-4xl text-ghost-50 md:text-5xl">
            <T v={{ en: "Run the engine, scale by scale", zh: "逐尺度地，运行这台引擎" }} />
          </h2>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-ghost-200">
            <T v={{
              en: "The same move repeats from a stripped twig to a planet-spanning intelligence infrastructure: find a recurring problem, freeze a solution into a transferable form, drive its cost and friction toward zero, and let it scale to everyone who shares the problem. Let it run.",
              zh: "同一个动作，从一根剥好的树枝，一路重复到一套横跨行星的智能基础设施：找到一个反复出现的问题，把一个解法冻结为可转移的形态，把它的成本与摩擦推向零，再让它扩展到每一个共享这问题的人。让它运行起来。",
            }} />
          </p>
          <div className="mt-12"><ProductRecursionSim /></div>
        </div>
      </section>

      {/* Closing */}
      <section className="relative border-t border-signal-500/8 px-6 py-32 md:px-12">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="display text-4xl leading-snug text-ghost-50 md:text-6xl">
            <T v={{ en: "A product is reality, re-formed into something a human can perceive, decide about, and act upon.", zh: "产品，是被重新塑造的现实——塑造成某种人类能够感知、能够决断、能够行动之物。" }} />
          </h2>
          <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-ghost-300">
            <T v={{
              en: "From a knapped flint that outlives the hand that made it to an agent that pursues your goals while you sleep, the same act repeats: take a slice of reality that is hostile, costly or confusing, and re-form it into something easier to use. Products externalize ever more of what was once internal to us — muscle, memory, perception, reasoning — until civilization itself becomes a layered system of externalized intelligence. The future may hinge on a single design choice we are making now: whether products evolve from passive tools into adaptive systems that amplify human potential, or into prosthetics we cannot remove that quietly fragment and own us.",
              zh: "从一块比制作它的手活得更久的打磨燧石，到一个在你睡着时仍为你追逐目标的代理，同一桩行为不断重复：取走现实中充满敌意、代价高昂或令人困惑的一片，把它重新塑造成某种更易使用之物。产品，外化着越来越多曾经内在于我们之物——肌肉、记忆、感知、推理——直到文明本身，成为一个由外化智能构成的分层系统。未来，或许系于一个我们此刻正在做的设计选择：产品，究竟从被动的工具，演化为放大人类潜能的自适应系统，还是演化为我们无法摘除、并悄悄碎裂、占有我们的义肢。",
            }} />
          </p>
          <div className="mx-auto mt-10 max-w-xl rounded-lg border border-mint-500/25 bg-ink-900/60 p-5">
            <p className="text-xs leading-relaxed text-ghost-300">
              <T v={{
                en: "An educational synthesis of design theory, the history of technology, behavioral science, economics and systems thinking. Figures are order-of-magnitude; simulations are illustrative simplifications, not forecasts. It reads products by their mechanisms and trade-offs, and states open questions as open.",
                zh: "一份融合设计理论、技术史、行为科学、经济学与系统思维的教育性综述。文中数字为数量级估计；模拟为示意性的简化，而非预测。它以机制与权衡来阅读产品，并把悬而未决的问题，如实陈述为悬而未决。",
              }} />
            </p>
          </div>
          <div className="mx-auto mt-12 h-px w-40 rule-signal" />
          <p className="mt-6 font-mono text-[0.6rem] uppercase tracking-[0.4em] text-mint-400/70">
            Product Engine · 产品引擎 · Psyverse · 2026
          </p>
        </div>
      </section>

      <section id="psyverse-sovereign-funnel" className="border-t border-signal-500/12 bg-ink-950 px-6 py-12 md:px-12">
        <div className="mx-auto max-w-5xl rounded-2xl border border-signal-500/20 bg-white/[0.03] p-6 md:p-8">
          <div className="label-mono text-ghost-300 mb-2">
            <T v={{ en: "Sovereign Infrastructure", zh: "主权数字底座" }} />
          </div>
          <h2 className="text-xl md:text-2xl font-bold text-ghost-50 mb-2">
            <T v={{ en: "Stop Losing $400+/mo on 12% Platform Fees", zh: "别再让 12% 平台抽成吞噬你的现金流" }} />
          </h2>
          <p className="text-sm text-ghost-300 leading-relaxed mb-5">
            <T v={{ en: "After 29 days testing 83 live tools across 180 runs, we open-sourced all 83 MCP/x402 APIs and bundled 81 self-hosted kits ($59 vs $1,739 — save $1,680) plus the 180k-word Reality Sovereignty Digital OS ($29), so 100% margin stays yours.", zh: "经过 29 天 180 轮实测 83 款在线工具，所以我们将 83 个 MCP/x402 接口、81 套自托管源码包（$59 立省 $1,680，单买 $1,739）与 18 万字《现实主权》数字版（¥99 / $29）直接打包交付，利润 100% 归你。" }} />
          </p>
          <div className="grid sm:grid-cols-2 gap-3 mb-4">
            <a href="https://psyverse.fun/pay?src=product-engine&sku=master" target="_blank" rel="noopener noreferrer" className="block rounded-xl border border-white/20 p-4 hover:border-white/50 transition-colors">
              <div className="font-mono text-[10px] uppercase tracking-wider opacity-70"><T v={{ en: "FLAGSHIP TREATISE · $29 / ¥99", zh: "旗舰著作 · ¥99 / $29" }} /></div>
              <div className="text-sm md:text-base font-semibold text-ghost-50 mt-1"><T v={{ en: "Reality Sovereignty Digital Edition →", zh: "《现实主权》五卷本数字自贩机 →" }} /></div>
            </a>
            <a href="https://sovereign-ai.psyverse.fun/?src=product-engine" target="_blank" rel="noopener noreferrer" className="block rounded-xl border border-white/20 p-4 hover:border-white/50 transition-colors">
              <div className="font-mono text-[10px] uppercase tracking-wider opacity-70"><T v={{ en: "PRODUCTION BUNDLE · $59 VS $1,739", zh: "生产源码合辑 · $59 对比 $1,739" }} /></div>
              <div className="text-sm md:text-base font-semibold text-ghost-50 mt-1"><T v={{ en: "Sovereign AI Hub (83 Tools · 81 Kits) →", zh: "Sovereign AI Hub（83 工具 · 81 源码包）→" }} /></div>
            </a>
          </div>
          <div className="flex flex-wrap gap-5 font-mono text-xs text-ghost-300">
            <a href="https://psyverse.fun/pay?src=product-engine&sku=sovereign-ai#arsenal" target="_blank" rel="noopener noreferrer" className="hover:text-ghost-50 underline underline-offset-4"><T v={{ en: "Unlock 81-Kit ($59) →", zh: "自贩机 81 件套 ($59) →" }} /></a>
            <a href="https://ai-for-money.psyverse.fun/?src=product-engine" target="_blank" rel="noopener noreferrer" className="hover:text-ghost-50 underline underline-offset-4"><T v={{ en: "AI for Money Playbooks ↗", zh: "AI 搞钱实战配方库 ↗" }} /></a>
            <a href="https://psyverse.fun/payment?src=product-engine" target="_blank" rel="noopener noreferrer" className="hover:text-ghost-50 underline underline-offset-4"><T v={{ en: "Official Settlement (WeChat · Alipay · USDC · PayPal) ↗", zh: "官方收款通道（微信 · 支付宝 · USDC · PayPal）↗" }} /></a>
          </div>
        </div>
      </section>

      <footer className="border-t border-signal-500/12 bg-ink-950 px-6 py-16 md:px-12">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 md:grid-cols-3">
          <div>
            <div className="display text-xl text-ghost-50">Product Engine</div>
            <div className="zh mt-1 text-sm text-ghost-300">产品引擎</div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ghost-300">
              <T v={{ en: "The nature of products, human needs, design, technology, and civilizational function systems.", zh: "产品、人类需求、设计、技术与文明功能系统的本质。" }} />
            </p>
          </div>
          <div>
            <div className="label-mono">Systems · 系统</div>
            <ul className="mt-4 space-y-1.5 font-mono text-[0.65rem] uppercase tracking-[0.15em] text-ghost-300">
              {SECTIONS.slice(0, 6).map((s) => (
                <li key={s.id}><a href={`#${s.id}`} className="hover:text-signal-400">{s.num} · <T v={s.title} /></a></li>
              ))}
            </ul>
          </div>
          <div>
            <div className="label-mono">Companion archives</div>
            <ul className="mt-4 space-y-1.5 text-sm text-ghost-300">
              <li><a href="https://wealth-engine.psyverse.fun" className="hover:text-signal-300">Wealth Engine · 财富引擎</a></li>
              <li><a href="https://information-engine.psyverse.fun" className="hover:text-signal-300">Information Engine · 信息引擎</a></li>
              <li><a href="https://innovation-engines.psyverse.fun" className="hover:text-signal-300">Innovation Engines · 创新引擎</a></li>
              <li className="pt-3"><a href="https://psyverse.fun" className="text-mint-400 hover:text-signal-300">↩ All Psyverse archives</a></li>
            </ul>
          </div>
        </div>
        <div className="mx-auto mt-12 h-px max-w-7xl rule-signal" />
        <div className="mx-auto mt-6 flex max-w-7xl items-center justify-between text-[0.58rem] uppercase tracking-[0.3em] text-ghost-300">
          <div>© 2026 Gewenbo · Psyverse</div>
          <div>EN · 中文 · educational</div>
        </div>
      </footer>
    </main>
  );
}

export default function ProductEngine() {
  return (
    <LangProvider>
      <Body />
    </LangProvider>
  );
}
