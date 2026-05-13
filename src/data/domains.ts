import type { DomainItem } from "../types/domain";

const tx = (en: string, zh: string) => ({ en, zh });

export const domains: DomainItem[] = [
  {
    name: "mygo.im",
    extension: ".im",
    category: "Short Brand",
    tags: ["short", "movement", "productivity"],
    status: "inquiry",
    priceType: "inquiry",
    price: null,
    featured: true,
    tagline: tx(
      "A compact name for movement, messaging, or personal momentum.",
      "一个适合行动、消息或个人效率产品的紧凑名字。"
    ),
    story: tx(
      "MyGo has a direct rhythm and works well for products about action, travel, tasks, or personal progress.",
      "MyGo 节奏直接、有行动感，适合围绕出行、任务、效率或个人成长展开的产品。"
    ),
    useCases: [
      tx("mobile app", "移动应用"),
      tx("productivity tool", "效率工具"),
      tx("social product", "社交产品")
    ]
  },
  {
    name: "ccb.tw",
    extension: ".tw",
    category: "Short Brand",
    tags: ["three-letter", "regional", "brandable"],
    status: "inquiry",
    priceType: "inquiry",
    price: null,
    featured: true,
    tagline: tx("A crisp three-letter name with a regional edge.", "一个清爽的三字母区域品牌名。"),
    story: tx(
      "CCB is concise enough for a finance, community, or commerce brand that wants a compact Taiwan-oriented identity.",
      "CCB 足够短，也有区域识别度，适合金融、社区或商业项目作为台湾取向的紧凑身份。"
    ),
    useCases: [
      tx("regional brand", "区域品牌"),
      tx("commerce", "商业服务"),
      tx("finance", "金融产品")
    ]
  },
  {
    name: "2saw.com",
    extension: ".com",
    category: "Short Brand",
    tags: ["dot-com", "short", "tooling"],
    status: "inquiry",
    priceType: "inquiry",
    price: null,
    featured: true,
    tagline: tx("A sharp dot-com with tool, maker, and visual memory.", "一个带工具感和视觉记忆点的短 .com。"),
    story: tx(
      "2saw combines a number with a concrete word, making it useful for maker tools, creative utilities, or a compact product brand.",
      "2saw 把数字和具体词组合在一起，适合创作者工具、实用软件或简洁的产品品牌。"
    ),
    useCases: [
      tx("maker tool", "创作者工具"),
      tx("creative software", "创意软件"),
      tx("commerce", "商业产品")
    ]
  },
  {
    name: "httts.com",
    extension: ".com",
    category: "Short Brand",
    tags: ["dot-com", "technical", "compact"],
    status: "inquiry",
    priceType: "inquiry",
    price: null,
    featured: true,
    tagline: tx("A technical-looking dot-com with protocol energy.", "一个带协议感和技术气质的 .com。"),
    story: tx(
      "HTTTS feels adjacent to web protocols and infrastructure, giving it a memorable technical texture.",
      "HTTTS 接近 Web 协议和基础设施语境，有强烈的技术纹理和记忆点。"
    ),
    useCases: [
      tx("developer tool", "开发者工具"),
      tx("security product", "安全产品"),
      tx("infrastructure", "基础设施")
    ]
  },
  {
    name: "007777.xyz",
    extension: ".xyz",
    category: "Numeric Asset",
    tags: ["numeric", "repeat digits", "collectible"],
    status: "inquiry",
    priceType: "inquiry",
    price: null,
    featured: true,
    tagline: tx("A lucky numeric pattern built around sevens.", "围绕 7 形成的幸运数字组合。"),
    story: tx(
      "The repeated 7s make this name feel like a digital collectible, campaign code, or Web3 identity.",
      "连续的 7 让这个名字带有幸运和收藏感，适合数字藏品、活动代码或 Web3 身份。"
    ),
    useCases: [
      tx("digital collectible", "数字藏品"),
      tx("campaign page", "活动页"),
      tx("Web3 project", "Web3 项目")
    ]
  },
  {
    name: "005200.xyz",
    extension: ".xyz",
    category: "Numeric Asset",
    tags: ["numeric", "romantic code", "collectible"],
    status: "inquiry",
    priceType: "inquiry",
    price: null,
    featured: false,
    tagline: tx("A numeric keepsake with a soft memorability.", "一个带温度和记忆点的数字收藏名。"),
    story: tx(
      "520 carries a familiar affectionate reading in Chinese internet culture, making this useful for campaigns or collectible identity.",
      "520 在中文互联网语境里有熟悉的情感联想，适合活动页、收藏身份或社群发布。"
    ),
    useCases: [
      tx("campaign page", "活动页"),
      tx("collectible", "收藏品"),
      tx("community drop", "社群发布")
    ]
  },
  {
    name: "545555.xyz",
    extension: ".xyz",
    category: "Numeric Asset",
    tags: ["numeric", "repeat digits", "pattern"],
    status: "inquiry",
    priceType: "inquiry",
    price: null,
    featured: false,
    tagline: tx("A rhythmic numeric domain with strong repetition.", "一个重复感强、节奏明确的数字域名。"),
    story: tx(
      "The 5-heavy pattern gives the name a chant-like quality for promotions, drops, or numeric collections.",
      "大量的 5 让它有口号式节奏，适合促销活动、数字收藏或短落地页。"
    ),
    useCases: [
      tx("promotion", "促销活动"),
      tx("numeric collection", "数字收藏"),
      tx("landing page", "落地页")
    ]
  },
  {
    name: "552333.xyz",
    extension: ".xyz",
    category: "Numeric Asset",
    tags: ["numeric", "paired digits", "pattern"],
    status: "inquiry",
    priceType: "inquiry",
    price: null,
    featured: false,
    tagline: tx("A balanced numeric pattern with paired and repeated digits.", "一个由成对和重复数字组成的平衡组合。"),
    story: tx(
      "552333 has a structured cadence that suits collectible inventories, short campaigns, or membership codes.",
      "552333 有清晰的数字节奏，适合收藏目录、短期活动或会员编号概念。"
    ),
    useCases: [
      tx("membership", "会员体系"),
      tx("campaign", "活动项目"),
      tx("digital collectible", "数字藏品")
    ]
  },
  {
    name: "999499.xyz",
    extension: ".xyz",
    category: "Numeric Asset",
    tags: ["numeric", "premium pattern", "collectible"],
    status: "inquiry",
    priceType: "inquiry",
    price: null,
    featured: false,
    tagline: tx("A dense numeric name with a high-energy nine pattern.", "一个以 9 为核心的高能数字组合。"),
    story: tx(
      "The repeated 9s give the domain an abundant, celebratory feel for digital campaigns or collector pages.",
      "重复的 9 带来丰盛和庆典感，适合数字活动、收藏页或 Web3 身份。"
    ),
    useCases: [
      tx("collector page", "收藏页"),
      tx("campaign", "活动项目"),
      tx("Web3 identity", "Web3 身份")
    ]
  },
  {
    name: "999943.xyz",
    extension: ".xyz",
    category: "Numeric Asset",
    tags: ["numeric", "nine sequence", "collectible"],
    status: "inquiry",
    priceType: "inquiry",
    price: null,
    featured: false,
    tagline: tx("A numeric domain led by a strong sequence of nines.", "一个由连续 9 开场的强记忆数字名。"),
    story: tx(
      "999943 starts with a powerful repeated pattern and closes with a distinctive tail, useful for numbered collections.",
      "999943 以强烈重复开头，并用独特尾数收束，适合编号收藏或数字身份。"
    ),
    useCases: [
      tx("numbered collection", "编号收藏"),
      tx("campaign page", "活动页"),
      tx("digital identity", "数字身份")
    ]
  },
  {
    name: "arcott.org",
    extension: ".org",
    category: "Identity",
    tags: ["identity", "organization", "portfolio"],
    status: "reserved",
    priceType: "hidden",
    price: null,
    featured: false,
    tagline: tx(
      "A reserved identity domain for an organization or personal presence.",
      "一个适合组织或个人身份的保留域名。"
    ),
    story: tx(
      "Arcott reads like a surname, studio, or small organization identity, so it is best treated as held by default.",
      "Arcott 像姓氏、工作室或小型组织名，默认更适合作为保留身份资产展示。"
    ),
    useCases: [
      tx("personal site", "个人网站"),
      tx("organization", "组织官网"),
      tx("portfolio", "作品集")
    ]
  },
  {
    name: "ddos.you",
    extension: ".you",
    category: "Cyber / Infrastructure",
    tags: ["security", "infrastructure", "memorable"],
    status: "inquiry",
    priceType: "inquiry",
    price: null,
    featured: false,
    tagline: tx("A direct security-flavored name with a provocative edge.", "一个直接、醒目、带安全技术感的名字。"),
    story: tx(
      "DDOS is instantly recognizable in security and infrastructure circles, giving this domain strong recall for cyber education or tooling.",
      "DDOS 在安全和基础设施圈层里识别度很高，适合安全教育、工具产品或技术内容品牌。"
    ),
    useCases: [
      tx("security education", "安全教育"),
      tx("infrastructure tool", "基础设施工具"),
      tx("cyber newsletter", "安全通讯")
    ]
  },
  {
    name: "r18.asia",
    extension: ".asia",
    category: "Regional Media",
    tags: ["regional", "media", "short"],
    status: "inquiry",
    priceType: "inquiry",
    price: null,
    featured: false,
    tagline: tx("A short regional name for a focused media or content concept.", "一个适合区域媒体或内容项目的短名字。"),
    story: tx(
      "R18 is compact and direct, while .asia gives it a regional scope for content, directories, or media projects.",
      "R18 简短直接，.asia 赋予它区域范围，适合内容、目录或媒体项目。"
    ),
    useCases: [
      tx("regional media", "区域媒体"),
      tx("directory", "目录产品"),
      tx("content brand", "内容品牌")
    ]
  }
];
