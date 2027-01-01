window.AI_DAILY_INSIGHTS = {
  "updated": "2027-01-01",
  "edition": "审批不是安全兜底，跨 Agent 交接要能验证",
  "cards": [
    {
      "id": "agent-preexecution-approval-evidence",
      "topic": "生产级 Agent · 人工审批",
      "title": "审批不能只问同不同意，还要先判断是否应停止",
      "why": "SignoffBench 审计19款产品，审批摘要都没有要求展示执行中遇到的问题；小模型在本应停止的场景里仍有45%请求批准。另一项受控实验发现，在第一处错误之前检查才更有效；只让模型重看但不给新证据，收益很小。应把独立停止规则、真实工具反馈和审批依据分开设计。",
      "watch": "对付款、写库、外发等操作，先校验权限、前置条件和未通过检查；审批卡展示证据与影响，预演或拒绝原因可回查。用应停止的样本单独验收，不以审批通过率为成功率。",
      "sources": [
        {
          "title": "SignoffBench｜审批摘要会遗漏什么",
          "url": "https://arxiv.org/abs/2612.47438",
          "priority": "P1",
          "note": "19款产品审计，240对场景、9个模型；小模型错误请求批准占应停止案例45%，其中44%漏掉决定性事实。增加摘要要求本身未提高整体安全性。预印本作者评测，非生产事故率。"
        },
        {
          "title": "When a Second Look Helps Tool-Using Agents｜执行前复核",
          "url": "https://arxiv.org/abs/2612.48948",
          "priority": "P1",
          "note": "5个开放权重模型的受控实验：BFCL错误调用处无新增信息的复核仅增3个百分点，替换为正确调用增39个百分点；复核对不会报错的错误调用未能跨模型稳定改善。非企业生产验收。"
        }
      ]
    },
    {
      "id": "multiagent-runtime-delegation-contract",
      "topic": "多 Agent 协作 · 运行与授权",
      "title": "多 Agent 协作不能只靠角色提示词，交接顺序与权限要能验证",
      "why": "ProtoGuard 在评测中让经过形式校验的协作协议配合运行时门禁，目标完成率由仅角色指令的4.1%升至98.9%。SACT 则把任务转授权串成可验证的权限链，在根授权受控测试中拒绝193次越界变体。两项研究分别说明：交接流程正确与授权范围正确是两道独立的门。",
      "watch": "把一条真实跨 Agent 任务定义为可核验的交接顺序、责任人、状态与授权范围，执行前校验；记录重复派单、越权、等待与恢复，并保留人工接管。先做一个窄流程，不照搬论文指标。",
      "sources": [
        {
          "title": "ProtoGuard｜形式化协作协议和运行时约束",
          "url": "https://arxiv.org/abs/2612.48936",
          "priority": "P1",
          "note": "跨评测模型组合宏平均目标完成率4.1%→98.9%，平均执行时间249.6→47.6秒；作者在实验中报告投递出的协议违规消除。基线较弱，未证明企业真实收益。"
        },
        {
          "title": "SACT｜合作智能体的选择性授权",
          "url": "https://arxiv.org/abs/2612.48687v1",
          "priority": "P2",
          "note": "权限可追溯至发行者授权且不扩张；AppWorld展示运行时转授权，另有147项根授权实验保留合法执行并拒绝193个越界变体。验证延迟有取舍，非生产规模验证。"
        }
      ]
    },
    {
      "id": "fde-delivery-contract-vs-operation",
      "topic": "企业 Agent · FDE 交付商业化",
      "title": "交付合格不等于客户会留下：要看完整业务结果",
      "why": "五人团队20个工作日为券商搭建16个智能体，证明签约和搭建可以很快，却未披露上线效果。莱芜政务预审已有两个月1455件真实运行记录。原点 Talk 又披露：一个电商内容项目盈利并续约后，仍因对手能连通投流和分发而流失。价值不只来自完成局部任务，更取决于是否覆盖真正影响客户结果的链路。",
      "watch": "签约前区分可验收交付物与最终业务指标；上线后核查实际使用、续约、人工维护和相邻环节成本，避免仅优化自己最容易做的部分。",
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
        },
        {
          "title": "至顶科技｜原点 Talk 跨年 FDE 实践复盘",
          "url": "https://m.sohu.com/a/1122401517_114765",
          "note": "嘉宾介绍非标报价项目整理约两万份历史图纸，初步上线到生产应用约一个半月；另一电商内容项目初期盈利且续约，后转向兼具内容、分发与投流的服务商。案例为当事方口述，未披露分项成本或对照。",
          "priority": "P2"
        }
      ]
    },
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
    }
  ],
  "feishuIds": [
    "agent-preexecution-approval-evidence",
    "multiagent-runtime-delegation-contract",
    "fde-delivery-contract-vs-operation"
  ],
  "trendGroups": [
    {
      "id": "governance",
      "label": "Agent 可靠性",
      "heading": "真实失败是验收依据，停止条件先于审批",
      "summary": "把执行前检查与人工批准分离，评测要反映真实失败及遗漏证据。",
      "cardIds": [
        "agent-preexecution-approval-evidence",
        "agent-eval-real-behavior"
      ]
    },
    {
      "id": "collaboration",
      "label": "多 Agent 协作",
      "heading": "协作规则和权限边界都需要运行时验证",
      "summary": "明确任务交接顺序和授权范围，靠可验证规则补足角色提示词。",
      "cardIds": [
        "multiagent-runtime-delegation-contract"
      ]
    },
    {
      "id": "agent-commercialization",
      "label": "Agent 商业化",
      "heading": "单项交付与完整业务结果分开验收",
      "summary": "把签约、实际运行、续约与交易成本分别量化；明确何谓真正办成。",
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
    }
  ]
};
