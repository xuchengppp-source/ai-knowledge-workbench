window.AI_DAILY_INSIGHTS = {
  "updated": "2026-12-28",
  "edition": "AI 按结果收费，先约定什么算办成",
  "cards": [
    {
      "id": "agent-outcome-billing-acceptance",
      "topic": "企业 Agent · 商业化",
      "title": "AI 按结果收费，先约定什么算办成",
      "why": "同样叫按结果收费，Intercom 可把特定的流程移交计费；Zendesk 只从额度扣除通过复核、未转人工的自动解决。差异不只是单价：同一批工单，两家可能算出不同的计费量，也给业务团队留下不同的人工工作。企业采购或对客户报价，应先统一验收口径，再比较每件真正办成的全成本。",
      "watch": "拿同一批真实工单，把独立办结、转人工和再次求助分开计数；对账时同时算服务费、补办时间和错误返工，别直接拿供应商的结果数横比。",
      "sources": [
        {
          "title": "Intercom｜Fin 结果计费口径",
          "url": "https://www.intercom.com/help/en/articles/8205718-fin-ai-agent-outcomes",
          "note": "聊天和邮件按结果计费。首答后 48 小时内回到同一会话继续求助，可冲销原解决计数；按预设流程成功移交也可能计费。这是账单规则，不是实际办结率。"
        },
        {
          "title": "Zendesk｜自动解决分级和扣费规则",
          "url": "https://support.zendesk.com/hc/en-us/articles/9570369117338-About-automated-resolution-tiers",
          "note": "该分级方案只对通过模型复核的自动解决扣额度，转人工不计；消息和邮件按首条消息起算 72 小时关窗。会话复核不等于业务系统已交付。"
        }
      ]
    },
    {
      "id": "agent-delivery-review-capacity",
      "topic": "企业 Agent · 上线后查异常",
      "title": "Agent 不只负责生产，也能先把异常查清",
      "why": "评审和测试不必一上来就再堆人。Perplexity 把每天的线上巡检交给 Agent：发现变慢就对照近期改动，复现后附上前后数据，仍由工程师审核合入。摩根士丹利让 Agent 跨系统调查对账差异、给出处置建议，财务人员保留审核责任。可先交给 Agent 的是查原因、备证据，而不是放开改代码或改账。",
      "watch": "先选一种经常发生的异常，分开记 Agent 提交了几件可复查的调查、人工复核用了多久、多少次需要推翻建议。不要只数处理量。",
      "sources": [
        {
          "title": "Perplexity 工程博客｜从线上指标回查性能退化",
          "url": "https://www.perplexity.ai/en-GB/hub/blog/how-perplexity-made-sessions-faster",
          "note": "工作日比对生产指标与合并记录，复现后提交带基准的修复草案，工程师仍逐项审核。站内会话切换中位加载时间从 860 降到 545 毫秒，是多项改动的整体结果，不能全归功于 Agent。",
          "priority": "P2"
        },
        {
          "title": "Anthropic × 摩根士丹利｜财务对账差异调查",
          "url": "https://claude.com/resources/articles/morgan-stanley-works-with-claude",
          "note": "首月处理 18,000 条差异，跨系统调查并建议动作，由财务人员审核。供应商和客户共同披露，未给出误判率或节省工时；差异处理量不是自动结案量。",
          "priority": "P2"
        }
      ]
    },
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
    }
  ],
  "feishuIds": [
    "agent-outcome-billing-acceptance"
  ],
  "trendGroups": [
    {
      "id": "agent-commercialization",
      "label": "Agent 商业化",
      "heading": "先定义办成，再谈按结果付费",
      "summary": "账单里的结果不一定是业务办结。先区分自动办结、流程转人工与再次求助，再比较供应商的报价。",
      "cardIds": [
        "agent-outcome-billing-acceptance"
      ]
    },
    {
      "id": "delivery",
      "label": "研发与交付",
      "heading": "Agent 能做交付，也能查异常；高风险处置仍由人负责",
      "summary": "保留基线和可回溯的证据，让 Agent 先定位回归或对账差异，再由人处理。采购与自建仍要把复核、返工和维护算进每件验收通过的成本。",
      "cardIds": [
        "agent-delivery-review-capacity",
        "agent-self-build-trust-cost"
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
