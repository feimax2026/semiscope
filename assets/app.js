const DEFAULT_LANG = "ja";
const STORAGE_KEY = "semiscope-language";

const state = {
  data: null,
  lang: readStoredLanguage(),
  segmentFilter: "all",
  query: ""
};

const I18N = {
  ja: {
    appTitle: "半導体産業バリューチェーン・マップ",
    navMap: "産業マップ",
    navJapan: "日本フォーカス",
    navBottlenecks: "ボトルネック",
    navCompanies: "企業カード",
    navTheses: "仮説",
    primaryNav: "主要ナビゲーション",
    languageSelector: "言語切替",
    heroTitle: "半導体産業チェーン・マップ",
    heroSubtitle: "上流の技術基盤、中核となる半導体バリューチェーン、下流の需要産業を一枚のマップで可視化します。",
    legendUpstream: "上流",
    legendCore: "中核チェーン",
    legendDownstream: "下流・需要側",
    legendJapan: "日本企業",
    mapLegend: "産業チェーン凡例",
    summaryMapNodes: "表示企業",
    summarySegments: "産業セグメント",
    summaryCompanyCards: "戦略カード",
    summaryTheses: "追跡中の仮説",
    japanEyebrow: "Japan Focus",
    japanTitle: "日本半導体産業の重点企業",
    japanIntro: "日本語求職向けに、装置・材料・メモリ・センサー・車載・先端ロジックの観点から、主要企業の役割と戦略的位置づけを整理します。",
    roleInJapan: "日本産業内の役割",
    whyJapan: "なぜ日本で重要か",
    careerLens: "求職での見方",
    watch: "観察シグナル",
    officialSources: "公式ソース",
    segmentEyebrow: "Segment Analysis",
    segmentTitle: "各セグメントがどこで価値を握るか",
    bottleneckEyebrow: "Bottleneck Map",
    bottleneckTitle: "成長を制約するもの",
    bottleneckIntro: "強い産業ツールは、存在する企業を並べるだけでなく、何が希少で、誰が影響を受け、どのシグナルで見方が変わるかを示します。",
    companyEyebrow: "Company Strategy Cards",
    companyTitle: "会社概要ではなく、戦略的位置づけを見る",
    filterSegment: "セグメント",
    filterSearch: "検索",
    searchPlaceholder: "企業、国、コントロールポイント...",
    thesisEyebrow: "Thesis Tracker",
    thesisTitle: "自分の仮説を見える形にする",
    thesisIntro: "ここにあるのは作業仮説です。何が起きれば見方を変えるのかも明記し、断定ではなく思考過程を示します。",
    signalEyebrow: "Signals",
    signalTitle: "週次インテリジェンスの種",
    tableDate: "日付",
    tableSignal: "シグナル",
    tableType: "分類",
    tableMyTake: "見方",
    methodEyebrow: "Method",
    methodTitle: "ニュースの山ではなく、判断の道具にする",
    methodFactTitle: "事実と判断を分ける",
    methodFactBody: "企業カードでは、確認できる事実と自分の読みを分けて記録します。",
    methodSignalTitle: "シグナルを影響で分類する",
    methodSignalBody: "ニュースを需要、供給、投資、政策、技術ロードマップなどの観点で分類します。",
    methodThesisTitle: "見方が変わる条件を残す",
    methodThesisBody: "仮説には反証材料と、見方を変える条件も書きます。",
    footerNote: "日本語求職を主軸にした、更新型の半導体産業リサーチプロジェクト。",
    allSegments: "すべて",
    controlPoint: "コントロールポイント",
    whyItMatters: "なぜ重要か",
    scarcity: "希少性",
    reliefTimeline: "解消までの時間軸",
    companiesExposed: "影響を受ける企業",
    signalsToWatch: "見るべきシグナル",
    position: "産業内の位置",
    dependencies: "依存関係",
    pricingPower: "価格決定力",
    substitutionRisk: "代替リスク",
    aiExposure: "AI需要との関係",
    myRead: "自分の読み",
    why: "なぜそう見るか",
    evidence: "根拠",
    against: "反証材料",
    changeMind: "見方を変える条件",
    affectedCompanies: "影響を受ける企業",
    lastUpdated: "最終更新",
    country: "国・地域",
    segment: "セグメント",
    aboutEyebrow: "About / Method",
    aboutTitle: "このサイトの使い方",
    aboutIntro: "SemiScopeは、日本で半導体業界への転職を目指すために、産業構造・主要企業・ボトルネック・自分の仮説を整理するリサーチツールです。",
    aboutMapTitle: "まず全体像を見る",
    aboutMapBody: "産業マップでは、上流の技術基盤、中核チェーン、下流需要を一枚で把握します。企業を単独ではなく、どの需要や制約とつながるかで見ます。",
    aboutCompanyTitle: "企業を戦略的位置で読む",
    aboutCompanyBody: "会社概要ではなく、どのコントロールポイントを持つか、誰に依存し、誰から需要を受けるかを中心に整理します。",
    aboutThesisTitle: "仮説を更新する",
    aboutThesisBody: "ニュースを蓄積するだけでなく、何が起きれば見方を変えるかを残し、業界理解を継続的に更新します。",
    title: "SemiScope | 半導体産業バリューチェーン・マップ"
  },
  en: {
    appTitle: "Semiconductor Strategy Intelligence Map",
    navMap: "Industry Map",
    navJapan: "Japan Focus",
    navBottlenecks: "Bottlenecks",
    navCompanies: "Companies",
    navTheses: "Theses",
    primaryNav: "Primary navigation",
    languageSelector: "Language selector",
    heroTitle: "Semiconductor Industry Chain Map",
    heroSubtitle: "A first-screen map of upstream enablers, the core semiconductor value chain, and downstream demand anchors.",
    legendUpstream: "Upstream",
    legendCore: "Core chain",
    legendDownstream: "Downstream",
    legendJapan: "Japan HQ",
    mapLegend: "Industry chain legend",
    summaryMapNodes: "mapped companies",
    summarySegments: "segments",
    summaryCompanyCards: "strategy cards",
    summaryTheses: "tracked theses",
    japanEyebrow: "Japan Focus",
    japanTitle: "Priority Companies in Japan's Semiconductor Industry",
    japanIntro: "A Japan-focused recruiting view of key companies across equipment, materials, memory, sensors, automotive, and advanced logic.",
    roleInJapan: "Role in Japan",
    whyJapan: "Why it matters in Japan",
    careerLens: "Career lens",
    watch: "Signals to watch",
    officialSources: "Official sources",
    segmentEyebrow: "Segment Analysis",
    segmentTitle: "Where Each Segment Controls Value",
    bottleneckEyebrow: "Bottleneck Map",
    bottleneckTitle: "What Can Constrain Growth",
    bottleneckIntro: "The strongest industry tools do not only list what exists. They show what is scarce, who is exposed, and what signals would change the judgment.",
    companyEyebrow: "Company Strategy Cards",
    companyTitle: "Strategic Position, Not Profile Summary",
    filterSegment: "Segment",
    filterSearch: "Search",
    searchPlaceholder: "Company, country, control point...",
    thesisEyebrow: "Thesis Tracker",
    thesisTitle: "Make Judgment Visible",
    thesisIntro: "These are working hypotheses. Each one includes what would change the view, so the project shows thinking rather than certainty theater.",
    signalEyebrow: "Signals",
    signalTitle: "Weekly Intelligence Seeds",
    tableDate: "Date",
    tableSignal: "Signal",
    tableType: "Type",
    tableMyTake: "My Take",
    methodEyebrow: "Method",
    methodTitle: "How The Database Avoids Being A News Pile",
    methodFactTitle: "Separate Facts From Judgment",
    methodFactBody: "Company cards distinguish source-linked facts from the My read field.",
    methodSignalTitle: "Classify Signals By Impact",
    methodSignalBody: "News is classified by demand, supply, capex, policy, roadmap, margin, or customer impact.",
    methodThesisTitle: "Track What Would Change The View",
    methodThesisBody: "Theses include counter-evidence and change-my-mind criteria.",
    footerNote: "A living semiconductor research project built for Japan-focused recruiting.",
    allSegments: "All segments",
    controlPoint: "Control point",
    whyItMatters: "Why it matters",
    scarcity: "Scarcity",
    reliefTimeline: "Relief timeline",
    companiesExposed: "Companies exposed",
    signalsToWatch: "Signals to watch",
    position: "Position",
    dependencies: "Dependencies",
    pricingPower: "Pricing power",
    substitutionRisk: "Substitution risk",
    aiExposure: "AI exposure",
    myRead: "My read",
    why: "Why",
    evidence: "Evidence",
    against: "Against",
    changeMind: "Would change my mind",
    affectedCompanies: "Affected companies",
    lastUpdated: "Last updated",
    country: "Country",
    segment: "Segment",
    aboutEyebrow: "About / Method",
    aboutTitle: "How To Use This Site",
    aboutIntro: "SemiScope is a research tool for Japan-focused semiconductor recruiting. It organizes industry structure, priority companies, bottlenecks, and working theses.",
    aboutMapTitle: "Start With The System",
    aboutMapBody: "The industry map shows upstream enablers, the core semiconductor chain, and downstream demand in one view. Companies are read through their relationships to demand and constraints.",
    aboutCompanyTitle: "Read Companies By Position",
    aboutCompanyBody: "Instead of profile summaries, the database focuses on control points, dependencies, demand exposure, and strategic role.",
    aboutThesisTitle: "Update The Thesis",
    aboutThesisBody: "The project tracks not only news, but also what would change the view, making industry learning cumulative.",
    title: "SemiScope | Semiconductor Strategy Intelligence Map"
  },
  zh: {
    appTitle: "半导体产业链战略地图",
    navMap: "产业地图",
    navJapan: "日本专题",
    navBottlenecks: "瓶颈",
    navCompanies: "公司卡片",
    navTheses: "产业判断",
    primaryNav: "主要导航",
    languageSelector: "语言切换",
    heroTitle: "半导体产业链地图",
    heroSubtitle: "用一张图展示上游技术基础、核心半导体链条和下游需求锚点。",
    legendUpstream: "上游",
    legendCore: "核心链条",
    legendDownstream: "下游需求",
    legendJapan: "日本企业",
    mapLegend: "产业链图例",
    summaryMapNodes: "地图企业",
    summarySegments: "产业环节",
    summaryCompanyCards: "战略卡片",
    summaryTheses: "跟踪判断",
    japanEyebrow: "Japan Focus",
    japanTitle: "日本半导体产业重点企业",
    japanIntro: "面向日本求职，从设备、材料、存储、传感器、车载和先进逻辑角度整理重点公司的角色和战略位置。",
    roleInJapan: "在日本产业中的角色",
    whyJapan: "为什么对日本重要",
    careerLens: "求职理解角度",
    watch: "观察信号",
    officialSources: "官方来源",
    segmentEyebrow: "Segment Analysis",
    segmentTitle: "各环节在哪里控制价值",
    bottleneckEyebrow: "Bottleneck Map",
    bottleneckTitle: "什么会限制行业增长",
    bottleneckIntro: "有价值的行业工具不只是罗列公司，而是说明什么稀缺、谁受影响、哪些信号会改变判断。",
    companyEyebrow: "Company Strategy Cards",
    companyTitle: "看战略位置，而不是公司简介",
    filterSegment: "环节",
    filterSearch: "搜索",
    searchPlaceholder: "公司、国家、控制点...",
    thesisEyebrow: "Thesis Tracker",
    thesisTitle: "把产业判断变成可追踪假设",
    thesisIntro: "这些是工作假设。每条都写出什么会改变判断，展示思考过程而不是简单下结论。",
    signalEyebrow: "Signals",
    signalTitle: "每周情报线索",
    tableDate: "日期",
    tableSignal: "信号",
    tableType: "类型",
    tableMyTake: "我的判断",
    methodEyebrow: "Method",
    methodTitle: "不要做新闻堆砌，要做判断工具",
    methodFactTitle: "区分事实和判断",
    methodFactBody: "公司卡片把可验证事实和我的判断分开记录。",
    methodSignalTitle: "按影响分类信号",
    methodSignalBody: "新闻按需求、供给、资本开支、政策、技术路线等影响分类。",
    methodThesisTitle: "记录什么会改变看法",
    methodThesisBody: "每条假设都保留反证和改变判断的条件。",
    footerNote: "以日本求职为主轴的持续更新型半导体产业研究项目。",
    allSegments: "全部",
    controlPoint: "控制点",
    whyItMatters: "为什么重要",
    scarcity: "稀缺性",
    reliefTimeline: "缓解时间",
    companiesExposed: "受影响公司",
    signalsToWatch: "观察信号",
    position: "产业位置",
    dependencies: "依赖关系",
    pricingPower: "定价能力",
    substitutionRisk: "替代风险",
    aiExposure: "AI 需求关联",
    myRead: "我的判断",
    why: "为什么",
    evidence: "证据",
    against: "反证",
    changeMind: "什么会改变判断",
    affectedCompanies: "受影响公司",
    lastUpdated: "最后更新",
    country: "国家/地区",
    segment: "环节",
    aboutEyebrow: "About / Method",
    aboutTitle: "如何使用这个网站",
    aboutIntro: "SemiScope 是一个面向日本半导体求职的研究工具，用来整理产业结构、重点企业、瓶颈和可持续更新的产业判断。",
    aboutMapTitle: "先看系统结构",
    aboutMapBody: "产业地图把上游技术基础、核心半导体链条和下游需求放在一张图里，重点看企业和需求、约束之间的关系。",
    aboutCompanyTitle: "按战略位置理解企业",
    aboutCompanyBody: "数据库不做公司简介堆砌，而是关注控制点、依赖关系、需求暴露和战略角色。",
    aboutThesisTitle: "持续更新判断",
    aboutThesisBody: "项目不只是收集新闻，也记录什么会改变判断，让行业学习可以积累。",
    title: "SemiScope | 半导体产业链战略地图"
  }
};

