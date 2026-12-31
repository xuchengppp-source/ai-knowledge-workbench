window.AI_DAILY_INSIGHTS = {
  "updated": "2026-12-31",
  "edition": "Agent 的评测高分，可能掩盖真正的交付错误",
  "cards": [
    {
      "id": "agent-eval-real-behavior",
      "topic": "生产级 Agent · 交付评测",
      "title": "Agent 的评测高分，可能掩盖真正的交付错误",
      "why": "Manus 在469份研究报告中，抽查摘要和结论未发现事实错误，但抽查正文后发现117份含错误。Lyft 原先用过于配合的模拟用户，离线通过率一度超过90%，后来改用真实语料和更难缠的模拟用户。两者都说明要把评测样本、具体失败行为和线上结果对齐，不能用一个总分给 Agent 放行。",
      "watch": "用真实业务失败案例建独立通过/失败判据：事实依据、字段写入、越权修改和升级人工；检查评测是否能识别真实失败，再逐步放量。",
      "sources": [
        {
          "title": "Manus 工程博客｜跨任务评估模型",
          "url": "https://manus.im/zh-cn/blog/how-manus-evaluates-models-across-tasks",
          "note": "469份报告的正文抽检发现117份有事实错误；另有50项多轮网页任务基准。厂商工程自述，未提供独立审计。",
          "priority": "P1"
        },
        {
          "title": "LangChain × Lyft｜生产客服 Agent 评测实践",
          "url": "https://www.langchain.com/blog/customer-experience-cx-agents-in-production-lessons-from-lyft-vodafone-and-latam-airlines",
          "note": "早期模拟用户过于配合，离线通过率超90%；后来用真实语料、行为级判据和5%–10%灰度。公司经验，未披露校准后的离线通过率或节省成本。",
          "priority": "P1"
        }
      ]
    },
    {
      "id": "fde-delivery-contract-vs-operation",
      "topic": "企业 Agent · FDE 交付商业化",
      "title": "小团队快速签约之后，还要证明能持续办成真实业务",
      "why": "新华日报财经报道五人团队20个工作日为券商搭建16个智能体、合同六位数，但未披露上线后效果。莱芜政务预审则公开了两个月1455件的运行量及15分钟缩到约2分钟的单件时长，并由窗口人员终审。二者衡量的是不同阶段：小团队快速搭建与签约是一关，交付后持续办成真实业务是另一关。",
      "watch": "把报价拆成场景交付与上线验收：先明确实际任务量、错误类型、人工复核、维护成本；拿到首家真实运行结果后再验证第二家能否低成本复制。",
      "sources": [
        {
          "title": "新华日报财经｜AI 应用四份账本",
          "url": "https://www.xhby.net/content/s6b34d0f9e4b0246e95057d4a.html",
          "note": "创始人受访称五人团队20个工作日搭建16个智能体、六位数合同；未披露验收、回款和独立核实结果。",
          "priority": "P1"
        },
        {
          "title": "人民邮电报｜莱芜政务智能预审",
          "url": "https://www.cnii.com.cn/rmydb/202612/t20261230_777213.html",
          "note": "项目方披露两个月1455件，单件约15→2分钟；附件比对与文书实质校验准确率不同，人工终审仍保留，未提供对照组及独立审计。",
          "priority": "P1"
        }
      ]
    },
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
    }
  ],
  "feishuIds": [
    "agent-eval-real-behavior",
    "fde-delivery-contract-vs-operation"
  ],
  "trendGroups": [
    {
      "id": "governance",
      "label": "Agent 可靠性",
      "heading": "评测要反映真实失败，放量要看业务结果",
      "summary": "用真实失败校准单项判据和灰度门禁；增长实验仍须同时看业务指标与风险底线。",
      "cardIds": [
        "agent-eval-real-behavior",
        "agent-growth-online-guardrails"
      ]
    },
    {
      "id": "agent-commercialization",
      "label": "Agent 商业化",
      "heading": "先约定业务验收，再谈报价与交付规模",
      "summary": "合同和搭建速度不等于落地效益；分清自动办结、移交与人工补办，核对上线运行结果。",
      "cardIds": [
        "fde-delivery-contract-vs-operation",
        "agent-outcome-billing-acceptance"
      ]
    },
    {
      "id": "delivery",
      "label": "研发与交付",
      "heading": "让 Agent 查清异常，保留复核责任",
      "summary": "核实回归与对账差异的真实证据，再由人处理高风险变更。",
      "cardIds": [
        "agent-delivery-review-capacity"
      ]
    },
    {
      "id": "commerce",
      "label": "AI 电商",
      "heading": "先进入买家的候选，再决定交易由谁完成",
      "summary": "规格、起订量和交期影响 AI 是否选到供应商；消费端分清推荐入口与收银台。",
      "cardIds": [
        "agent-commerce-checkout-control"
      ]
    }
  ]
};
