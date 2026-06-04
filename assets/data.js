window.SEMISCOPE_DATA = {
  "meta": {
    "name": "SemiScope",
    "tagline": "A semiconductor strategy intelligence map.",
    "version": "0.1",
    "lastUpdated": "2026-06-04",
    "positioning": "Built as an MBA transition project: less encyclopedia, more operating system for understanding control points, bottlenecks, company positioning, and industry signals."
  },
  "segments": [
    {
      "id": "eda-ip",
      "name": "EDA & IP",
      "stage": "Upstream",
      "role": "Software and reusable intellectual property that make chip design possible.",
      "controlPoint": "Workflow lock-in, verification depth, IP ecosystem, and design sign-off trust.",
      "bottleneckType": "Technology and ecosystem",
      "companies": ["Synopsys", "Cadence", "Arm"],
      "whyItMatters": "EDA and IP are small in direct revenue compared with fabs, but they sit at a high-leverage point. A leading-edge chip cannot be designed, verified, or taped out without trusted tools and IP blocks.",
      "careerLens": "Good fit for strategy, product marketing, ecosystem partnerships, and corporate development roles."
    },
    {
      "id": "design",
      "name": "Chip Design",
      "stage": "Fabless / IDM",
      "role": "Defines chip architecture, performance targets, software ecosystem, and customer use case.",
      "controlPoint": "Architecture, software moat, customer relationships, and system-level integration.",
      "bottleneckType": "Talent, software, and customer demand",
      "companies": ["NVIDIA", "AMD", "Broadcom", "Qualcomm"],
      "whyItMatters": "Design companies capture value when they control the application layer and define demand for the rest of the supply chain.",
      "careerLens": "Good fit for product strategy, business operations, partnerships, and go-to-market roles."
    },
    {
      "id": "foundry",
      "name": "Foundry",
      "stage": "Manufacturing",
      "role": "Turns chip designs into wafers at scale.",
      "controlPoint": "Process technology, yield learning, capacity discipline, and customer trust.",
      "bottleneckType": "Capital, technology, and execution",
      "companies": ["TSMC", "Samsung Electronics", "Intel Foundry", "SMIC"],
      "whyItMatters": "Foundries are where design ambition meets physical manufacturing constraints. Leading-edge customers care about yield, roadmap credibility, packaging integration, and confidentiality.",
      "careerLens": "Good fit for strategy, operations, supply chain, customer program management, and finance roles."
    },
    {
      "id": "lithography",
      "name": "Lithography",
      "stage": "Equipment",
      "role": "Patterns features onto wafers and enables process-node scaling.",
      "controlPoint": "Optics, light source, systems integration, installed base, and service network.",
      "bottleneckType": "Technology and regulation",
      "companies": ["ASML", "Nikon", "Canon"],
      "whyItMatters": "Lithography is one of the clearest strategic control points in leading-edge semiconductor manufacturing.",
      "careerLens": "Good fit for strategy, product lifecycle, geopolitical risk analysis, and customer account roles."
    },
    {
      "id": "wfe",
      "name": "Wafer Fab Equipment",
      "stage": "Equipment",
      "role": "Provides deposition, etch, inspection, metrology, cleaning, and process control tools.",
      "controlPoint": "Process recipes, installed base, service intensity, and co-development with fabs.",
      "bottleneckType": "Technology and capacity",
      "companies": ["Applied Materials", "Lam Research", "KLA", "Tokyo Electron"],
      "whyItMatters": "Equipment suppliers benefit from node complexity, memory transitions, and fab capex cycles, but each subcategory has different exposure.",
      "careerLens": "Good fit for strategic marketing, field strategy, services growth, product planning, and sales operations."
    },
    {
      "id": "materials",
      "name": "Materials",
      "stage": "Upstream",
      "role": "Supplies wafers, gases, chemicals, photoresists, slurries, masks, and substrates.",
      "controlPoint": "Qualification cycles, purity, reliability, and supply assurance.",
      "bottleneckType": "Quality, capacity, and qualification",
      "companies": ["Shin-Etsu", "SUMCO", "JSR", "Entegris"],
      "whyItMatters": "Materials can look less glamorous than tools or chips, but small material disruptions can affect a large part of fab output.",
      "careerLens": "Good fit for supply chain, sourcing strategy, regional expansion, and business development."
    },
    {
      "id": "memory-hbm",
      "name": "Memory & HBM",
      "stage": "Memory",
      "role": "Provides DRAM, NAND, and high-bandwidth memory needed for compute systems.",
      "controlPoint": "Bandwidth, stacking, yield, capacity timing, and customer qualification.",
      "bottleneckType": "Capacity and technology",
      "companies": ["SK hynix", "Micron", "Samsung Electronics"],
      "whyItMatters": "AI accelerators increasingly depend on memory bandwidth. That shifts attention from generic memory cycles to HBM supply, yield, and packaging coordination.",
      "careerLens": "Good fit for market intelligence, pricing strategy, product planning, and customer strategy."
    },
    {
      "id": "advanced-packaging",
      "name": "Advanced Packaging",
      "stage": "Back-end / System Integration",
      "role": "Connects chips, memory, substrates, and interposers into high-performance systems.",
      "controlPoint": "CoWoS-like capacity, substrate supply, thermal constraints, yield, and customer coordination.",
      "bottleneckType": "Capacity and process integration",
      "companies": ["TSMC", "ASE Technology", "Amkor", "Samsung Electronics"],
      "whyItMatters": "For AI systems, packaging can become as strategic as front-end process technology because compute performance depends on chip-memory integration.",
      "careerLens": "Good fit for operations strategy, capacity planning, customer program management, and ecosystem partnerships."
    }
  ],
  "companies": [
    {
      "name": "ASML",
      "country": "Netherlands",
      "segment": "Lithography",
      "position": "Dominant lithography equipment supplier for leading-edge logic and advanced memory.",
      "controlPoint": "System integration across optics, light source, precision stages, software, and service.",
      "dependencies": "Depends on a specialized supplier ecosystem and fab customer capex cycles.",
      "pricingPower": "High, especially where technology is difficult to substitute.",
      "substitutionRisk": "Low in EUV; higher in older lithography categories.",
      "aiExposure": "Indirect but meaningful through leading-edge logic and advanced memory demand.",
      "chinaExposure": "Material revenue exposure and high regulatory sensitivity.",
      "whyItMatters": "ASML is a control point because node migration depends on lithography capability and tool availability.",
      "myRead": "The strategic question is less whether ASML has demand and more how export controls, service intensity, and capacity allocation reshape its growth mix.",
      "sources": [
        { "label": "Investor Relations", "url": "https://www.asml.com/en/investors" },
        { "label": "Annual reports", "url": "https://www.asml.com/en/investors/annual-report" }
      ]
    },
    {
      "name": "TSMC",
      "country": "Taiwan",
      "segment": "Foundry / Advanced Packaging",
      "position": "Leading pure-play foundry with strong advanced-node and packaging relevance.",
      "controlPoint": "Yield learning, customer trust, roadmap execution, and ecosystem coordination.",
      "dependencies": "Depends on equipment suppliers, materials, power, talent, and concentrated customer demand.",
      "pricingPower": "High at leading edge; more competitive at mature nodes.",
      "substitutionRisk": "Low for the most demanding customers, but not zero over long time horizons.",
      "aiExposure": "Very high through AI accelerator manufacturing and advanced packaging demand.",
      "chinaExposure": "Geopolitically sensitive because of location and customer concentration.",
      "whyItMatters": "TSMC is the manufacturing backbone for many fabless leaders and a key node in AI supply-chain capacity.",
      "myRead": "TSMC's moat is a compound moat: process, trust, capacity discipline, packaging, and ecosystem credibility reinforce one another.",
      "sources": [
        { "label": "Investor Relations", "url": "https://investor.tsmc.com/english" },
        { "label": "Annual reports", "url": "https://investor.tsmc.com/english/annual-reports" }
      ]
    },
    {
      "name": "NVIDIA",
      "country": "United States",
      "segment": "Chip Design",
      "position": "AI accelerator and accelerated computing platform leader.",
      "controlPoint": "GPU architecture, CUDA/software ecosystem, systems design, and customer pull.",
      "dependencies": "Depends on foundry capacity, HBM supply, advanced packaging, substrates, and data-center deployment cycles.",
      "pricingPower": "High when demand outstrips supply and ecosystem switching costs are high.",
      "substitutionRisk": "Medium over time from custom ASICs, competitors, and customer vertical integration.",
      "aiExposure": "Direct and very high.",
      "chinaExposure": "Regulatory and market exposure through export controls and product segmentation.",
      "whyItMatters": "NVIDIA demand transmits across the supply chain: foundry, HBM, packaging, substrates, networking, and data-center infrastructure.",
      "myRead": "The key question is whether NVIDIA remains the system platform, not just the accelerator supplier.",
      "sources": [
        { "label": "Investor Relations", "url": "https://investor.nvidia.com/" },
        { "label": "SEC filings", "url": "https://investor.nvidia.com/financial-info/sec-filings/default.aspx" }
      ]
    },
    {
      "name": "Synopsys",
      "country": "United States",
      "segment": "EDA & IP",
      "position": "Major EDA software and design IP supplier.",
      "controlPoint": "Design workflow depth, verification, sign-off trust, and IP portfolio.",
      "dependencies": "Depends on semiconductor R&D intensity and long design cycles.",
      "pricingPower": "High because EDA is mission-critical and deeply embedded.",
      "substitutionRisk": "Low to medium; switching costs are substantial.",
      "aiExposure": "Indirect through complexity of AI chips and design automation needs.",
      "chinaExposure": "Regulatory sensitivity because EDA tools can be strategic technology.",
      "whyItMatters": "Synopsys captures value from rising chip complexity before the chip is ever manufactured.",
      "myRead": "EDA is a quiet leverage point: small spend relative to chip revenue, but essential for feasibility and time to market.",
      "sources": [
        { "label": "Investor Relations", "url": "https://www.synopsys.com/company/investor-relations.html" }
      ]
    },
    {
      "name": "Cadence",
      "country": "United States",
      "segment": "EDA & IP",
      "position": "Major EDA software supplier with strength across design, verification, and system analysis.",
      "controlPoint": "Workflow integration, verification environments, and customer design productivity.",
      "dependencies": "Depends on design starts, complexity growth, and customer R&D budgets.",
      "pricingPower": "High due to embedded workflows and high switching costs.",
      "substitutionRisk": "Low to medium within major accounts.",
      "aiExposure": "Indirect through advanced chip complexity and demand for design productivity.",
      "chinaExposure": "Regulatory and customer exposure.",
      "whyItMatters": "Cadence sits at the intersection of chip complexity, software tooling, and system-level design.",
      "myRead": "Cadence's strategic value rises as chips become systems and design verification becomes a bottleneck.",
      "sources": [
        { "label": "Investor Relations", "url": "https://investors.cadence.com/" }
      ]
    },
    {
      "name": "Arm",
      "country": "United Kingdom",
      "segment": "EDA & IP",
      "position": "CPU architecture and IP platform used across mobile, embedded, cloud, and edge markets.",
      "controlPoint": "Architecture ecosystem, licensing model, software compatibility, and partner base.",
      "dependencies": "Depends on licensee adoption, end-market growth, and ecosystem trust.",
      "pricingPower": "Medium to high depending on market and architecture alternatives.",
      "substitutionRisk": "Medium from RISC-V and custom architectures in some domains.",
      "aiExposure": "Indirect through edge AI, data-center CPU strategies, and custom silicon.",
      "chinaExposure": "Complex ecosystem and licensing exposure.",
      "whyItMatters": "Arm's leverage comes from being designed into ecosystems rather than from manufacturing chips itself.",
      "myRead": "Arm is a platform power story: the strategic question is where royalty expansion can grow without weakening partner economics.",
      "sources": [
        { "label": "Investor Relations", "url": "https://investors.arm.com/" }
      ]
    },
    {
      "name": "Applied Materials",
      "country": "United States",
      "segment": "Wafer Fab Equipment",
      "position": "Broad process equipment leader across deposition, materials engineering, and services.",
      "controlPoint": "Process know-how, installed base, co-development with fabs, and service attachment.",
      "dependencies": "Depends on fab capex cycles and node complexity.",
      "pricingPower": "Medium to high by tool category.",
      "substitutionRisk": "Medium; varies across deposition and process areas.",
      "aiExposure": "Indirect through foundry, logic, and memory capex.",
      "chinaExposure": "Revenue exposure and regulatory sensitivity.",
      "whyItMatters": "Applied Materials benefits when manufacturing complexity increases, because more process steps require more tools and services.",
      "myRead": "The company is a good lens for understanding how capex, complexity, and installed-base service economics interact.",
      "sources": [
        { "label": "Investor Relations", "url": "https://ir.appliedmaterials.com/" }
      ]
    },
    {
      "name": "Lam Research",
      "country": "United States",
      "segment": "Wafer Fab Equipment",
      "position": "Etch and deposition equipment leader with strong memory and advanced manufacturing exposure.",
      "controlPoint": "Process precision, recipe depth, and customer integration.",
      "dependencies": "Depends on memory cycles, logic/foundry capex, and export rules.",
      "pricingPower": "Medium to high in critical process steps.",
      "substitutionRisk": "Medium by category.",
      "aiExposure": "Indirect through memory, HBM, and leading-edge process complexity.",
      "chinaExposure": "High regulatory sensitivity and market exposure.",
      "whyItMatters": "Lam is useful for tracking the intersection of memory recovery, process complexity, and China restrictions.",
      "myRead": "Lam's story is not only capex volume; it is also the rising value of precise etch and deposition in complex structures.",
      "sources": [
        { "label": "Investor Relations", "url": "https://investor.lamresearch.com/" }
      ]
    },
    {
      "name": "KLA",
      "country": "United States",
      "segment": "Wafer Fab Equipment",
      "position": "Process control, inspection, and metrology leader.",
      "controlPoint": "Defect detection, yield learning, and data-rich process control.",
      "dependencies": "Depends on fab process complexity and yield economics.",
      "pricingPower": "High in critical inspection and metrology niches.",
      "substitutionRisk": "Low to medium in leading categories.",
      "aiExposure": "Indirect through advanced-node and packaging yield requirements.",
      "chinaExposure": "Regulatory sensitivity and market exposure.",
      "whyItMatters": "As manufacturing gets harder, yield learning becomes more valuable, making process control strategically important.",
      "myRead": "KLA is a quality-control leverage point: customers pay because yield failures are extremely expensive.",
      "sources": [
        { "label": "Investor Relations", "url": "https://ir.kla.com/" }
      ]
    },
    {
      "name": "Tokyo Electron",
      "country": "Japan",
      "segment": "Wafer Fab Equipment",
      "position": "Major supplier across coater/developer, etch, deposition, and cleaning tools.",
      "controlPoint": "Process equipment breadth, customer co-development, and Japan's semiconductor equipment base.",
      "dependencies": "Depends on global fab capex, memory cycles, and export policy.",
      "pricingPower": "Medium to high by category.",
      "substitutionRisk": "Medium by tool area.",
      "aiExposure": "Indirect through logic and memory capex.",
      "chinaExposure": "Market exposure and export-control sensitivity.",
      "whyItMatters": "TEL is central to understanding Japan's role in global equipment supply.",
      "myRead": "TEL shows that semiconductor geopolitics is not only US-China; Japan remains a critical equipment and materials node.",
      "sources": [
        { "label": "Investor Relations", "url": "https://www.tel.com/ir/" }
      ]
    },
    {
      "name": "SK hynix",
      "country": "South Korea",
      "segment": "Memory & HBM",
      "position": "Memory supplier with strong HBM relevance.",
      "controlPoint": "HBM yield, bandwidth leadership, capacity allocation, and AI customer qualification.",
      "dependencies": "Depends on memory cycles, capex timing, foundry/packaging coordination, and AI accelerator demand.",
      "pricingPower": "Cyclical, but stronger in constrained HBM categories.",
      "substitutionRisk": "Medium; qualification and performance create friction.",
      "aiExposure": "High through HBM.",
      "chinaExposure": "Manufacturing and market exposure.",
      "whyItMatters": "HBM turns memory from a commodity-cycle story into a strategic AI supply-chain story.",
      "myRead": "SK hynix is a clean way to study how technical leadership can improve memory-cycle economics.",
      "sources": [
        { "label": "Investor Relations", "url": "https://www.skhynix.com/ir/UI-FR-IR01/" }
      ]
    },
    {
      "name": "Micron",
      "country": "United States",
      "segment": "Memory & HBM",
      "position": "DRAM, NAND, and HBM supplier with US strategic relevance.",
      "controlPoint": "Memory process execution, HBM ramp, customer qualification, and supply discipline.",
      "dependencies": "Depends on memory pricing cycles, capex discipline, and AI demand.",
      "pricingPower": "Cyclical; improves when supply is tight and product mix shifts to HBM.",
      "substitutionRisk": "Medium.",
      "aiExposure": "High through HBM and data-center memory.",
      "chinaExposure": "Regulatory and market exposure.",
      "whyItMatters": "Micron links AI infrastructure demand with memory pricing, capex, and US semiconductor policy.",
      "myRead": "The important question is whether HBM can structurally improve profitability or remains another memory cycle with a better narrative.",
      "sources": [
        { "label": "Investor Relations", "url": "https://investors.micron.com/" }
      ]
    },
    {
      "name": "Samsung Electronics",
      "country": "South Korea",
      "segment": "Memory / Foundry",
      "position": "Integrated leader across memory, logic foundry, and devices.",
      "controlPoint": "Scale, memory manufacturing, foundry ambition, and internal ecosystem.",
      "dependencies": "Depends on memory cycles, foundry execution, customer trust, and device-market dynamics.",
      "pricingPower": "Varies widely by business line.",
      "substitutionRisk": "Medium; stronger in memory scale, higher in foundry competition.",
      "aiExposure": "High through HBM, memory, and foundry opportunities.",
      "chinaExposure": "Manufacturing, demand, and geopolitical exposure.",
      "whyItMatters": "Samsung is both a memory incumbent and a foundry challenger, making it a useful comparison against TSMC and SK hynix.",
      "myRead": "Samsung's strategic challenge is coordination: memory leadership, foundry credibility, and customer trust do not automatically reinforce each other.",
      "sources": [
        { "label": "Investor Relations", "url": "https://www.samsung.com/global/ir/" }
      ]
    },
    {
      "name": "ASE Technology",
      "country": "Taiwan",
      "segment": "Advanced Packaging",
      "position": "Large outsourced semiconductor assembly and test provider.",
      "controlPoint": "Packaging scale, customer coverage, process know-how, and back-end execution.",
      "dependencies": "Depends on OSAT demand, advanced packaging transitions, and customer outsourcing strategy.",
      "pricingPower": "Medium; stronger in constrained advanced-packaging categories.",
      "substitutionRisk": "Medium.",
      "aiExposure": "Indirect to high depending on advanced packaging mix.",
      "chinaExposure": "Regional and customer exposure.",
      "whyItMatters": "ASE helps reveal how back-end processes are becoming more strategic as chiplets and AI systems grow.",
      "myRead": "OSAT should not be treated as a low-value back-end bucket; advanced packaging changes the strategic importance of this layer.",
      "sources": [
        { "label": "Investor Relations", "url": "https://ir.aseglobal.com/" }
      ]
    },
    {
      "name": "Amkor",
      "country": "United States",
      "segment": "Advanced Packaging",
      "position": "Outsourced assembly and test supplier with global manufacturing footprint.",
      "controlPoint": "Packaging execution, customer trust, geographic footprint, and automotive/advanced package capabilities.",
      "dependencies": "Depends on customer outsourcing, packaging technology migration, and end-market demand.",
      "pricingPower": "Medium.",
      "substitutionRisk": "Medium.",
      "aiExposure": "Indirect through advanced packaging and high-performance devices.",
      "chinaExposure": "Global footprint and customer exposure.",
      "whyItMatters": "Amkor offers a way to study packaging localization, OSAT competition, and supply-chain resilience.",
      "myRead": "The company is strategically interesting where customers value trusted global capacity, not only lowest-cost assembly.",
      "sources": [
        { "label": "Investor Relations", "url": "https://ir.amkor.com/" }
      ]
    },
    {
      "name": "SMIC",
      "country": "China",
      "segment": "Foundry",
      "position": "China's leading foundry with mature-node strength and strategic domestic importance.",
      "controlPoint": "Domestic manufacturing capacity, mature-node capability, and China customer ecosystem.",
      "dependencies": "Depends on equipment access, domestic demand, process development, and policy environment.",
      "pricingPower": "Medium; stronger where domestic alternatives are limited.",
      "substitutionRisk": "Medium by node and customer category.",
      "aiExposure": "Indirect; constrained at leading edge but relevant to domestic ecosystem needs.",
      "chinaExposure": "Core domestic strategic exposure.",
      "whyItMatters": "SMIC is central to understanding China's semiconductor self-sufficiency path and the limits imposed by equipment constraints.",
      "myRead": "The key analytical distinction is mature-node progress versus leading-edge constraints; treating both as one story loses the real signal.",
      "sources": [
        { "label": "Investor Relations", "url": "https://www.smics.com/en/site/company_financialSummary" }
      ]
    }
  ],
  "bottlenecks": [
    {
      "name": "Advanced packaging capacity",
      "severity": "High",
      "scarcityType": "Capacity and process integration",
      "reliefTimeline": "1-3 years",
      "companiesExposed": ["NVIDIA", "TSMC", "ASE Technology", "Amkor", "SK hynix"],
      "beneficiaries": ["TSMC", "ASE Technology", "Amkor", "packaging equipment and substrate suppliers"],
      "signalsToWatch": ["CoWoS capacity expansion", "HBM qualification", "substrate lead times", "AI accelerator delivery commentary"],
      "judgment": "Packaging is no longer just a back-end cost center; it is a performance and supply constraint for AI systems."
    },
    {
      "name": "HBM supply and yield",
      "severity": "High",
      "scarcityType": "Technology and capacity",
      "reliefTimeline": "1-2 years",
      "companiesExposed": ["NVIDIA", "AMD", "SK hynix", "Micron", "Samsung Electronics"],
      "beneficiaries": ["SK hynix", "Micron", "Samsung Electronics"],
      "signalsToWatch": ["HBM generation transitions", "customer qualification", "memory capex plans", "AI accelerator bill of materials"],
      "judgment": "HBM changes the memory story by linking profitability to bandwidth leadership and AI customer qualification."
    },
    {
      "name": "Leading-edge lithography access",
      "severity": "High",
      "scarcityType": "Technology and regulation",
      "reliefTimeline": "5+ years",
      "companiesExposed": ["TSMC", "Samsung Electronics", "Intel Foundry", "SMIC"],
      "beneficiaries": ["ASML", "leading-edge fabs with secure access"],
      "signalsToWatch": ["export-control updates", "EUV/DUV shipment commentary", "node roadmap delays", "tool service restrictions"],
      "judgment": "Lithography remains a hard-to-replicate control point because it combines engineering depth, supplier ecosystem, and policy constraints."
    },
    {
      "name": "EDA/IP ecosystem dependence",
      "severity": "Medium",
      "scarcityType": "Ecosystem and trust",
      "reliefTimeline": "3-5+ years",
      "companiesExposed": ["fabless design companies", "domestic design ecosystems", "foundries"],
      "beneficiaries": ["Synopsys", "Cadence", "Arm"],
      "signalsToWatch": ["RISC-V adoption", "EDA export controls", "AI-assisted design tools", "custom silicon activity"],
      "judgment": "EDA and IP are durable chokepoints because design teams optimize for reliability, sign-off confidence, and ecosystem compatibility."
    },
    {
      "name": "Customer trust in foundry services",
      "severity": "Medium",
      "scarcityType": "Execution and credibility",
      "reliefTimeline": "3-5 years",
      "companiesExposed": ["TSMC", "Samsung Electronics", "Intel Foundry", "SMIC"],
      "beneficiaries": ["foundries with proven yield, confidentiality, and roadmap delivery"],
      "signalsToWatch": ["major customer tape-outs", "yield commentary", "packaging integration", "long-term supply agreements"],
      "judgment": "Foundry competition is not only about process nodes. Customers also buy trust, confidentiality, ecosystem support, and execution history."
    }
  ],
  "theses": [
    {
      "title": "Advanced packaging will remain a major AI supply-chain bottleneck through 2026.",
      "status": "Active",
      "confidence": "Medium-high",
      "why": "AI accelerator performance depends on memory bandwidth and chip-memory integration, while advanced packaging capacity expands more slowly than demand spikes.",
      "supportingEvidence": ["AI systems require tight integration between accelerators and HBM.", "Packaging capacity expansion requires equipment, process learning, and customer coordination."],
      "against": ["Capacity additions may arrive faster than expected.", "Architecture changes could reduce pressure on current packaging formats."],
      "changeMyMind": "Clear evidence of sustained capacity surplus, falling lead times, and easier customer qualification across major AI accelerator programs.",
      "companiesAffected": ["NVIDIA", "TSMC", "ASE Technology", "Amkor", "SK hynix", "Micron"],
      "lastUpdated": "2026-06-04"
    },
    {
      "title": "HBM can improve memory profit pools, but only for suppliers that combine bandwidth leadership with qualified capacity.",
      "status": "Active",
      "confidence": "Medium",
      "why": "HBM is more differentiated than commodity DRAM and is directly tied to AI accelerator roadmaps.",
      "supportingEvidence": ["AI accelerators are bandwidth-constrained.", "Qualification and yield make HBM harder to swap than generic memory."],
      "against": ["Memory markets have a history of supply-driven cyclicality.", "Aggressive capacity additions could weaken pricing."],
      "changeMyMind": "HBM pricing collapses despite strong AI demand, or customer qualification becomes less restrictive.",
      "companiesAffected": ["SK hynix", "Micron", "Samsung Electronics", "NVIDIA", "AMD"],
      "lastUpdated": "2026-06-04"
    },
    {
      "title": "Foundry competition is partly about customer trust, not only process technology.",
      "status": "Active",
      "confidence": "High",
      "why": "Large customers need yield, confidentiality, roadmap credibility, packaging integration, and long-term operational reliability.",
      "supportingEvidence": ["Leading customers make multi-year platform decisions.", "A failed ramp can damage product launches and margins."],
      "against": ["Large price discounts or geopolitical incentives can shift some customer behavior."],
      "changeMyMind": "A challenger wins multiple flagship leading-edge programs from demanding external customers and executes at comparable yield and schedule.",
      "companiesAffected": ["TSMC", "Samsung Electronics", "Intel Foundry", "SMIC"],
      "lastUpdated": "2026-06-04"
    },
    {
      "title": "China localization will advance faster in mature-node tools and materials than in leading-edge lithography.",
      "status": "Active",
      "confidence": "Medium-high",
      "why": "Mature-node ecosystems have broader domestic demand and lower technical barriers than EUV-class lithography.",
      "supportingEvidence": ["Mature-node chips serve automotive, industrial, power, and local consumer applications.", "Leading-edge lithography requires a deeply specialized supplier ecosystem."],
      "against": ["Policy support and engineering focus could accelerate unexpected breakthroughs in selected categories."],
      "changeMyMind": "Domestic leading-edge lithography or equivalent process capability becomes commercially validated at meaningful scale.",
      "companiesAffected": ["SMIC", "ASML", "Applied Materials", "Lam Research", "Tokyo Electron", "domestic Chinese toolmakers"],
      "lastUpdated": "2026-06-04"
    },
    {
      "title": "EDA/IP ecosystem lock-in creates durable bargaining power.",
      "status": "Active",
      "confidence": "High",
      "why": "Design teams prioritize sign-off confidence, toolchain compatibility, and proven IP over small procurement savings.",
      "supportingEvidence": ["EDA tools are embedded in long design workflows.", "Tape-out failure is far more costly than tool licensing."],
      "against": ["Open-source tools, AI-assisted design, or regulatory shifts could reduce dependence in selected categories."],
      "changeMyMind": "A meaningful number of advanced commercial designs tape out using alternative toolchains without quality or schedule penalties.",
      "companiesAffected": ["Synopsys", "Cadence", "Arm", "fabless design companies"],
      "lastUpdated": "2026-06-04"
    }
  ],
  "japanFocus": [
    {
      "name": "Rapidus",
      "segment": "Advanced Logic Foundry",
      "role": {
        "ja": "日本の先端ロジック半導体復興を象徴する国家戦略的ファウンドリ。",
        "en": "A strategic foundry representing Japan's ambition to regain advanced logic manufacturing capability.",
        "zh": "代表日本重建先进逻辑制造能力的国家战略型晶圆代工企业。"
      },
      "controlPoint": {
        "ja": "2nm世代のプロセス開発、EUV導入、海外技術連携、量産立ち上げ力。",
        "en": "2nm-class process development, EUV installation, global technology partnerships, and ramp execution.",
        "zh": "2nm 级工艺开发、EUV 导入、海外技术合作和量产爬坡能力。"
      },
      "whyJapan": {
        "ja": "Rapidusを見ると、日本の半導体政策が単なる補助金ではなく、先端製造・設計・パッケージングを再接続しようとしていることが分かる。",
        "en": "Rapidus shows that Japan's semiconductor policy is not only subsidy-driven; it is an attempt to reconnect advanced manufacturing, design, and packaging.",
        "zh": "Rapidus 体现了日本半导体政策并不只是补贴，而是在尝试重新连接先进制造、设计和封装。"
      },
      "careerLens": {
        "ja": "戦略、事業開発、政府連携、サプライチェーン、顧客開拓の文脈で理解したい企業。",
        "en": "Useful for understanding strategy, business development, public-private coordination, supply chain, and customer development.",
        "zh": "适合从战略、业务开发、政企协作、供应链和客户开发角度理解。"
      },
      "watch": {
        "ja": "試作から量産への移行、顧客獲得、EUV/装置立ち上げ、IBM・imec等との連携。",
        "en": "Watch transition from pilots to volume production, customer wins, EUV/tool ramp, and partnerships such as IBM and imec.",
        "zh": "观察从试产到量产、客户获取、EUV/设备爬坡以及 IBM、imec 等合作。"
      },
      "sources": [
        { "label": "Rapidus company profile", "url": "https://www.rapidus.inc/en/about/" },
        { "label": "Rapidus official site", "url": "https://www.rapidus.inc/" }
      ]
    },
    {
      "name": "Tokyo Electron",
      "segment": "Wafer Fab Equipment",
      "role": {
        "ja": "日本を代表する半導体製造装置企業で、世界の前工程投資と密接に連動する。",
        "en": "A leading Japanese wafer fab equipment company closely tied to global front-end semiconductor investment.",
        "zh": "日本代表性半导体制造设备企业，与全球前道设备投资高度相关。"
      },
      "controlPoint": {
        "ja": "コータ/デベロッパ、エッチング、成膜、洗浄などの装置ポートフォリオと顧客共同開発。",
        "en": "Equipment portfolio across coater/developer, etch, deposition, cleaning, and customer co-development.",
        "zh": "覆盖涂胶显影、刻蚀、沉积、清洗等设备组合和客户共同开发。"
      },
      "whyJapan": {
        "ja": "日本が装置・材料でまだ強い産業ノードを持つことを示す中核企業。",
        "en": "A core example of Japan's remaining strength in equipment and materials nodes of the semiconductor chain.",
        "zh": "体现日本在设备和材料环节仍拥有强产业节点的核心公司。"
      },
      "careerLens": {
        "ja": "顧客戦略、サービス事業、装置サイクル、輸出規制、技術営業を学ぶ入口になる。",
        "en": "A strong entry point for customer strategy, services, equipment cycles, export controls, and technical sales.",
        "zh": "适合理解客户战略、服务业务、设备周期、出口管制和技术销售。"
      },
      "watch": {
        "ja": "ファウンドリ/メモリ設備投資、先端ノード移行、中国向け規制、サービス収益。",
        "en": "Watch foundry/memory capex, node transitions, China-related controls, and service revenue.",
        "zh": "观察晶圆厂/存储资本开支、先进节点迁移、中国相关管制和服务收入。"
      },
      "sources": [
        { "label": "Tokyo Electron annual reports", "url": "https://www.tel.com/ir/library/ar/" }
      ]
    },
    {
      "name": "Renesas",
      "segment": "Automotive / Embedded Semiconductors",
      "role": {
        "ja": "車載・産業向けの組込み半導体ソリューションで日本の実需側と近い企業。",
        "en": "An embedded semiconductor solutions company with strong exposure to automotive and industrial demand.",
        "zh": "面向车载和工业的嵌入式半导体方案公司，贴近日本实体需求端。"
      },
      "controlPoint": {
        "ja": "車載MCU、アナログ/パワー、組込みソフトウェア、顧客認定。",
        "en": "Automotive MCUs, analog/power products, embedded software, and customer qualification.",
        "zh": "车规 MCU、模拟/功率产品、嵌入式软件和客户认证。"
      },
      "whyJapan": {
        "ja": "日本の自動車産業と半導体産業をつなぐ重要企業であり、先端ロジックとは異なる日本の強みを示す。",
        "en": "A bridge between Japan's automotive industry and semiconductor capability, showing a different strength from leading-edge logic.",
        "zh": "连接日本汽车产业与半导体能力，展示不同于先进逻辑的日本优势。"
      },
      "careerLens": {
        "ja": "車載、産業、M&A、製品戦略、グローバル顧客対応の文脈で有用。",
        "en": "Useful for automotive, industrial, M&A, product strategy, and global customer roles.",
        "zh": "适合从车载、工业、并购、产品战略和全球客户角度理解。"
      },
      "watch": {
        "ja": "車載MCU需要、ソフトウェア定義車両、パワー半導体、産業向け需要。",
        "en": "Watch automotive MCU demand, software-defined vehicles, power semiconductors, and industrial demand.",
        "zh": "观察车规 MCU、软件定义汽车、功率半导体和工业需求。"
      },
      "sources": [
        { "label": "Renesas corporate outline", "url": "https://www.renesas.com/about/profile" },
        { "label": "Renesas investor relations", "url": "https://www.renesas.com/about/investor-relations" }
      ]
    },
    {
      "name": "Kioxia",
      "segment": "NAND Flash / Storage",
      "role": {
        "ja": "NANDフラッシュとSSDを中心とする日本のメモリ企業。",
        "en": "A Japan-based memory company focused on NAND flash and SSDs.",
        "zh": "以 NAND 闪存和 SSD 为核心的日本存储企业。"
      },
      "controlPoint": {
        "ja": "NAND技術、3D積層、量産能力、ストレージ顧客基盤。",
        "en": "NAND technology, 3D stacking, manufacturing scale, and storage customer base.",
        "zh": "NAND 技术、3D 堆叠、量产能力和存储客户基础。"
      },
      "whyJapan": {
        "ja": "日本がメモリ発明・量産技術の蓄積を持つことを示す企業で、AI時代のストレージ需要にも関係する。",
        "en": "A company that reflects Japan's history in memory invention and manufacturing, with relevance to AI-era storage demand.",
        "zh": "体现日本在存储发明和制造积累上的历史，也与 AI 时代存储需求相关。"
      },
      "careerLens": {
        "ja": "メモリサイクル、設備投資、価格、AIストレージ需要、日米連携を学ぶ対象。",
        "en": "Useful for learning memory cycles, capex, pricing, AI storage demand, and Japan-US collaboration.",
        "zh": "适合理解存储周期、资本开支、价格、AI 存储需求和日美合作。"
      },
      "watch": {
        "ja": "NAND市況、AI向けSSD需要、設備投資、SanDisk等との連携。",
        "en": "Watch NAND market conditions, AI SSD demand, capex, and partnerships such as SanDisk.",
        "zh": "观察 NAND 行情、AI SSD 需求、资本开支和 SanDisk 等合作。"
      },
      "sources": [
        { "label": "Kioxia about", "url": "https://www.kioxia.com/en-jp/about.html" },
        { "label": "Kioxia global network", "url": "https://www.kioxia-holdings.com/en-jp/about/global-network.html" }
      ]
    },
    {
      "name": "Sony Semiconductor Solutions",
      "segment": "Image Sensors",
      "role": {
        "ja": "CMOSイメージセンサーを中心に、スマホ・車載・産業用センシング需要とつながる企業。",
        "en": "A sensor-focused company connected to smartphone, automotive, and industrial sensing demand.",
        "zh": "以 CMOS 图像传感器为核心，连接手机、车载和工业感知需求。"
      },
      "controlPoint": {
        "ja": "イメージセンサー設計、積層技術、顧客要求への対応、量産品質。",
        "en": "Image sensor design, stacked sensor technology, customer requirements, and manufacturing quality.",
        "zh": "图像传感器设计、堆叠技术、客户需求响应和量产品质。"
      },
      "whyJapan": {
        "ja": "日本がロジック以外でも高付加価値半導体を持つことを示す代表例。",
        "en": "A representative example of Japan's high-value semiconductor strength outside leading-edge logic.",
        "zh": "是日本在先进逻辑之外仍拥有高附加值半导体能力的代表。"
      },
      "careerLens": {
        "ja": "センサー、スマホサプライチェーン、車載/ロボティクス、TSMC連携を理解する入口。",
        "en": "An entry point for sensors, smartphone supply chains, automotive/robotics, and TSMC collaboration.",
        "zh": "适合理解传感器、手机供应链、车载/机器人和与 TSMC 的合作。"
      },
      "watch": {
        "ja": "次世代イメージセンサー、車載/Physical AI、TSMCとの協業、熊本投資。",
        "en": "Watch next-generation image sensors, automotive/Physical AI, TSMC collaboration, and Kumamoto investment.",
        "zh": "观察下一代图像传感器、车载/Physical AI、TSMC 合作和熊本投资。"
      },
      "sources": [
        { "label": "Sony Semiconductor Solutions", "url": "https://www.sony-semicon.com/" },
        { "label": "Sony IR release", "url": "https://www.sony.com/en/SonyInfo/IR/news/20260508_03_E.pdf" }
      ]
    },
    {
      "name": "DISCO",
      "segment": "Precision Processing Equipment",
      "role": {
        "ja": "切る・削る・磨く精密加工技術で、後工程や先端パッケージングにも関係する装置企業。",
        "en": "A precision processing equipment company relevant to back-end processes and advanced packaging.",
        "zh": "精密切割、研磨、抛光设备公司，和后端工艺及先进封装相关。"
      },
      "controlPoint": {
        "ja": "ダイシング、グラインディング、ポリッシングの精密加工技術と顧客ごとのカスタマイズ。",
        "en": "Dicing, grinding, polishing technologies and customer-specific customization.",
        "zh": "切割、研磨、抛光技术以及面向客户的定制化。"
      },
      "whyJapan": {
        "ja": "先端化は前工程だけでなく、薄化・個片化・高精度加工にも依存することを示す企業。",
        "en": "Shows that semiconductor advancement depends not only on front-end nodes but also on thinning, singulation, and precision processing.",
        "zh": "说明半导体先进化不只依赖前道节点，也依赖薄化、切割和精密加工。"
      },
      "careerLens": {
        "ja": "ニッチトップ企業、顧客密着型装置、先端パッケージング周辺を理解する材料になる。",
        "en": "Useful for understanding niche leaders, customer-specific equipment, and advanced packaging adjacencies.",
        "zh": "适合理解细分龙头、客户定制设备和先进封装周边。"
      },
      "watch": {
        "ja": "AI/先端パッケージング、薄ウェハ、SiC、顧客ごとの装置需要。",
        "en": "Watch AI/advanced packaging, thin wafers, SiC, and customer-specific tool demand.",
        "zh": "观察 AI/先进封装、薄晶圆、SiC 和客户定制设备需求。"
      },
      "sources": [
        { "label": "DISCO business", "url": "https://www.disco.co.jp/eg/ir/mginfo/bg_business.html" },
        { "label": "DISCO official site", "url": "https://www.disco.co.jp/" }
      ]
    },
    {
      "name": "SCREEN",
      "segment": "Cleaning / Wet Process Equipment",
      "role": {
        "ja": "洗浄・ウェットプロセス装置を中心に、日本の前工程装置基盤を支える企業。",
        "en": "A Japan-based equipment company supporting front-end manufacturing through cleaning and wet process tools.",
        "zh": "以清洗和湿法工艺设备支撑日本前道设备基础的企业。"
      },
      "controlPoint": {
        "ja": "洗浄、ウェットエッチ、プロセス品質、先端ファブとの工程適合。",
        "en": "Cleaning, wet etch, process quality, and integration with advanced fabs.",
        "zh": "清洗、湿法刻蚀、工艺质量和先进晶圆厂导入。"
      },
      "whyJapan": {
        "ja": "目立ちにくい洗浄工程が、歩留まりと量産安定性に直結することを学べる企業。",
        "en": "A useful case for learning how less visible cleaning steps directly affect yield and production stability.",
        "zh": "是理解清洗等不显眼工艺如何直接影响良率和量产稳定性的好案例。"
      },
      "careerLens": {
        "ja": "装置の製品戦略、サービス、技術営業、プロセス品質の理解に役立つ。",
        "en": "Useful for equipment product strategy, services, technical sales, and process quality.",
        "zh": "适合理解设备产品战略、服务、技术销售和工艺质量。"
      },
      "watch": {
        "ja": "先端ノードの洗浄工程、海外R&D、装置投資サイクル。",
        "en": "Watch cleaning steps in advanced nodes, overseas R&D, and equipment capex cycles.",
        "zh": "观察先进节点清洗工艺、海外研发和设备投资周期。"
      },
      "sources": [
        { "label": "SCREEN at a glance", "url": "https://www.screen.co.jp/en/overview" }
      ]
    },
    {
      "name": "Advantest",
      "segment": "Semiconductor Test Equipment",
      "role": {
        "ja": "半導体テスト装置で、AI・高性能デバイスの品質保証を支える企業。",
        "en": "A semiconductor test equipment company supporting quality assurance for AI and high-performance devices.",
        "zh": "半导体测试设备企业，支撑 AI 和高性能器件的质量保证。"
      },
      "controlPoint": {
        "ja": "ATE、テストセル、デバイスインターフェース、複雑化する半導体の電気的検査。",
        "en": "ATE, test cells, device interfaces, and electrical testing of increasingly complex semiconductors.",
        "zh": "ATE、测试单元、器件接口和复杂半导体的电性测试。"
      },
      "whyJapan": {
        "ja": "半導体が複雑化するほど、テストが品質・歩留まり・顧客信頼のボトルネックになることを示す企業。",
        "en": "Shows how test becomes a bottleneck for quality, yield, and customer trust as semiconductors become more complex.",
        "zh": "说明半导体复杂化后，测试会成为质量、良率和客户信任的瓶颈。"
      },
      "careerLens": {
        "ja": "AI半導体、メモリ、SoC、品質保証、装置営業を横断して理解できる。",
        "en": "Useful across AI semiconductors, memory, SoCs, quality assurance, and equipment sales.",
        "zh": "适合理解 AI 芯片、存储、SoC、质量保证和设备销售。"
      },
      "watch": {
        "ja": "AI/HPC向けテスト需要、メモリテスト、テスト時間とコスト、周辺機器連携。",
        "en": "Watch AI/HPC test demand, memory test, test time/cost, and peripheral equipment integration.",
        "zh": "观察 AI/HPC 测试需求、存储测试、测试时间/成本和周边设备协同。"
      },
      "sources": [
        { "label": "Advantest investors guide", "url": "https://www.advantest.com/document/en/investors/ir-library/investors-guide/Investors_Guide_2601E.pdf" }
      ]
    },
    {
      "name": "SUMCO",
      "segment": "Silicon Wafers",
      "role": {
        "ja": "半導体の土台となるシリコンウェハを供給する日本の材料企業。",
        "en": "A Japan-based materials company supplying silicon wafers, the substrate for semiconductor fabrication.",
        "zh": "供应半导体制造基础材料硅片的日本材料企业。"
      },
      "controlPoint": {
        "ja": "高品質シリコンウェハ、顧客認定、供給安定性、容量投資。",
        "en": "High-quality silicon wafers, customer qualification, supply stability, and capacity investment.",
        "zh": "高质量硅片、客户认证、供应稳定性和产能投资。"
      },
      "whyJapan": {
        "ja": "日本の強みが完成品ではなく、量産に不可欠な材料基盤にもあることを示す。",
        "en": "Shows that Japan's strength also sits in essential materials, not only end products or tools.",
        "zh": "体现日本优势不仅在成品或设备，也在量产必需的材料基础。"
      },
      "careerLens": {
        "ja": "素材、サプライチェーン、長期供給契約、設備投資判断を学ぶ入口。",
        "en": "Useful for materials, supply chain, long-term supply contracts, and capex decisions.",
        "zh": "适合理解材料、供应链、长期供货合同和资本开支判断。"
      },
      "watch": {
        "ja": "ウェハ需給、先端/成熟ノード投資、価格、顧客認定サイクル。",
        "en": "Watch wafer supply-demand, leading/mature node investment, pricing, and qualification cycles.",
        "zh": "观察硅片供需、先进/成熟节点投资、价格和认证周期。"
      },
      "sources": [
        { "label": "SUMCO what is SUMCO", "url": "https://www.sumcosi.com/english/ir/glance/information.html" }
      ]
    },
    {
      "name": "Shin-Etsu Chemical",
      "segment": "Semiconductor Materials",
      "role": {
        "ja": "シリコンウェハなど半導体材料で世界的に重要な日本企業。",
        "en": "A globally important Japan-based semiconductor materials supplier, including silicon wafers.",
        "zh": "包括硅片在内的全球重要日本半导体材料供应商。"
      },
      "controlPoint": {
        "ja": "大口径・高平坦ウェハ、材料品質、安定供給、顧客認定。",
        "en": "Large-diameter, ultra-flat wafers, material quality, stable supply, and customer qualification.",
        "zh": "大尺寸高平坦度硅片、材料品质、稳定供应和客户认证。"
      },
      "whyJapan": {
        "ja": "日本の半導体競争力を理解するには、装置だけでなく材料の強さを見る必要がある。",
        "en": "Understanding Japan's semiconductor competitiveness requires looking at materials strength, not only equipment.",
        "zh": "理解日本半导体竞争力，需要看设备之外的材料优势。"
      },
      "careerLens": {
        "ja": "素材メーカーの事業戦略、技術営業、顧客認定、グローバル供給を理解する対象。",
        "en": "Useful for materials strategy, technical sales, customer qualification, and global supply.",
        "zh": "适合理解材料企业战略、技术销售、客户认证和全球供应。"
      },
      "watch": {
        "ja": "先端ウェハ需要、材料供給制約、価格、ファブ投資との連動。",
        "en": "Watch leading-edge wafer demand, materials constraints, pricing, and fab investment.",
        "zh": "观察先进硅片需求、材料供应约束、价格和晶圆厂投资联动。"
      },
      "sources": [
        { "label": "Shin-Etsu semiconductor silicon", "url": "https://www.shinetsu.co.jp/en/products/semiconductor-silicon-business/" }
      ]
    }
  ],
  "signals": [
    {
      "date": "2026-06-04",
      "signal": "AI demand should be analyzed as a capacity-chain question, not only an end-market question.",
      "type": "Demand / capacity signal",
      "affectedSegments": ["Design", "Foundry", "Memory & HBM", "Advanced Packaging"],
      "whyItMatters": "Demand for accelerators transmits into HBM, packaging, substrates, networking, power, and fab allocation.",
      "myTake": "Track where demand gets translated into orders, and where orders get blocked by physical capacity."
    },
    {
      "date": "2026-06-04",
      "signal": "Export controls are a structural variable in equipment, EDA, and advanced manufacturing.",
      "type": "Policy signal",
      "affectedSegments": ["Lithography", "Wafer Fab Equipment", "EDA & IP", "Foundry"],
      "whyItMatters": "Policy can redirect capex, delay roadmaps, and change customer/supplier access.",
      "myTake": "For China-related semiconductor analysis, always separate mature-node localization from leading-edge constraints."
    },
    {
      "date": "2026-06-04",
      "signal": "Back-end integration is becoming a strategy topic.",
      "type": "Technology roadmap signal",
      "affectedSegments": ["Advanced Packaging", "Memory & HBM", "Design"],
      "whyItMatters": "Chiplet design, HBM, thermal limits, and system-level performance make packaging a source of differentiation.",
      "myTake": "MBA candidates should not treat packaging as a low-value final step; it is increasingly tied to platform performance."
    }
  ]
};