const SEGMENT_NAMES = {
  ja: {
    "EDA & IP": "EDA・IP",
    "Chip Design": "チップ設計",
    "Foundry": "ファウンドリ",
    "Foundry / Advanced Packaging": "ファウンドリ・先端パッケージング",
    "Lithography": "リソグラフィ",
    "Wafer Fab Equipment": "前工程製造装置",
    "Materials": "材料",
    "Memory & HBM": "メモリ・HBM",
    "Memory / Foundry": "メモリ・ファウンドリ",
    "Advanced Packaging": "先端パッケージング"
  },
  en: {},
  zh: {
    "EDA & IP": "EDA 与 IP",
    "Chip Design": "芯片设计",
    "Foundry": "晶圆代工",
    "Foundry / Advanced Packaging": "晶圆代工/先进封装",
    "Lithography": "光刻",
    "Wafer Fab Equipment": "晶圆制造设备",
    "Materials": "材料",
    "Memory & HBM": "存储与 HBM",
    "Memory / Foundry": "存储/晶圆制造",
    "Advanced Packaging": "先进封装"
  }
};

const SEGMENT_COPY = {
  ja: {
    "eda-ip": {
      name: "EDA・IP",
      stage: "上流",
      role: "チップ設計を可能にする設計ソフトウェアと再利用可能な知的財産。",
      controlPoint: "設計フローへの組み込み、検証力、IPエコシステム、サインオフへの信頼。",
      whyItMatters: "売上規模は製造より小さく見えても、先端チップの設計・検証・テープアウトに不可欠な高レバレッジ領域です。"
    },
    design: {
      name: "チップ設計",
      stage: "ファブレス / IDM",
      role: "アーキテクチャ、性能目標、ソフトウェアエコシステム、顧客用途を定義する。",
      controlPoint: "アーキテクチャ、ソフトウェアの堀、顧客関係、システム統合力。",
      whyItMatters: "設計企業は用途レイヤーを握ることで、製造・メモリ・パッケージングへの需要を定義します。"
    },
    foundry: {
      name: "ファウンドリ",
      stage: "製造",
      role: "設計されたチップを量産可能なウェハに変換する。",
      controlPoint: "プロセス技術、歩留まり学習、設備投資規律、顧客からの信頼。",
      whyItMatters: "先端顧客はノードだけでなく、歩留まり、ロードマップ、パッケージング統合、機密性を買っています。"
    },
    lithography: {
      name: "リソグラフィ",
      stage: "装置",
      role: "ウェハ上に微細パターンを形成し、プロセスノードの微細化を可能にする。",
      controlPoint: "光学、光源、精密ステージ、ソフトウェア、サービス網を束ねるシステム統合。",
      whyItMatters: "リソグラフィは先端製造における最も明確な戦略的ボトルネックの一つです。"
    },
    wfe: {
      name: "前工程製造装置",
      stage: "装置",
      role: "成膜、エッチング、検査、計測、洗浄、プロセス制御を担う。",
      controlPoint: "プロセスレシピ、既存顧客基盤、サービス収益、ファブとの共同開発。",
      whyItMatters: "製造工程が複雑化するほど、装置とサービスの重要性が増します。"
    },
    materials: {
      name: "材料",
      stage: "上流",
      role: "ウェハ、ガス、薬液、フォトレジスト、スラリー、マスク、基板を供給する。",
      controlPoint: "品質、純度、信頼性、認定サイクル、供給安定性。",
      whyItMatters: "材料は目立ちにくいものの、小さな供給不安がファブ全体の生産に影響します。"
    },
    "memory-hbm": {
      name: "メモリ・HBM",
      stage: "メモリ",
      role: "DRAM、NAND、AI計算に必要な高帯域メモリを供給する。",
      controlPoint: "帯域幅、積層、歩留まり、能力配分、顧客認定。",
      whyItMatters: "AIアクセラレータはメモリ帯域に強く依存し、HBMがメモリ産業の利益構造を変えています。"
    },
    "advanced-packaging": {
      name: "先端パッケージング",
      stage: "後工程 / システム統合",
      role: "チップ、メモリ、基板、インターポーザを高性能システムとして接続する。",
      controlPoint: "CoWoS型能力、基板供給、熱制約、歩留まり、顧客調整。",
      whyItMatters: "AIシステムでは、前工程だけでなくチップとメモリの統合が性能と供給の制約になります。"
    }
  },
  zh: {
    "eda-ip": {
      name: "EDA 与 IP",
      stage: "上游",
      role: "让芯片设计成为可能的软件工具和可复用知识产权模块。",
      controlPoint: "工作流绑定、验证深度、IP 生态和 sign-off 信任。",
      whyItMatters: "EDA/IP 的直接收入不如晶圆厂大，但处在极高杠杆的位置，先进芯片离不开可信工具和 IP。"
    },
    design: {
      name: "芯片设计",
      stage: "Fabless / IDM",
      role: "定义架构、性能目标、软件生态和客户应用。",
      controlPoint: "架构、软件护城河、客户关系和系统集成能力。",
      whyItMatters: "设计公司控制应用层，就能定义整个供应链的需求。"
    },
    foundry: {
      name: "晶圆代工",
      stage: "制造",
      role: "把芯片设计转化为可量产晶圆。",
      controlPoint: "工艺技术、良率学习、产能纪律和客户信任。",
      whyItMatters: "先进客户买的不只是节点，还有良率、路线图可信度、封装整合和保密能力。"
    },
    lithography: {
      name: "光刻",
      stage: "设备",
      role: "在晶圆上形成图案，支撑制程微缩。",
      controlPoint: "光学、光源、精密运动、软件和服务网络的系统集成。",
      whyItMatters: "光刻是先进制造中最清晰的战略控制点之一。"
    },
    wfe: {
      name: "晶圆制造设备",
      stage: "设备",
      role: "提供沉积、刻蚀、检测、量测、清洗和工艺控制工具。",
      controlPoint: "工艺 recipe、装机基础、服务强度和与晶圆厂共同开发。",
      whyItMatters: "制造复杂度越高，设备和服务的重要性越强。"
    },
    materials: {
      name: "材料",
      stage: "上游",
      role: "供应硅片、气体、化学品、光刻胶、抛光液、掩膜和基板。",
      controlPoint: "认证周期、纯度、可靠性和供应保障。",
      whyItMatters: "材料不显眼，但小的供应扰动也可能影响整个晶圆厂产出。"
    },
    "memory-hbm": {
      name: "存储与 HBM",
      stage: "存储",
      role: "提供 DRAM、NAND 和 AI 计算所需高带宽存储。",
      controlPoint: "带宽、堆叠、良率、产能时点和客户认证。",
      whyItMatters: "AI 加速器越来越依赖内存带宽，HBM 改变了存储行业的利润叙事。"
    },
    "advanced-packaging": {
      name: "先进封装",
      stage: "后端 / 系统集成",
      role: "把芯片、存储、基板和中介层连接成高性能系统。",
      controlPoint: "CoWoS 类产能、基板、热约束、良率和客户协同。",
      whyItMatters: "AI 系统中，封装已经变成和前端制程同样重要的性能与供应约束。"
    }
  }
};

