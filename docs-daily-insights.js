window.AI_DAILY_INSIGHTS = {
  "updated": "2026-12-26",
  "edition": "增长验收与 AI 电商的两道关",
  "cards": [
    {
      "id": "agent-growth-online-guardrails",
      "topic": "Agent 可靠性 · 增长实验",
      "title": "AI 能把实验跑快，但加量前先看真实业务指标",
      "why": "Meta 的 Agent 跑了 1,097 个候选实验，最终线上搜索量相对提升 0.23%，页面渲染却变慢。快手用每轮线上 A/B 反馈迭代，在一个短视频电商场景报告购物车成交额提升约 4.83%，并同时看其他护栏指标。两组不能横比收益，但说明试点不该按实验数或离线分数验收：先定业务指标、不能变差的底线和实验成本，再决定放多少流量。",
      "watch": "先验一个场景：开测前锁定转化与成本口径，留出对照组；若主指标改善但退款、投诉或响应速度越线，不自动放量。",
      "sources": [
        {
          "title": "Meta 研究团队：搜索排序 Agent 的线上 A/B 实验",
          "url": "https://arxiv.org/html/2611.23910v2",
          "note": "31 天完成 1,097 个候选实验，整轮用约 36 万 GPU 小时。最终一周 A/B 测得搜索量相对提升 0.23%，同时渲染延迟恶化；这是特定搜索场景，不是通用增长回报。"
        },
        {
          "title": "快手研究团队：A/B Agent 在短视频电商的试验",
          "url": "https://arxiv.org/html/2608.04625v2",
          "note": "用真实流量反馈迭代；该电商推荐场景最终策略购物车成交额提升 4.829%，护栏指标方向为正。作者披露的单场景结果，不代表长期收益。"
        }
      ]
    },
    {
      "id": "agent-commerce-checkout-control",
      "topic": "AI × 电商",
      "title": "AI 电商要分两关：能否进入买家候选，谁来完成交易",
      "why": "以前主要看收银台归谁，现在外贸还要多看一关：买家 Agent 在询价前就能按规格、起订量和交期筛供应商。消费端则继续分化：Amazon 的助手推荐把付款留在 Amazon，Razorpay 的方案可以接到助手内结账。做跨境时，先把商品和履约条件整理成可核对的数据，再单独决定报价、收款和售后哪些交给平台。",
      "watch": "用少量商品检查买家能否按规格、数量和交期找到，并分开记录有效询盘、报价、下单和售后；不要拿工具覆盖范围当销量。",
      "sources": [
        {
          "title": "Alibaba.com：Accio 采购工具说明",
          "url": "https://www.accio.com/work/documents/en/help-accio-sourcing-toolkit.html",
          "note": "官方说明支持按规格、价格和交期匹配、比对供应商并发起沟通。这验证了采购入口可用，不代表商家能因此获得更多成交。"
        },
        {
          "title": "Amazon：Instinct 推荐，回 Amazon 结账",
          "url": "https://www.aboutamazon.com/news/retail/amazon-instinct-alexa-for-shopping",
          "note": "Amazon 的上线公告：美国 iMessage／RCS 用户可从 Instinct 发现商品，付款仍在 Amazon 网站或 App；未披露合作成交量。"
        },
        {
          "title": "Razorpay：ACE 和多商家结账",
          "url": "https://razorpay.com/blog/razorpay-ace-agentic-commerce/",
          "note": "Razorpay 公布可在支持的入口接多品牌目录、结账与 UPI；5,000+ 是其公布的覆盖口径，不是实际成交规模。"
        }
      ]
    },
    {
      "id": "agent-self-build-trust-cost",
      "topic": "企业 Agent · 自建与采购",
      "title": "Agent 一天能跑，能放心交给它做，要另算一笔账",
      "why": "SaaStr 自建 CRM 的只读原型一天做出，逐步放权花了一年、500–1,000 小时，大部分在检查而不是写代码。OffDeal 用现成 SDK 替换 12 条以上易断的流程，把自建集中在买家寻源等行业方法上。做采购或报价时，把通用底座和独有业务能力分开；算力费不能代替验收、维护和业务人员的复核工时。",
      "watch": "报价把只读试跑、写入试点和正式放权分成不同验收节点。选一个常规流程和一个差异化流程，以相同质量比较复核时间、失败返工和维护成本后，再决定采购还是自建。",
      "sources": [
        {
          "title": "SaaStr｜自建 CRM 与营收 Agent 复盘",
          "url": "https://www.saastr.com/we-vibe-coded-our-own-crm/",
          "note": "创始人自报约 500 美元/月硬成本；500–1,000 小时主要花在检查与建立信任，时间成本不是现金支出，也不是行业均值。",
          "priority": "P1"
        },
        {
          "title": "Anthropic｜OffDeal 的并购顾问 Agent",
          "url": "https://claude.com/customers/offdeal",
          "note": "客户案例披露 12+ 流程合并、内部评测 25% 到 85%。买家名单约 200 美元是算力费用，不含研发维护，不能直接当全成本。",
          "priority": "P1"
        }
      ]
    },
    {
      "id": "agent-authorization-at-execution",
      "topic": "生产级 Agent · 授权与撤权",
      "title": "Agent 的暂停按钮，必须能挡住下一次工具调用",
      "why": "仅在启动时检查权限，管不住已经在运行的任务。Hyland 和 AWS 在启动前、工具调用前都核验已审批的版本及权限，暂停后旧任务的下一次工具调用也被拒。CNCF 的独立演示把赔付限额和权限变更挡在平台层。交付验收因此要加一项：运行到一半撤权，下一笔写入或外发是否可靠失败。",
      "watch": "用一个正在跑的测试任务撤销工具权限，验下一次请求是否被拦、恢复授权后是否有记录。已发出去的动作要另配取消或补偿流程，不能指望按暂停就回滚。",
      "sources": [
        {
          "title": "AWS × Hyland｜启动与工具调用双检查原型",
          "url": "https://aws.amazon.com/blogs/machine-learning/from-approval-to-enforcement-how-hyland-and-aws-built-ai-agent-governance-with-agentcore/",
          "note": "原型通过 11 项自定义检查，验证暂停和撤销可挡后续调用；已发出的调用不会被取消。尚非生产部署。",
          "priority": "P1"
        },
        {
          "title": "CNCF｜由平台约束 Agent 的高风险操作",
          "url": "https://www.cncf.io/blog/2026/12/15/the-platform-must-account-for-what-its-agents-do/",
          "note": "独立演示把赔付上限及禁止 Agent 改权限放在平台侧；未给出生产故障率或撤权时延。",
          "priority": "P2"
        }
      ]
    },
    {
      "id": "ai-acquisition-diagnosis-before-volume",
      "topic": "AI 商业化 · 获客",
      "title": "AI 获客先找准客户为什么会回，不要先批量发",
      "why": "线下餐饮案先找到「门店口碑好，区域搜索却找不到」的缺口，再做可展示的内容；外贸案例先查批发商在卖什么、缺什么，再写开场和试单方案。两种场景的共同点是：AI 最有用的不是多发消息，而是把一个生意缺口变成客户听得懂的提案。",
      "watch": "迁移到微信或线下时，选同一类 10 家商户，每家只做一张有依据的问题诊断，由人沟通。看有效回复、约谈和付费试单；曝光、推荐位次或发信量不算获客。两例均为作者自述，无对照组，不能拿文中的业绩作承诺。",
      "sources": [
        {
          "title": "aix阿乐｜餐饮门店的区域搜索案例",
          "url": "https://x.com/Leepriest1990/status/2130556048268537940",
          "note": "原始资料已存（raw-20261224-011）。文章写了区域搜索词、素材准备和推荐表现，未披露真实到店转化或完整交付手册。"
        },
        {
          "title": "Tom｜马来西亚小批发商获客案例",
          "url": "https://x.com/Tomlunv/status/2131753340610699656",
          "note": "原始资料已存（raw-20261224-008）。文章披露公开信息筛选、当地语言触达、人工审稿和试单方案；业绩未经独立核验。"
        }
      ]
    },
    {
      "id": "agent-delivery-review-capacity",
      "topic": "企业 Agent 交付与验收",
      "title": "AI 把开发做快了，下一道瓶颈可能是评审和测试",
      "why": "Ceres 团队称月完成工单是半年前的约 2.5 倍，但人工评审时间与测试并发变成瓶颈。Daxko 披露在编制不变时，月合并 PR 增 57%，每百件 PR 对应的缺陷从 41 降至 30，但评审和测试耗时也上升。增派 Agent 前，先看工作排在哪一道关。",
      "watch": "按同类任务分别记生成时间、等评审时间、返工率和通过验收的交付量。低风险项先自动核对验收证据，高风险仍由人签字；两家都是团队前后对比，不是随机试验。",
      "sources": [
        {
          "title": "Ceres 技术博客：Claude Code 半年团队实践",
          "url": "https://zenn.dev/ceres_tech_blog/articles/a4c67e02688d9d",
          "note": "工程师自述，工单吞吐提高后仍受评审人手与测试并发限制；未披露工单难度变化。",
          "priority": "P1"
        },
        {
          "title": "SoftServe 与 Daxko：分阶段推广 Agent 研发",
          "url": "https://www.softserveinc.com/en-us/insights/agentic-lifecycle-at-portfolio-scale",
          "note": "联合案例披露月合并量与每百 PR 缺陷，并指出评审和 QA 时间走高；为实施方披露，非独立审计。",
          "priority": "P1"
        }
      ]
    }
  ],
  "feishuIds": [
    "agent-growth-online-guardrails",
    "agent-commerce-checkout-control"
  ],
  "trendGroups": [
    {
      "id": "delivery",
      "label": "研发与交付",
      "heading": "AI 能做出原型后，验收和维护决定回报",
      "summary": "采购通用底座与自建独有能力可以分开；复核、返工和维护要一起进入每件验收通过的成本。",
      "cardIds": [
        "agent-self-build-trust-cost",
        "agent-delivery-review-capacity"
      ]
    },
    {
      "id": "governance",
      "label": "Agent 可靠性",
      "heading": "Agent 的放权要能撤，实验能不能放量要看结果",
      "summary": "运行中撤权要拦住下一次调用；增长实验不能只看产量，须同时核对真实业务指标和风险底线。",
      "cardIds": [
        "agent-growth-online-guardrails",
        "agent-authorization-at-execution"
      ]
    },
    {
      "id": "acquisition",
      "label": "获客与销售",
      "heading": "AI 从批量触达转向识别具体需求",
      "summary": "餐饮和外贸举例都在先找客户的缺口，再准备对方愿意回应的提案；转化尚缺独立数据。",
      "cardIds": [
        "ai-acquisition-diagnosis-before-volume"
      ]
    },
    {
      "id": "commerce",
      "label": "AI 电商",
      "heading": "先进入买家的候选，再决定交易由谁完成",
      "summary": "外贸的规格、起订量和交期影响 AI 能否选到你；消费端则要分清推荐入口和收银台。",
      "cardIds": [
        "agent-commerce-checkout-control"
      ]
    }
  ]
};
