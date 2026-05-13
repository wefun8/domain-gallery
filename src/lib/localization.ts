import type { DomainItem, DomainStatus, Locale } from "../types/domain";

export const DEFAULT_LOCALE: Locale = "zh";

export const localeNames: Record<Locale, string> = {
  zh: "中文",
  en: "EN"
};

export const uiCopy = {
  zh: {
    header: {
      ariaHome: "Name Shelf 首页",
      navGallery: "域名展厅",
      navFeatured: "精选",
      navCategories: "分类",
      navContact: "联系",
      contact: "联系购买",
      languageLabel: "语言切换"
    },
    intro: {
      eyebrow: "策展式域名收藏",
      title: "带着品牌想象力的域名收藏。",
      body:
        "浏览短品牌名、数字收藏、区域概念和技术身份。每个域名都被包装成一个潜在品牌资产，并保留清晰的购买联系入口。"
    },
    stats: {
      domains: "域名",
      featured: "精选",
      categories: "分类",
      extensions: "后缀"
    },
    filters: {
      aria: "域名筛选",
      searchSr: "搜索域名",
      searchPlaceholder: "搜索域名、标签或故事...",
      category: "分类",
      allCategories: "全部分类",
      extension: "后缀",
      allExtensions: "全部后缀",
      status: "状态",
      allStatus: "全部状态",
      sort: "排序",
      featured: "精选",
      reset: "重置",
      curated: "已策展"
    },
    sort: {
      recommended: "推荐",
      shortest: "最短",
      extension: "后缀",
      newest: "最新"
    },
    results: {
      eyebrow: "当前显示",
      count: (count: number) => `${count} 个域名`,
      privateLink: "私下收购咨询"
    },
    card: {
      tagsAria: (domain: string) => `${domain} 标签`,
      viewIdea: "查看灵感",
      inquire: "询价"
    },
    empty: {
      eyebrow: "没有匹配",
      title: "没有域名符合当前筛选。",
      reset: "重置筛选"
    },
    modal: {
      close: "关闭域名详情",
      suggestedUses: "适合场景",
      tags: "标签",
      priceInquiry: "联系获取收购细节",
      formDomain: "域名",
      formName: "姓名",
      formEmail: "邮箱",
      formOffer: "报价或预算",
      formMessage: "留言",
      defaultMessage: (domain: string) => `我对 ${domain} 感兴趣。`,
      mailSubject: (domain: string) => `咨询域名 ${domain}`,
      mailGreeting: (domain: string) => `你好，我对 ${domain} 感兴趣。`,
      mailName: "姓名",
      mailEmail: "邮箱",
      mailOffer: "报价或预算",
      mailMessage: "留言",
      openEmail: "打开邮件"
    },
    contact: {
      eyebrow: "私下询价",
      title: "看到适合下一个项目的名字了吗？",
      cta: "联系购买",
      subject: "域名组合购买咨询"
    }
  },
  en: {
    header: {
      ariaHome: "Name Shelf home",
      navGallery: "Gallery",
      navFeatured: "Featured",
      navCategories: "Categories",
      navContact: "Contact",
      contact: "Contact to Buy",
      languageLabel: "Language switcher"
    },
    intro: {
      eyebrow: "Curated domain shelf",
      title: "Brandable domains with a little story attached.",
      body:
        "Browse compact names, numeric collectibles, regional ideas, and technical identities. Each domain is framed as a possible brand asset, with purchase inquiries one click away."
    },
    stats: {
      domains: "Domains",
      featured: "Featured",
      categories: "Categories",
      extensions: "Extensions"
    },
    filters: {
      aria: "Domain filters",
      searchSr: "Search domains",
      searchPlaceholder: "Search domain, tag, story...",
      category: "Category",
      allCategories: "All categories",
      extension: "Extension",
      allExtensions: "All extensions",
      status: "Status",
      allStatus: "All status",
      sort: "Sort",
      featured: "Featured",
      reset: "Reset",
      curated: "Curated"
    },
    sort: {
      recommended: "Recommended",
      shortest: "Shortest",
      extension: "Extension",
      newest: "Newest"
    },
    results: {
      eyebrow: "Showing",
      count: (count: number) => `${count} domains`,
      privateLink: "Contact for private acquisitions"
    },
    card: {
      tagsAria: (domain: string) => `${domain} tags`,
      viewIdea: "View Idea",
      inquire: "Inquire"
    },
    empty: {
      eyebrow: "No matches",
      title: "No domains match these filters.",
      reset: "Reset filters"
    },
    modal: {
      close: "Close domain detail",
      suggestedUses: "Suggested uses",
      tags: "Tags",
      priceInquiry: "Contact for acquisition details",
      formDomain: "Domain",
      formName: "Name",
      formEmail: "Email",
      formOffer: "Offer or budget",
      formMessage: "Message",
      defaultMessage: (domain: string) => `I'm interested in ${domain}.`,
      mailSubject: (domain: string) => `Inquiry about ${domain}`,
      mailGreeting: (domain: string) => `Hi, I am interested in ${domain}.`,
      mailName: "Name",
      mailEmail: "Email",
      mailOffer: "Offer or budget",
      mailMessage: "Message",
      openEmail: "Open Email"
    },
    contact: {
      eyebrow: "Private inquiries",
      title: "See a name that fits your next project?",
      cta: "Contact to Buy",
      subject: "Domain portfolio inquiry"
    }
  }
} as const;