const COMPANY_COPY = {
  ja: {
    ASML: {
      position: "先端ロジックと先端メモリ向けリソグラフィ装置の支配的サプライヤー。",
      controlPoint: "光学、光源、精密ステージ、ソフトウェア、サービスを統合する能力。",
      myRead: "需要の有無よりも、輸出規制・サービス網・能力配分が成長ミックスをどう変えるかが重要です。"
    },
    TSMC: {
      position: "先端ノードと先端パッケージングで強い地位を持つ純粋ファウンドリ。",
      controlPoint: "歩留まり学習、顧客信頼、ロードマップ実行、エコシステム調整。",
      myRead: "TSMCの堀は、プロセス、信頼、能力規律、パッケージング、顧客エコシステムが重なった複合的な堀です。"
    },
    NVIDIA: {
      position: "AIアクセラレータとアクセラレーテッドコンピューティングのプラットフォーム企業。",
      controlPoint: "GPUアーキテクチャ、CUDA、システム設計、顧客需要の牽引力。",
      myRead: "論点は単なるGPU供給者にとどまるか、システムプラットフォームであり続けるかです。"
    },
    Synopsys: {
      position: "EDAソフトウェアと設計IPの主要サプライヤー。",
      controlPoint: "設計ワークフロー、検証、サインオフ信頼、IPポートフォリオ。",
      myRead: "EDAは静かなレバレッジポイントです。支出額は小さくても、製品化の可否と時間軸を左右します。"
    },
    Cadence: {
      position: "設計、検証、システム解析にまたがる主要EDA企業。",
      controlPoint: "ワークフロー統合、検証環境、設計生産性。",
      myRead: "チップがシステム化するほど、検証とシステム設計の価値が上がります。"
    },
    Arm: {
      position: "モバイル、組込み、クラウド、エッジに広がるCPUアーキテクチャ/IP基盤。",
      controlPoint: "アーキテクチャエコシステム、ライセンスモデル、ソフトウェア互換性。",
      myRead: "Armはプラットフォーム力の物語です。ロイヤルティ拡大とパートナー経済性のバランスが焦点です。"
    },
    "Applied Materials": {
      position: "成膜・材料工学・サービスに広がる前工程装置の大手。",
      controlPoint: "プロセス知見、装置導入基盤、ファブとの共同開発、サービス収益。",
      myRead: "設備投資、製造複雑化、サービス経済性を同時に見るための良いレンズです。"
    },
    "Lam Research": {
      position: "エッチングと成膜に強い装置サプライヤー。",
      controlPoint: "高精度プロセス、レシピ蓄積、顧客工程への深い組み込み。",
      myRead: "単なる設備投資サイクルではなく、複雑構造でエッチング・成膜の価値が上がる点が重要です。"
    },
    KLA: {
      position: "検査・計測・プロセス制御のリーダー。",
      controlPoint: "欠陥検出、歩留まり学習、データを活用した工程制御。",
      myRead: "歩留まり失敗のコストが高いため、顧客は品質制御に対して支払います。"
    },
    "Tokyo Electron": {
      position: "コータ/デベロッパ、エッチング、成膜、洗浄に広がる日本の主要装置企業。",
      controlPoint: "装置ポートフォリオ、顧客共同開発、日本の装置産業基盤。",
      myRead: "半導体地政学は米中だけではありません。日本は装置と材料で重要なノードです。"
    },
    "SK hynix": {
      position: "HBMで高い存在感を持つメモリサプライヤー。",
      controlPoint: "HBMの歩留まり、帯域リーダーシップ、能力配分、AI顧客認定。",
      myRead: "技術リーダーシップがメモリサイクルの収益性をどう改善するかを見る良い事例です。"
    },
    Micron: {
      position: "DRAM、NAND、HBMを手がける米国のメモリ企業。",
      controlPoint: "メモリ工程、HBM立ち上げ、顧客認定、供給規律。",
      myRead: "HBMが構造的に利益率を改善するのか、より良い物語を伴うメモリサイクルなのかが焦点です。"
    },
    "Samsung Electronics": {
      position: "メモリ、ファウンドリ、デバイスを持つ統合型リーダー。",
      controlPoint: "規模、メモリ製造、ファウンドリ野心、社内エコシステム。",
      myRead: "メモリ、ファウンドリ、顧客信頼は自動的に強化し合うわけではなく、調整が課題です。"
    },
    "ASE Technology": {
      position: "大規模なOSAT企業で、先端パッケージングにも関与する。",
      controlPoint: "パッケージング規模、顧客範囲、後工程の実行力。",
      myRead: "OSATを低付加価値の後工程とだけ見ると、先端パッケージングの戦略性を見落とします。"
    },
    Amkor: {
      position: "グローバル拠点を持つ組立・テストのOSAT企業。",
      controlPoint: "パッケージング実行力、顧客信頼、地理的分散、車載対応。",
      myRead: "顧客が低コストだけでなく信頼できるグローバル能力を求める領域で重要です。"
    },
    SMIC: {
      position: "中国最大級のファウンドリで、成熟ノードと国内供給で戦略的に重要。",
      controlPoint: "国内製造能力、成熟ノード、国内顧客エコシステム。",
      myRead: "成熟ノードの進展と先端ノードの制約を分けて見ることが、実態を捉える鍵です。"
    }
  },
  zh: {}
};

