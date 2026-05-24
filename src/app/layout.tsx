import type { Metadata } from "next";
import "./globals.css";
import Script from "next/script";

const TITLE_EN =
  "Product Engine · The Nature of Products, Human Needs, Design, Technology & Civilizational Function Systems";
const TITLE_ZH = "产品引擎 · 产品、人类需求、设计、技术与文明功能系统的本质";
const DESC =
  "A civilization-scale, bilingual exploration of products — not as commodities but as crystallized intention: recurring problems frozen into transferable form. From the stone tool to the autonomous agent, how civilization externalizes memory, labor, perception and reasoning into the things it makes, and how every product revolution rewrites how humans think, organize, and interact with reality.";

export const metadata: Metadata = {
  metadataBase: new URL("https://product-engine.psyverse.fun"),
  title: `${TITLE_EN} | ${TITLE_ZH}`,
  description: DESC,
  keywords: [
    "products", "product design", "industrial design", "UX design", "user experience", "interface",
    "human needs", "value creation", "jobs to be done", "affordances", "usability", "design principles",
    "tools", "technology", "externalized capability", "crystallized intention", "the nature of products",
    "industrialization", "mass production", "assembly line", "automation", "supply chain", "manufacturing",
    "software", "operating systems", "platforms", "digital products", "network effects", "creator economy",
    "attention economy", "behavioral design", "persuasive design", "dopamine", "infinite scroll", "engagement",
    "platform capitalism", "AI economy", "decentralized products", "protocols",
    "AI-native products", "autonomous agents", "adaptive interfaces", "product autonomy",
    "wearables", "neural interfaces", "brain-computer interface", "digital twins", "augmented cognition",
    "human-machine integration", "civilization", "systems theory", "unified product model",
    "Psy Protocol", "product strategy", "systems design",
    "产品", "产品设计", "工业设计", "用户体验", "界面", "人类需求", "价值创造", "可供性", "设计原则",
    "工具", "技术", "外化能力", "被结晶的意图", "产品的本质", "工业化", "大规模生产", "流水线",
    "自动化", "供应链", "制造", "软件", "操作系统", "平台", "数字产品", "网络效应", "创作者经济",
    "注意力经济", "行为设计", "说服式设计", "多巴胺", "无限滚动", "平台资本主义", "人工智能经济",
    "去中心化产品", "协议", "AI 原生产品", "自主代理", "自适应界面", "可穿戴", "神经接口", "脑机接口",
    "数字孪生", "增强认知", "人机融合", "文明", "系统论", "统一产品模型",
  ],
  authors: [{ name: "Gewenbo", url: "https://psyverse.fun" }],
  alternates: { canonical: "/", languages: { en: "/", "zh-CN": "/", "x-default": "/" } },
  openGraph: {
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: "Product Engine · 产品引擎 — The Nature of Products" }],
    title: TITLE_EN,
    description:
      "From the stone tool to the autonomous agent. A bilingual atlas of products — needs, design, interfaces, industrialization, software, attention, AI-native systems, human–machine merging, and a unified model of civilizational product power.",
    url: "https://product-engine.psyverse.fun/",
    siteName: "Psyverse",
    type: "website",
    locale: "en_US",
    alternateLocale: ["zh_CN"],
  },
  twitter: {
    images: ["/twitter-image.png"],
    card: "summary_large_image",
    title: TITLE_EN,
    description: "Products are not commodities. They are condensed intelligence — civilization externalizing capability into the physical and digital world. A bilingual exploration.",
  },
  robots: { index: true, follow: true },
  other: { "theme-color": "#06070a" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Manrope:wght@300;400;500;600;700&family=JetBrains+Mono:wght@300;400;500&family=Noto+Sans+SC:wght@400;500;700&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: TITLE_EN,
              alternateName: TITLE_ZH,
              description: DESC,
              url: "https://product-engine.psyverse.fun/",
              inLanguage: ["en", "zh-CN"],
              author: { "@type": "Person", name: "Gewenbo", url: "https://psyverse.fun/" },
              publisher: { "@type": "Organization", name: "Psyverse", url: "https://psyverse.fun/" },
            }),
          }}
        />
      </head>
      <body className="bg-ink-950 text-ghost-100 antialiased">
        {children}
        <Script src="https://analytics-dashboard-two-blue.vercel.app/tracker.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
