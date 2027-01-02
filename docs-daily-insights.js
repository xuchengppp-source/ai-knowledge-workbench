window.AI_DAILY_INSIGHTS = {
  "updated": "2027-01-02",
  "edition": "持续个人 Agent 的授权与商业结果，需要可验证的证据",
  "cards": [
    {
      "id": "personal-agent-persistent-authorization",
      "topic": "个人 Agent · 持久记忆与授权",
      "title": "个人智能体越长期使用，越要能记住授权的边界",
      "why": "PersonalOSWorld 把任务放进有一年历史、跨多次会话的桌面环境，最强评测模型的整体通过率仍只有24.5%。Auth2State 则发现，固定模型的显式记忆决策改走默认 Mem0 入库后，隐私合规率下降37–57个百分点。两者说明：长期上下文不能只靠记得更多，更要让授权范围、有效时间和撤回在存储与执行两端可验证。",
      "watch": "用真实的跨会话任务测试延期、授权撤回、缺失资料、重启和人工接管。工作记录可检索，不等于可以用于其他项目；高风险执行前重新确认有效授权。",
      "sources": [
        {
          "title": "PersonalOSWorld｜持久个人智能体评测",
          "url": "https://arxiv.org/abs/2612.51073",
          "priority": "P1",
          "note": "46个个人世界，102个跨4–8会话任务；8个模型的816条轨迹中最佳整体通过率24.5%，安全否决率12.7%。英文合成环境，非真实用户账号或生产结果。"
        },
        {
          "title": "Auth2State｜长期记忆的授权与状态",
          "url": "https://arxiv.org/abs/2612.40465",
          "priority": "P1",
          "note": "60个合成画像，比较明确决策/API重放与Mem0默认入库，9个模型后一路径的隐私合规率下降37–57个百分点。作者基准，不能外推为所有记忆框架。"
        }
      ]
    },
    {
      "id": "agent-runtime-governance-precision",
      "topic": "生产级 Agent · 运行时治理",
      "title": "权限检查不仅要拦错，还要识别真实执行值和合法请求",
      "why": "一项工具参数实验发现，治理层观察与工具实际参数的一致率仅502/746，特定集成发生9次越权放行；TrustContrast 又发现，把拒绝设为强默认虽然可降低攻击逃逸，却可能大幅误拦合法协作。安全门禁不能只看拦截率或是否装了Hook，必须核对执行值，并对合法与非法的近似请求成对验收。",
      "watch": "统一工具参数解析与规范化，再写策略检查；用同一批合法与越界请求计算漏放、误拒、业务完成率与人工升级量。增加权限检查时，不把合法操作连同风险一起全部拦死。",
      "sources": [
        {
          "title": "Two Parsers, One Tool Call｜治理与执行参数一致性",
          "url": "https://arxiv.org/abs/2612.50997",
          "priority": "P1",
          "note": "101份参数样本、14个Agent技术栈、4242次运行；746次Hook观察中502次与执行值相同。一种集成配置出现9次绕过，另一实现无绕过但误拒43次。合成测试，非生产安全事故率。"
        },
        {
          "title": "TrustContrast｜多智能体合法与攻击孪生对照",
          "url": "https://arxiv.org/abs/2612.50113",
          "priority": "P1",
          "note": "250对最小对照、3个开源模型；作者发现拒绝前置策略能降攻击逃逸却出现36%或85.2%过度拒绝。合成样本与有限模型规模，需按业务校准。"
        }
      ]
    },
    {
      "id": "agent-outcome-billing-acceptance",
      "topic": "企业 Agent · 商业化",
      "title": "按结果收费不等于按验收付款，还要核对回款和归因",
      "why": "公开合同分析显示，江苏一项63万元项目按50%/40%/10%里程碑付款，另一项目有试运行、验收和质保约束，并非按成功业务结果逐件结算。银行营销案例虽披露触达5.8万余户、落地2700余户，尚未公开独立归因和实际结果结算。应把功能验收、可归因的业务结果、合同付款权和现金到账分开，不能仅凭效率变化或报价方式说商业闭环成立。",
      "watch": "实际合同应明确成功单元、扣减/退款、人工兜底、模型与接口超额成本，跟踪验收争议、应收款及真实回款，再验证第二个客户能否复制。",
      "sources": [
        {
          "title": "路演时间｜智能体卖的是结果，还是账期？",
          "url": "https://www.huxiu.com/article/4919133.html",
          "priority": "P1",
          "note": "基于公开合同的媒体分析；江苏63万元合同分50%/40%/10%节点付款，连云港177.8万元合同含试运行、等保测评与质保。未发现样本中政务按业务结果规模结算证据。"
        },
        {
          "title": "中国经营报｜智能体迈向交付结果",
          "url": "https://finance.sina.com.cn/jjxw/2027-01-02/doc-inkheqms3910575.shtml",
          "priority": "P1",
          "note": "银行项目方受访称首季触达5.8万余户、落地2700余户、有效商机转化提升31%。未提供独立对照、合同结算和收入归因，结果付费仍为厂商判断。"
        },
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
    }
  ],
  "feishuIds": [
    "personal-agent-persistent-authorization",
    "agent-runtime-governance-precision",
    "agent-outcome-billing-acceptance"
  ],
  "trendGroups": [
    {
      "id": "personal-agent",
      "label": "个人 Agent",
      "heading": "持久上下文必须与授权生命周期一致",
      "summary": "跨会话记忆、存储状态与真实执行授权分离验证。",
      "cardIds": [
        "personal-agent-persistent-authorization"
      ]
    },
    {
      "id": "governance",
      "label": "Agent 可靠性",
      "heading": "安全治理既防漏放，也防误拒",
      "summary": "核对工具实际执行值、独立停止规则与合法业务通过率；不把审批当安全兜底。",
      "cardIds": [
        "agent-runtime-governance-precision",
        "agent-preexecution-approval-evidence"
      ]
    },
    {
      "id": "collaboration",
      "label": "多 Agent 协作",
      "heading": "协作规则和权限边界都需要运行时验证",
      "summary": "保持可核验的交接顺序与授权链。",
      "cardIds": [
        "multiagent-runtime-delegation-contract"
      ]
    },
    {
      "id": "agent-commercialization",
      "label": "Agent 商业化",
      "heading": "从真实业务结果到结算回款，分开核算",
      "summary": "分别验证功能验收、业务结果、归因、合同结算和实际回款。",
      "cardIds": [
        "agent-outcome-billing-acceptance",
        "fde-delivery-contract-vs-operation"
      ]
    }
  ]
};