const MAP_NODES = [
  node("synopsys", "Synopsys", "Synopsys", "upstream", 120, 135, "large", "United States", "EDA & IP", {
    ja: ["設計・検証フローに深く組み込まれるEDA大手。", "サインオフ信頼とIPポートフォリオ"],
    en: ["Major EDA and IP supplier embedded in chip design workflows.", "Sign-off trust and IP portfolio"],
    zh: ["深度嵌入芯片设计流程的 EDA/IP 龙头。", "sign-off 信任和 IP 组合"]
  }),
  node("cadence", "Cadence", "Cadence", "upstream", 230, 120, "large", "United States", "EDA & IP", {
    ja: ["設計、検証、システム解析に強いEDA企業。", "ワークフロー統合と検証環境"],
    en: ["EDA leader across design, verification, and system analysis.", "Workflow integration and verification environments"],
    zh: ["覆盖设计、验证、系统分析的 EDA 龙头。", "工作流整合和验证环境"]
  }),
  node("arm", "Arm", "Arm", "upstream", 315, 155, "large", "United Kingdom", "IP", {
    ja: ["CPUアーキテクチャとIPエコシステムを提供。", "ライセンスモデルとソフトウェア互換性"],
    en: ["CPU architecture and IP ecosystem provider.", "Licensing model and software compatibility"],
    zh: ["CPU 架构和 IP 生态提供方。", "授权模式和软件兼容性"]
  }),
  node("asml", "ASML", "ASML", "upstream", 165, 255, "mega", "Netherlands", "Lithography", {
    ja: ["先端リソグラフィの代表的コントロールポイント。", "EUV/DUV装置とサービス網"],
    en: ["A defining control point in leading-edge lithography.", "EUV/DUV systems and service network"],
    zh: ["先进光刻领域最清晰的控制点。", "EUV/DUV 设备和服务网络"]
  }),
  node("tokyo-electron", "TEL", "Tokyo Electron", "upstream", 302, 262, "large", "Japan", "Wafer Fab Equipment", {
    ja: ["日本を代表する半導体製造装置企業。", "装置ポートフォリオと顧客共同開発"],
    en: ["Japan-based major semiconductor equipment supplier.", "Equipment breadth and customer co-development"],
    zh: ["日本代表性半导体制造设备企业。", "设备组合和客户共同开发"]
  }, true),
  node("applied-materials", "Applied", "Applied Materials", "upstream", 100, 365, "large", "United States", "Wafer Fab Equipment", {
    ja: ["成膜・材料工学・サービスに強い装置大手。", "プロセス知見と装置導入基盤"],
    en: ["Large equipment supplier across deposition, materials engineering, and services.", "Process know-how and installed base"],
    zh: ["覆盖沉积、材料工程和服务的设备巨头。", "工艺知识和装机基础"]
  }),
  node("lam-research", "Lam", "Lam Research", "upstream", 205, 385, "large", "United States", "Wafer Fab Equipment", {
    ja: ["エッチング・成膜で強い装置企業。", "高精度プロセスとレシピ蓄積"],
    en: ["Equipment leader in etch and deposition.", "Process precision and recipe depth"],
    zh: ["刻蚀和沉积设备龙头。", "高精度工艺和 recipe 积累"]
  }),
  node("kla", "KLA", "KLA", "upstream", 320, 370, "large", "United States", "Process Control", {
    ja: ["検査・計測・プロセス制御の重要企業。", "欠陥検出と歩留まり学習"],
    en: ["Critical inspection, metrology, and process-control supplier.", "Defect detection and yield learning"],
    zh: ["检测、量测和工艺控制关键供应商。", "缺陷检测和良率学习"]
  }),
  node("shin-etsu", "Shin-Etsu", "Shin-Etsu", "upstream", 95, 512, "mid", "Japan", "Materials", {
    ja: ["シリコンウェハや材料で重要な日本企業。", "品質、純度、供給安定性"],
    en: ["Important Japan-based supplier in wafers and materials.", "Quality, purity, and supply assurance"],
    zh: ["硅片和材料领域重要日本企业。", "质量、纯度和供应保障"]
  }, true),
  node("sumco", "SUMCO", "SUMCO", "upstream", 188, 538, "mid", "Japan", "Wafers", {
    ja: ["半導体用シリコンウェハの主要企業。", "ウェハ品質と顧客認定"],
    en: ["Major supplier of silicon wafers for semiconductors.", "Wafer quality and customer qualification"],
    zh: ["半导体硅片主要供应商。", "硅片质量和客户认证"]
  }, true),
  node("jsr", "JSR", "JSR", "upstream", 274, 510, "mid", "Japan", "Materials", {
    ja: ["フォトレジストなど材料領域で重要。", "材料認定とプロセス適合"],
    en: ["Important in photoresist and other materials categories.", "Material qualification and process fit"],
    zh: ["光刻胶等材料领域重要企业。", "材料认证和工艺适配"]
  }, true),
  node("screen", "SCREEN", "SCREEN", "upstream", 350, 466, "mid", "Japan", "Equipment", {
    ja: ["洗浄などの半導体製造装置で存在感。", "洗浄工程と顧客工程への組み込み"],
    en: ["Japan-based supplier with presence in cleaning and process tools.", "Cleaning processes and fab integration"],
    zh: ["在清洗等半导体设备中有存在感的日本企业。", "清洗工艺和晶圆厂导入"]
  }, true),
  node("advantest", "Advantest", "Advantest", "upstream", 345, 420, "mid", "Japan", "Test Equipment", {
    ja: ["半導体テスト装置で重要な日本企業。", "テスト能力とAI/高性能デバイス対応"],
    en: ["Japan-based leader in semiconductor test equipment.", "Test capability for AI and high-performance devices"],
    zh: ["日本半导体测试设备重要企业。", "AI 和高性能器件测试能力"]
  }, true),
  node("disco", "DISCO", "DISCO", "upstream", 255, 455, "mid", "Japan", "Precision Tools", {
    ja: ["ダイシング・研削・研磨で高い存在感。", "精密加工とパッケージング工程"],
    en: ["Strong in dicing, grinding, and polishing tools.", "Precision processing and packaging steps"],
    zh: ["切割、研磨和抛光设备有较强存在感。", "精密加工和封装工艺"]
  }, true),
  node("nvidia", "NVIDIA", "NVIDIA", "core", 520, 135, "mega", "United States", "AI Accelerator Design", {
    ja: ["AIアクセラレータ需要を牽引するプラットフォーム企業。", "GPU、CUDA、システム設計"],
    en: ["Platform company driving AI accelerator demand.", "GPU architecture, CUDA, and systems design"],
    zh: ["拉动 AI 加速器需求的平台型公司。", "GPU 架构、CUDA 和系统设计"]
  }),
  node("amd", "AMD", "AMD", "core", 610, 172, "large", "United States", "Chip Design", {
    ja: ["CPU/GPUでNVIDIAやIntelと競争する設計企業。", "CPU/GPUポートフォリオ"],
    en: ["Chip designer competing across CPUs and GPUs.", "CPU/GPU portfolio"],
    zh: ["在 CPU/GPU 领域竞争的芯片设计公司。", "CPU/GPU 产品组合"]
  }),
  node("broadcom", "Broadcom", "Broadcom", "core", 722, 132, "large", "United States", "ASIC / Networking", {
    ja: ["ASIC、ネットワーク、インフラ半導体で重要。", "カスタムシリコンと顧客関係"],
    en: ["Important in ASICs, networking, and infrastructure silicon.", "Custom silicon and customer relationships"],
    zh: ["ASIC、网络和基础设施芯片重要公司。", "定制芯片和客户关系"]
  }),
  node("qualcomm", "Qualcomm", "Qualcomm", "core", 800, 188, "large", "United States", "Mobile / Edge", {
    ja: ["モバイルSoCと通信技術で強い設計企業。", "通信IPとモバイルエコシステム"],
    en: ["Strong in mobile SoCs and wireless technologies.", "Wireless IP and mobile ecosystem"],
    zh: ["移动 SoC 和通信技术强势企业。", "通信 IP 和移动生态"]
  }),
  node("tsmc", "TSMC", "TSMC", "core", 590, 300, "mega", "Taiwan", "Foundry", {
    ja: ["先端ファウンドリと先端パッケージングの中核。", "歩留まり、顧客信頼、能力規律"],
    en: ["Core foundry and advanced packaging node.", "Yield, customer trust, and capacity discipline"],
    zh: ["先进代工和先进封装核心节点。", "良率、客户信任和产能纪律"]
  }),
  node("samsung", "Samsung", "Samsung Electronics", "core", 720, 292, "mega", "South Korea", "Memory / Foundry", {
    ja: ["メモリ、ファウンドリ、デバイスを持つ統合企業。", "規模、メモリ、ファウンドリ実行力"],
    en: ["Integrated leader across memory, foundry, and devices.", "Scale, memory, and foundry execution"],
    zh: ["横跨存储、代工和终端设备的综合企业。", "规模、存储和代工执行力"]
  }),
  node("intel", "Intel", "Intel Foundry", "core", 485, 335, "large", "United States", "IDM / Foundry", {
    ja: ["IDMからファウンドリ拡大を狙う米国企業。", "プロセス復権と顧客信頼"],
    en: ["US IDM pursuing foundry expansion.", "Process recovery and customer trust"],
    zh: ["从 IDM 向晶圆代工扩张的美国企业。", "工艺恢复和客户信任"]
  }),
  node("smic", "SMIC", "SMIC", "core", 815, 352, "large", "China", "Foundry", {
    ja: ["中国の半導体自給における中心的ファウンドリ。", "成熟ノードと国内顧客基盤"],
    en: ["Central foundry in China's self-sufficiency path.", "Mature nodes and domestic customer base"],
    zh: ["中国半导体自给路径中的核心晶圆代工厂。", "成熟节点和国内客户基础"]
  }),
  node("sk-hynix", "SK hynix", "SK hynix", "core", 535, 472, "large", "South Korea", "Memory & HBM", {
    ja: ["HBMでAIサプライチェーン上の重要性が上昇。", "HBM歩留まりと顧客認定"],
    en: ["Rising importance through HBM in AI supply chains.", "HBM yield and customer qualification"],
    zh: ["凭借 HBM 在 AI 供应链中重要性上升。", "HBM 良率和客户认证"]
  }),
  node("micron", "Micron", "Micron", "core", 650, 500, "large", "United States", "Memory & HBM", {
    ja: ["米国のメモリ企業でHBMにも注力。", "HBM立ち上げと供給規律"],
    en: ["US memory supplier with HBM focus.", "HBM ramp and supply discipline"],
    zh: ["美国存储公司，重点布局 HBM。", "HBM 爬坡和供应纪律"]
  }),
  node("kioxia", "Kioxia", "Kioxia", "core", 760, 470, "mid", "Japan", "NAND Memory", {
    ja: ["NANDフラッシュで重要な日本企業。", "NAND技術とストレージ需要"],
    en: ["Important Japan-based NAND flash company.", "NAND technology and storage demand"],
    zh: ["日本重要 NAND 闪存企业。", "NAND 技术和存储需求"]
  }, true),
  node("rapidus", "Rapidus", "Rapidus", "core", 835, 255, "strategic", "Japan", "Advanced Logic", {
    ja: ["日本の先端ロジック復興を担う戦略的新興企業。", "先端プロセス開発と海外連携"],
    en: ["Strategic emerging company for Japan's advanced logic ambitions.", "Advanced process development and global partnerships"],
    zh: ["承担日本先进逻辑复兴目标的战略新兴企业。", "先进工艺开发和海外合作"]
  }, true),
  node("ase", "ASE", "ASE Technology", "core", 610, 580, "mid", "Taiwan", "Advanced Packaging", {
    ja: ["OSAT大手で先端パッケージングにも関与。", "後工程能力と顧客範囲"],
    en: ["Large OSAT with advanced packaging relevance.", "Back-end capability and customer coverage"],
    zh: ["大型 OSAT，和先进封装高度相关。", "后端能力和客户覆盖"]
  }),
  node("amkor", "Amkor", "Amkor", "core", 735, 575, "mid", "United States", "Packaging / Test", {
    ja: ["グローバル拠点を持つOSAT企業。", "地理的分散と顧客信頼"],
    en: ["OSAT supplier with global footprint.", "Geographic footprint and customer trust"],
    zh: ["拥有全球制造网络的 OSAT 企业。", "地域布局和客户信任"]
  }),
  node("renesas", "Renesas", "Renesas", "core", 465, 445, "mid", "Japan", "Automotive / MCU", {
    ja: ["車載・MCUで日本半導体を代表する企業。", "車載顧客関係と組込み制御"],
    en: ["Japan-based leader in automotive and MCU semiconductors.", "Automotive customer ties and embedded control"],
    zh: ["日本车规与 MCU 半导体代表企业。", "车企客户关系和嵌入式控制"]
  }, true),
  node("sony-semiconductor", "Sony Semi", "Sony Semiconductor", "core", 810, 530, "mid", "Japan", "Image Sensors", {
    ja: ["イメージセンサーで高い競争力を持つ日本企業。", "センサー技術とスマホ/車載需要"],
    en: ["Japan-based leader in image sensors.", "Sensor technology and smartphone/auto demand"],
    zh: ["日本图像传感器强势企业。", "传感器技术和手机/车载需求"]
  }, true),
  node("microsoft", "Microsoft", "Microsoft", "downstream", 970, 135, "mega", "United States", "AI & Cloud", {
    ja: ["AIクラウド投資を通じて半導体需要を牽引。", "クラウドAI投資とデータセンター需要"],
    en: ["Drives semiconductor demand through AI cloud investment.", "Cloud AI capex and data-center demand"],
    zh: ["通过 AI 云投资拉动半导体需求。", "云 AI 投资和数据中心需求"]
  }),
  node("amazon", "AWS", "Amazon / AWS", "downstream", 1080, 145, "mega", "United States", "AI & Cloud", {
    ja: ["クラウドと自社AIチップで需要側の重要企業。", "クラウド投資とカスタムシリコン"],
    en: ["Important demand anchor through cloud and custom AI chips.", "Cloud capex and custom silicon"],
    zh: ["通过云和自研 AI 芯片成为重要需求锚点。", "云资本开支和定制芯片"]
  }),
  node("google", "Google", "Alphabet / Google", "downstream", 1035, 235, "mega", "United States", "AI & Cloud", {
    ja: ["TPUとクラウドAIで独自需要を作る企業。", "AIインフラとカスタムアクセラレータ"],
    en: ["Creates semiconductor demand through TPUs and AI cloud.", "AI infrastructure and custom accelerators"],
    zh: ["通过 TPU 和 AI 云创造半导体需求。", "AI 基础设施和定制加速器"]
  }),
  node("apple", "Apple", "Apple", "downstream", 1125, 275, "mega", "United States", "Consumer Systems", {
    ja: ["スマートフォン・PC・自社SoCで大きな需要を形成。", "垂直統合とTSMCへの先端需要"],
    en: ["Large demand anchor through devices and custom SoCs.", "Vertical integration and leading-edge foundry demand"],
    zh: ["通过终端设备和自研 SoC 形成巨大需求。", "垂直整合和先进制程需求"]
  }),
  node("meta", "Meta", "Meta", "downstream", 925, 245, "large", "United States", "AI & Cloud", {
    ja: ["AIインフラ投資でアクセラレータ需要を押し上げる。", "AIデータセンター投資"],
    en: ["Pushes accelerator demand through AI infrastructure spend.", "AI data-center investment"],
    zh: ["通过 AI 基础设施投资推动加速器需求。", "AI 数据中心投资"]
  }),
  node("toyota", "Toyota", "Toyota", "downstream", 980, 425, "large", "Japan", "Automotive", {
    ja: ["車載半導体需要を左右する日本の主要需要家。", "車載電子化とサプライチェーン信頼性"],
    en: ["Major Japan-based demand anchor for automotive semiconductors.", "Vehicle electronics and supply-chain reliability"],
    zh: ["影响车规半导体需求的日本主要需求方。", "汽车电子化和供应链可靠性"]
  }, true),
  node("denso", "DENSO", "DENSO", "downstream", 1070, 455, "mid", "Japan", "Automotive Systems", {
    ja: ["車載システムを通じて半導体需要と仕様に影響。", "車載システムと顧客接点"],
    en: ["Influences semiconductor demand and specifications through automotive systems.", "Automotive systems and OEM relationships"],
    zh: ["通过车载系统影响半导体需求和规格。", "车载系统和车企客户关系"]
  }, true),
  node("tesla", "Tesla", "Tesla", "downstream", 1125, 395, "large", "United States", "EV / AI", {
    ja: ["EV、ADAS、AI計算で半導体需要を牽引。", "EV/AI統合と垂直設計"],
    en: ["Drives semiconductor demand across EVs, ADAS, and AI compute.", "EV/AI integration and vertical design"],
    zh: ["通过 EV、ADAS 和 AI 计算拉动半导体需求。", "EV/AI 整合和垂直设计"]
  }),
  node("sony", "Sony", "Sony Group", "downstream", 940, 540, "large", "Japan", "Consumer / Imaging", {
    ja: ["イメージング、ゲーム、デバイス需要を持つ日本企業。", "センサー・ゲーム・デバイス需要"],
    en: ["Japan-based demand anchor across imaging, gaming, and devices.", "Sensor, gaming, and device demand"],
    zh: ["覆盖影像、游戏和设备需求的日本企业。", "传感器、游戏和设备需求"]
  }, true),
  node("softbank", "SoftBank", "SoftBank", "downstream", 1080, 545, "large", "Japan", "AI / Telecom", {
    ja: ["AI、通信、Armを通じて半導体エコシステムに関与。", "AI投資、通信、Armとの関係"],
    en: ["Connected to semiconductor ecosystems through AI, telecom, and Arm.", "AI investment, telecom, and Arm exposure"],
    zh: ["通过 AI、通信和 Arm 与半导体生态关联。", "AI 投资、通信和 Arm 关联"]
  }, true)
];