const statusLabels: Record<Locale, Record<DomainStatus, string>> = {
  zh: {
    inquiry: "可询价",
    fixed: "固定价格",
    reserved: "收藏中",
    not_for_sale: "非卖品",
    negotiating: "洽谈中"
  },
  en: {
    inquiry: "Inquiry",
    fixed: "Fixed price",
    reserved: "Reserved",
    not_for_sale: "Not for sale",
    negotiating: "Negotiating"
  }
};

const modalStatusLabels: Record<Locale, Record<DomainStatus, string>> = {
  zh: {
    inquiry: "可联系询价",
    fixed: "固定价格",
    reserved: "收藏中",
    not_for_sale: "非卖品",
    negotiating: "正在洽谈"
  },
  en: {
    inquiry: "Available by inquiry",
    fixed: "Fixed price",
    reserved: "Reserved",
    not_for_sale: "Not for sale",
    negotiating: "Negotiating"
  }
};

const categoryLabels: Record<Locale, Record<string, string>> = {
  zh: {
    "Short Brand": "短品牌",
    "Numeric Asset": "数字资产",
    Identity: "身份域名",
    "Cyber / Infrastructure": "安全与基础设施",
    "Regional Media": "区域媒体"
  },
  en: {}
};

const tagLabels: Record<Locale, Record<string, string>> = {
  zh: {
    short: "短域名",
    movement: "行动感",
    productivity: "效率工具",
    "three-letter": "三字母",
    regional: "区域",
    brandable: "品牌感",
    "dot-com": ".com",
    tooling: "工具产品",
    technical: "技术感",
    compact: "紧凑",
    numeric: "数字",
    "repeat digits": "重复数字",
    collectible: "收藏型",
    "romantic code": "520 记忆点",
    pattern: "数字规律",
    "paired digits": "成对数字",
    "premium pattern": "高记忆点",
    "nine sequence": "连续 9",
    identity: "身份",
    organization: "组织",
    portfolio: "作品集",
    security: "安全",
    infrastructure: "基础设施",
    memorable: "易记",
    media: "媒体"
  },
  en: {}
};

export function translateStatus(status: DomainStatus, locale: Locale) {
  return statusLabels[locale][status];
}

export function translateModalStatus(status: DomainStatus, locale: Locale) {
  return modalStatusLabels[locale][status];
}

export function translateCategory(category: string, locale: Locale) {
  return categoryLabels[locale][category] ?? category;
}

export function translateTag(tag: string, locale: Locale) {
  return tagLabels[locale][tag] ?? tag;
}

export function getDomainDisplay(domain: DomainItem, locale: Locale) {
  return {
    category: translateCategory(domain.category, locale),
    tags: domain.tags.map((tag) => translateTag(tag, locale)),
    tagline: domain.tagline[locale],
    story: domain.story[locale],
    useCases: domain.useCases.map((useCase) => useCase[locale])
  };
}
