window.AI_DAILY_INSIGHTS = {
  "updated": "2026-12-24",
  "edition": "获客案例增补",
  "cards": [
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
      "id": "agent-authorization-at-execution",
      "topic": "企业 Agent 上线验收",
      "title": "事后有日志，不等于高风险动作能在执行前被拦住",
      "why": "METR 对 Anthropic 内部系统的测试中，861 次精细测试注入只有 15% 被当场拦住，约 2% 被送到人工审阅。Google 的参考架构把身份和授权放在工具调用之前。对企业上线而言，要验的是高风险动作能否在服务端被拒绝，而不只是看有没有审计日志。",
      "watch": "用测试数据分别验证越权写入是否被拒、撤销权限能否即时生效、谁能查到记录。METR 测的是特定系统和时期，不能把比例套到其他平台。",
      "sources": [
        {
          "title": "METR：Anthropic 内部 Agent 控制系统独立评估",
          "url": "https://metr.org/blog/2026-12-22-anthropic-control-assessment/",
          "note": "独立测试观察到事前拦截与人工审阅覆盖之间的落差；不是自然生产事故发生率。",
          "priority": "P1"
        },
        {
          "title": "Google Cloud：Gemini 平台治理参考拓扑",
          "url": "https://docs.cloud.google.com/gemini/platform/govern/reference-topology?hl=zh-cn",
          "note": "把工作负载身份和出站工具授权设为独立控制点；这是参考设计，不是效果实测。",
          "priority": "P2"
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
    },
    {
      "id": "agent-memory-recoverable-context",
      "topic": "Agent 记忆与长任务",
      "title": "Agent 记忆的验收，要看它能否找回正确依据并接着做",
      "why": "长任务不必一直把旧聊天塞给模型。两组研究分别测试了从旧对话找出隐含线索来办事，以及压缩上下文后按需取回原文。选记忆方案时，应测线索能不能支撑下一步，而不是只比窗口大小或存了多少对话。",
      "watch": "用同一模型和任务做对照：把关键决定放到早期、再在后续更正，看压缩或换会话之后，能否按最新决定继续、引用原始依据，以及每个成功任务实际花多少。",
      "sources": [
        {
          "title": "Memanto：以 600 个模拟工作任务评测记忆",
          "url": "https://arxiv.org/abs/2611.28231",
          "note": "要求 Agent 自己判定要查什么并用来执行，完成 503 项。与其他方案比较时模型和迭代预算不同，只能比较整套系统，不能把提升都归给检索。"
        },
        {
          "title": "NVIDIA NOOA：让模型按需压缩和取回上下文",
          "url": "https://nvidia-nemo.github.io/Applied-Research/dev-notes/posts/2026-11-23-model-driven-context-management/",
          "note": "在文档评测的 32K 条件下，GPT 的准确率从 21% 到 56%；不同模型表现不同。这是有限条件下的测试，不能直接外推生产效果。"
        }
      ]
    }
  ],
  "feishuIds": [
    "ai-acquisition-diagnosis-before-volume"
  ],
  "trendGroups": [
    {
      "id": "delivery",
      "label": "研发与交付",
      "heading": "AI 提速后，验收能力开始左右回报",
      "summary": "生成更快，不等于交得更多。把评审、返工和每件通过验收的成本放进同一笔账。",
      "cardIds": [
        "agent-delivery-review-capacity",
        "cost-per-outcome"
      ]
    },
    {
      "id": "governance",
      "label": "Agent 可靠性",
      "heading": "Agent 要能安全执行，也要断了能接上",
      "summary": "两条线都从演示转向可持续运行：关键操作先授权，换段后要能找回依据。",
      "cardIds": [
        "agent-authorization-at-execution",
        "agent-memory-recoverable-context"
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