const MAP_CONNECTIONS = [
  ["nvidia", "tsmc"], ["nvidia", "sk-hynix"], ["nvidia", "ase"],
  ["tsmc", "asml"], ["tsmc", "tokyo-electron"], ["tsmc", "applied-materials"], ["tsmc", "lam-research"], ["tsmc", "kla"],
  ["apple", "tsmc"], ["microsoft", "nvidia"], ["amazon", "nvidia"], ["google", "nvidia"], ["meta", "nvidia"],
  ["toyota", "renesas"], ["sony", "sony-semiconductor"], ["rapidus", "asml"]
];

const SVG_NS = "http://www.w3.org/2000/svg";

function node(id, label, name, layer, x, y, sizeTier, country, segment, copy, isJapan = false, controlPoint) {
  const normalizedCopy = Array.isArray(copy.ja)
    ? {
        ja: { description: copy.ja[0], controlPoint: copy.ja[1] },
        en: { description: copy.en[0], controlPoint: copy.en[1] },
        zh: { description: copy.zh[0], controlPoint: copy.zh[1] }
      }
    : {
        ja: { description: copy.ja, controlPoint },
        en: { description: copy.en, controlPoint },
        zh: { description: copy.zh, controlPoint }
      };

  return { id, label, name, layer, x, y, sizeTier, country, segment, copy: normalizedCopy, isJapan };
}

