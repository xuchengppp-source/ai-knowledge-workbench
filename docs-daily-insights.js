window.AI_DAILY_INSIGHTS = {
  "updated": "2026-12-25",
  "edition": "企业 Agent：自建成本与运行中撤权",
  "cards": [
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
    },
    {
      "id": "cost-per-outcome",
      "topic": "AI 商业化与成本",
      "title": "Agent 有订阅收入，还要单算每件验收通过的成本",
      "why": "支付核验样本中，18 家 Agent 企业合计月经常性收入约 107 万美元，但第一家占约一半，收入也不代表利润。淘天披露的复杂研发任务可消耗千万级 Token，部分架构在内部对比中可少用约 43%。定价不能只看同行订阅价，得按同等质量的交付算账。",
      "watch": "同类任务分别记实收、模型与工具费用、人工复核及返工，再看每件通过验收的成本和高耗单占比；别用平均 Token 单价代替毛利。",
      "sources": [
        {
          "title": "The AI Receipts：18 家 Agent 企业的支付核验收入样本",
          "url": "https://theaireceipts.com/blog/do-ai-agents-make-money/",
          "note": "收入经支付数据核验，覆盖的是入榜企业；不提供该组利润，不能外推市场。",
          "priority": "P1"
        },
        {
          "title": "InfoQ 访谈：淘天的研发与运维 Agent 实践",
          "url": "https://news.qq.com/rain/a/20261221A0CFH000",
          "note": "复杂任务消耗与约 43% Token 降幅来自企业内部口径，适用于该架构对照，不等于成本同比下降或利润提升。",
          "priority": "P1"
        }
      ]
    },
    {
      "id": "agent-commerce-checkout-control",
      "topic": "AI × 电商",
      "title": "AI 购物开始分两条路：推荐可以开放，收银台未必交出去",
      "why": "12 月 21 日，Amazon 让美国用户在 Instinct 里看推荐，但购买仍回 Amazon；Razorpay 则让支持的助手接入多品牌购物车和 UPI 结账。同样是接入 AI，有的卖家只把它当获客入口，有的把交易能力一并接出去。选方案时先问谁掌握结账、订单和售后，不能把可推荐商品数当成交规模。",
      "watch": "用同一批商品分别跟踪推荐点击、结账完成率和退款；核清订单数据能否回商家。两家都没有披露足以比较转化或利润的数据。",
      "sources": [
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
    }
  ],
  "feishuIds": [
    "agent-self-build-trust-cost",
    "agent-authorization-at-execution"
  ],
  "trendGroups": [
    {
      "id": "delivery",
      "label": "研发与交付",
      "heading": "AI 能做出原型后，验收和维护决定回报",
      "summary": "采购通用底座与自建独有能力可以分开；复核、返工和维护要一起进入每件验收通过的成本。",
      "cardIds": [
        "agent-self-build-trust-cost",
        "agent-delivery-review-capacity",
        "cost-per-outcome"
      ]
    },
    {
      "id": "governance",
      "label": "Agent 可靠性",
      "heading": "高风险动作不能只在启动前审一次",
      "summary": "任务运行中也要能撤权，平台须能拦住下一次工具调用。",
      "cardIds": [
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
      "heading": "推荐入口在开放，交易控制权在分化",
      "summary": "有的平台让助手只做商品发现，有的把购物车和付款一起接出去。",
      "cardIds": [
        "agent-commerce-checkout-control"
      ]
    }
  ]
};