function readStoredLanguage() {
  try {
    return localStorage.getItem(STORAGE_KEY) || DEFAULT_LANG;
  } catch {
    return DEFAULT_LANG;
  }
}

function writeStoredLanguage(lang) {
  try {
    localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    // Local file previews may block storage in some browsers.
  }
}

function t(key) {
  return I18N[state.lang]?.[key] || I18N.en[key] || key;
}

function localized(value) {
  if (!value || typeof value !== "object") return value;
  return value[state.lang] || value.en || value.ja || "";
}

function clean(value) {
  return String(value ?? "").toLowerCase();
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function severityClass(severity) {
  return severity.toLowerCase().includes("high") ? "high" : "medium";
}

function slug(value) {
  return clean(value).replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

function tierRadius(sizeTier) {
  return { mega: 31, large: 24, mid: 18, strategic: 16 }[sizeTier] || 16;
}

function layerColor(layer) {
  return { upstream: "#0f766e", core: "#b66a2e", downstream: "#315f9f" }[layer] || "#5d6963";
}

function localSegmentName(segmentName) {
  return SEGMENT_NAMES[state.lang]?.[segmentName] || segmentName;
}

function localSegment(segment) {
  return SEGMENT_COPY[state.lang]?.[segment.id] || segment;
}

function localCompany(company) {
  return COMPANY_COPY[state.lang]?.[company.name] || {};
}

function makeList(items) {
  return items.map((item) => `<span>${escapeHtml(item)}</span>`).join("");
}

function createSvgElement(name, attrs = {}) {
  const element = document.createElementNS(SVG_NS, name);
  Object.entries(attrs).forEach(([key, value]) => element.setAttribute(key, value));
  return element;
}

function applyStaticI18n() {
  document.documentElement.lang = state.lang;
  document.title = t("title");

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = t(element.dataset.i18n);
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    element.setAttribute("placeholder", t(element.dataset.i18nPlaceholder));
  });

  document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
    element.setAttribute("aria-label", t(element.dataset.i18nAria));
  });

  document.querySelectorAll(".language-switch button").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.lang === state.lang));
  });
}

function renderIndustryMap() {
  const svg = document.querySelector("#industry-map");
  svg.innerHTML = "";

  const title = createSvgElement("title", { id: "map-title" });
  title.textContent = t("heroTitle");
  svg.appendChild(title);

  const desc = createSvgElement("desc", { id: "map-desc" });
  desc.textContent = t("heroSubtitle");
  svg.appendChild(desc);

  const defs = createSvgElement("defs");
  defs.innerHTML = `
    <filter id="bubbleShadow" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="8" stdDeviation="8" flood-color="#1f2a26" flood-opacity="0.16" />
    </filter>
  `;
  svg.appendChild(defs);

  const bands = [
    { id: "upstream", x: 36, y: 76, w: 360, h: 520, title: t("legendUpstream"), subtitle: state.lang === "ja" ? "装置・材料・EDA/IP" : state.lang === "zh" ? "设备、材料、EDA/IP" : "Tools, materials, EDA/IP" },
    { id: "core", x: 430, y: 76, w: 420, h: 520, title: t("legendCore"), subtitle: state.lang === "ja" ? "設計・製造・メモリ・パッケージング" : state.lang === "zh" ? "设计、制造、存储、封装" : "Design, manufacturing, memory, packaging" },
    { id: "downstream", x: 884, y: 76, w: 280, h: 520, title: t("legendDownstream"), subtitle: state.lang === "ja" ? "クラウド・自動車・端末" : state.lang === "zh" ? "云、汽车、终端" : "Cloud, auto, devices" }
  ];

  bands.forEach((band) => {
    svg.appendChild(createSvgElement("rect", {
      x: band.x,
      y: band.y,
      width: band.w,
      height: band.h,
      rx: 18,
      class: `map-band ${band.id}`
    }));

    const title = createSvgElement("text", { x: band.x + 18, y: band.y + 34, class: "map-band-title" });
    title.textContent = band.title;
    svg.appendChild(title);

    const subtitle = createSvgElement("text", { x: band.x + 18, y: band.y + 56, class: "map-band-subtitle" });
    subtitle.textContent = band.subtitle;
    svg.appendChild(subtitle);
  });

  svg.appendChild(createSvgElement("path", {
    d: "M396 334 C412 334 414 334 430 334",
    class: "flow-arrow"
  }));
  svg.appendChild(createSvgElement("path", {
    d: "M850 334 C868 334 866 334 884 334",
    class: "flow-arrow"
  }));

  const nodeById = new Map(MAP_NODES.map((mapNode) => [mapNode.id, mapNode]));
  MAP_CONNECTIONS.forEach(([from, to]) => {
    const source = nodeById.get(from);
    const target = nodeById.get(to);
    if (!source || !target) return;
    const path = createSvgElement("path", {
      d: `M ${source.x} ${source.y} C ${(source.x + target.x) / 2} ${source.y}, ${(source.x + target.x) / 2} ${target.y}, ${target.x} ${target.y}`,
      class: "dependency-line"
    });
    svg.appendChild(path);
  });

  MAP_NODES.forEach((mapNode) => {
    const group = createSvgElement("g", {
      class: `map-bubble ${mapNode.layer}${mapNode.isJapan ? " japan-hq" : ""}`,
      transform: `translate(${mapNode.x} ${mapNode.y})`,
      tabindex: "0",
      role: "button",
      "aria-label": `${mapNode.name}, ${localized(mapNode.copy).description}`
    });

    const radius = tierRadius(mapNode.sizeTier);
    const nativeTitle = createSvgElement("title");
    const nativeCopy = localized(mapNode.copy);
    nativeTitle.textContent = `${mapNode.name} - ${nativeCopy.description} / ${nativeCopy.controlPoint}`;
    group.appendChild(nativeTitle);

    const circle = createSvgElement("circle", {
      r: radius,
      fill: layerColor(mapNode.layer),
      class: "bubble-circle",
      filter: "url(#bubbleShadow)"
    });
    bindBubbleEvents(circle, mapNode);
    group.appendChild(circle);

    if (mapNode.isJapan) {
      const ring = createSvgElement("circle", {
        r: radius + 5,
        class: "japan-ring"
      });
      bindBubbleEvents(ring, mapNode);
      group.appendChild(ring);
    }

    const label = createSvgElement("text", {
      y: radius + 18,
      class: "bubble-label",
      "text-anchor": "middle"
    });
    label.textContent = mapNode.label;
    group.appendChild(label);

    bindBubbleEvents(group, mapNode);
    group.addEventListener("focus", (event) => showTooltip(event, mapNode));
    group.addEventListener("blur", hideTooltip);

    svg.appendChild(group);
  });

  document.querySelector("#map-node-count").textContent = MAP_NODES.length;
}

function bindBubbleEvents(element, mapNode) {
  element.addEventListener("mouseover", (event) => showTooltip(event, mapNode));
  element.addEventListener("mousemove", (event) => positionTooltip(event));
  element.addEventListener("mouseout", hideTooltip);
  element.addEventListener("pointerover", (event) => showTooltip(event, mapNode));
  element.addEventListener("pointermove", (event) => positionTooltip(event));
  element.addEventListener("pointerout", hideTooltip);
  element.addEventListener("pointerdown", () => scrollToCompany(mapNode.name));
  element.addEventListener("click", () => scrollToCompany(mapNode.name));
}

function showTooltip(event, mapNode) {
  const tooltip = document.querySelector("#map-tooltip");
  const copy = localized(mapNode.copy);
  tooltip.innerHTML = `
    <strong>${escapeHtml(mapNode.name)}</strong>
    <span class="tooltip-meta">${escapeHtml(localSegmentName(mapNode.segment))} · ${escapeHtml(mapNode.country)}</span>
    <p>${escapeHtml(copy.description)}</p>
    <dl>
      <dt>${escapeHtml(t("controlPoint"))}</dt>
      <dd>${escapeHtml(copy.controlPoint)}</dd>
    </dl>
  `;
  tooltip.hidden = false;
  positionTooltip(event);
}

function positionTooltip(event) {
  const tooltip = document.querySelector("#map-tooltip");
  const shell = document.querySelector(".bubble-map-shell");
  const bounds = shell.getBoundingClientRect();
  const eventX = Number.isFinite(event.clientX) ? event.clientX : bounds.left + bounds.width / 2;
  const eventY = Number.isFinite(event.clientY) ? event.clientY : bounds.top + 120;
  const left = Math.min(eventX - bounds.left + 16, bounds.width - 306);
  const top = Math.max(eventY - bounds.top + 16, 12);
  tooltip.style.left = `${Math.max(left, 12)}px`;
  tooltip.style.top = `${top}px`;
}

function hideTooltip() {
  document.querySelector("#map-tooltip").hidden = true;
}

function scrollToCompany(companyName) {
  const target = document.querySelector(`[data-company-id="${slug(companyName)}"]`);
  if (target) target.scrollIntoView({ behavior: "smooth", block: "center" });
}

function renderSegments(segments) {
  const grid = document.querySelector("#segment-grid");
  grid.innerHTML = segments.map((segment) => {
    const copy = localSegment(segment);
    return `
      <article class="segment-card">
        <div class="segment-top">
          <h3>${escapeHtml(copy.name || segment.name)}</h3>
          <span class="stage-pill">${escapeHtml(copy.stage || segment.stage)}</span>
        </div>
        <p class="body-copy">${escapeHtml(copy.role || segment.role)}</p>
        <p class="label">${escapeHtml(t("controlPoint"))}</p>
        <p class="body-copy">${escapeHtml(copy.controlPoint || segment.controlPoint)}</p>
        <p class="label">${escapeHtml(t("whyItMatters"))}</p>
        <p class="body-copy">${escapeHtml(copy.whyItMatters || segment.whyItMatters)}</p>
        <div class="mini-list">${makeList(segment.companies)}</div>
      </article>
    `;
  }).join("");
}

function renderBottlenecks(bottlenecks) {
  const list = document.querySelector("#bottleneck-list");
  list.innerHTML = bottlenecks.map((item) => `
    <article class="info-card">
      <header>
        <h3>${escapeHtml(item.name)}</h3>
        <span class="severity-pill ${severityClass(item.severity)}">${escapeHtml(item.severity)}</span>
      </header>
      <p class="body-copy">${escapeHtml(item.judgment)}</p>
      <div class="field-grid">
        <p><strong>${escapeHtml(t("scarcity"))}:</strong> ${escapeHtml(item.scarcityType)}</p>
        <p><strong>${escapeHtml(t("reliefTimeline"))}:</strong> ${escapeHtml(item.reliefTimeline)}</p>
        <p><strong>${escapeHtml(t("companiesExposed"))}:</strong> ${escapeHtml(item.companiesExposed.join(", "))}</p>
        <p><strong>${escapeHtml(t("signalsToWatch"))}:</strong> ${escapeHtml(item.signalsToWatch.join(", "))}</p>
      </div>
    </article>
  `).join("");
}

function segmentOptions(companies) {
  return [...new Set(companies.map((company) => company.segment))].sort();
}

function renderFilters(companies) {
  const select = document.querySelector("#segment-filter");
  const options = segmentOptions(companies)
    .map((segment) => `<option value="${escapeHtml(segment)}">${escapeHtml(localSegmentName(segment))}</option>`);
  select.innerHTML = `<option value="all">${escapeHtml(t("allSegments"))}</option>${options.join("")}`;
  select.value = state.segmentFilter;
}

function companyMatches(company) {
  const query = clean(state.query);
  const segmentMatch = state.segmentFilter === "all" || company.segment === state.segmentFilter;
  const copy = localCompany(company);
  const text = clean([
    company.name,
    company.country,
    company.segment,
    company.position,
    company.controlPoint,
    company.myRead,
    copy.position,
    copy.controlPoint,
    copy.myRead
  ].join(" "));

  return segmentMatch && (!query || text.includes(query));
}

function renderCompanies() {
  const grid = document.querySelector("#company-grid");
  const companies = state.data.companies.filter(companyMatches);

  grid.innerHTML = companies.map((company) => {
    const copy = localCompany(company);
    return `
      <article class="company-card" data-company-id="${escapeHtml(slug(company.name))}">
        <div>
          <h3>${escapeHtml(company.name)}</h3>
          <div class="company-meta">
            <span>${escapeHtml(company.country)}</span>
            <span>${escapeHtml(localSegmentName(company.segment))}</span>
          </div>
        </div>
        <p class="body-copy">${escapeHtml(copy.position || company.position)}</p>
        <div class="field-grid">
          <p><strong>${escapeHtml(t("controlPoint"))}:</strong> ${escapeHtml(copy.controlPoint || company.controlPoint)}</p>
          <p><strong>${escapeHtml(t("dependencies"))}:</strong> ${escapeHtml(company.dependencies)}</p>
          <p><strong>${escapeHtml(t("pricingPower"))}:</strong> ${escapeHtml(company.pricingPower)}</p>
          <p><strong>${escapeHtml(t("substitutionRisk"))}:</strong> ${escapeHtml(company.substitutionRisk)}</p>
          <p><strong>${escapeHtml(t("aiExposure"))}:</strong> ${escapeHtml(company.aiExposure)}</p>
          <p><strong>${escapeHtml(t("myRead"))}:</strong> ${escapeHtml(copy.myRead || company.myRead)}</p>
        </div>
        <div class="source-row">
          ${company.sources.map((source) => `<a href="${escapeHtml(source.url)}" target="_blank" rel="noreferrer">${escapeHtml(source.label)}</a>`).join("")}
        </div>
      </article>
    `;
  }).join("");
}

function renderJapanFocus(cards = []) {
  const grid = document.querySelector("#japan-focus-grid");
  if (!grid) return;

  grid.innerHTML = cards.map((card) => `
    <article class="japan-focus-card">
      <div class="japan-card-top">
        <div>
          <h3>${escapeHtml(card.name)}</h3>
          <span>${escapeHtml(card.segment)}</span>
        </div>
      </div>
      <div class="field-grid">
        <p><strong>${escapeHtml(t("roleInJapan"))}:</strong> ${escapeHtml(localized(card.role))}</p>
        <p><strong>${escapeHtml(t("controlPoint"))}:</strong> ${escapeHtml(localized(card.controlPoint))}</p>
        <p><strong>${escapeHtml(t("whyJapan"))}:</strong> ${escapeHtml(localized(card.whyJapan))}</p>
        <p><strong>${escapeHtml(t("careerLens"))}:</strong> ${escapeHtml(localized(card.careerLens))}</p>
        <p><strong>${escapeHtml(t("watch"))}:</strong> ${escapeHtml(localized(card.watch))}</p>
      </div>
      <div class="source-row" aria-label="${escapeHtml(t("officialSources"))}">
        ${card.sources.map((source) => `<a href="${escapeHtml(source.url)}" target="_blank" rel="noreferrer">${escapeHtml(source.label)}</a>`).join("")}
      </div>
    </article>
  `).join("");
}

function renderTheses(theses) {
  const list = document.querySelector("#thesis-list");
  list.innerHTML = theses.map((thesis) => `
    <article class="info-card">
      <header>
        <h3>${escapeHtml(thesis.title)}</h3>
        <span class="status-pill">${escapeHtml(thesis.confidence)}</span>
      </header>
      <div class="field-grid">
        <p><strong>${escapeHtml(t("why"))}:</strong> ${escapeHtml(thesis.why)}</p>
        <p><strong>${escapeHtml(t("evidence"))}:</strong> ${escapeHtml(thesis.supportingEvidence.join(" "))}</p>
        <p><strong>${escapeHtml(t("against"))}:</strong> ${escapeHtml(thesis.against.join(" "))}</p>
        <p><strong>${escapeHtml(t("changeMind"))}:</strong> ${escapeHtml(thesis.changeMyMind)}</p>
        <p><strong>${escapeHtml(t("affectedCompanies"))}:</strong> ${escapeHtml(thesis.companiesAffected.join(", "))}</p>
      </div>
    </article>
  `).join("");
}

function renderSignals(signals) {
  const body = document.querySelector("#signal-table");
  body.innerHTML = signals.map((signal) => `
    <tr>
      <td>${escapeHtml(signal.date)}</td>
      <td>${escapeHtml(signal.signal)}</td>
      <td>${escapeHtml(signal.type)}</td>
      <td>${escapeHtml(signal.myTake)}</td>
    </tr>
  `).join("");
}

function updateMetrics(data) {
  document.querySelector("#segment-count").textContent = data.segments.length;
  document.querySelector("#company-count").textContent = data.companies.length;
  document.querySelector("#thesis-count").textContent = data.theses.length;
  document.querySelector("#last-updated").textContent = `${t("lastUpdated")} ${data.meta.lastUpdated}`;
}

function renderAll() {
  applyStaticI18n();
  renderIndustryMap();
  updateMetrics(state.data);
  renderJapanFocus(state.data.japanFocus);
  renderSegments(state.data.segments);
  renderBottlenecks(state.data.bottlenecks);
  renderFilters(state.data.companies);
  renderCompanies();
  renderTheses(state.data.theses);
  renderSignals(state.data.signals);
}

function bindEvents() {
  document.querySelector("#segment-filter").addEventListener("change", (event) => {
    state.segmentFilter = event.target.value;
    renderCompanies();
  });

  document.querySelector("#company-search").addEventListener("input", (event) => {
    state.query = event.target.value;
    renderCompanies();
  });

  document.querySelectorAll(".language-switch button").forEach((button) => {
    button.addEventListener("click", () => {
      state.lang = button.dataset.lang;
      writeStoredLanguage(state.lang);
      renderAll();
    });
  });
}

async function init() {
  if (window.SEMISCOPE_DATA) {
    state.data = window.SEMISCOPE_DATA;
  } else {
    const response = await fetch("./data/semiscope-v0.json");
    state.data = await response.json();
  }
  renderAll();
  bindEvents();
}

init();
