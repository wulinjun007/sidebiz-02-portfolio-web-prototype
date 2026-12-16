# 方向 02｜固定范围的「作品集展示网页 / 可点击交互原型」半标品套餐 — 完整交付报告

- 生成日期：2026-12-16（America/Los_Angeles）
- 本地站点：`/workspace/sidebiz-sites/02-portfolio-web-prototype/`
- 证据来源：`30_direction_task_briefs.md`（约 97–147 行）、`scenario_problem_map.md`、`final_report.md`
- 纪律：禁止编造销量/Stars/链接；未实测项如实标注；价格均为建议值

---

## 第一件事：顶尖专家四问 + 重写需求

### ① 专家会做、用户没要求的事
1. 模块化计价与书面防返工边界（页数/状态数/修改轮次）。
2. 交付 Eval：主路径可点、移动端可用、axe critical=0。
3. 开工前范围冻结纪要 + 增补单模板。
4. 自有可点 Demo（非概念稿）。
5. 售后自助说明，降低私聊成本。

### ② 一手素材
- 客户原始简历/项目 PDF、Figma 源文件
- 目标 JD 原文与截止时间
- 竞品作品集可点击路径录屏
- 咨询话术与拒单原因原文
- 真实手机打开失败截图

### ③ 方法与工具
- 方法：任务分析、范围冻结、IA、可用性走查、a11y、对抗评审
- 设计/实现：Figma、Astro/静态 HTML、Storybook
- Agent：OpenHands、Aider、Figma-Context-MCP、Dify、LangGraph
- 验证：Playwright + axe-core；评测：Promptfoo

### ④ 客观依据
- 同 Brief 可复现交付
- 7 日询盘/下单/退款/修改分钟
- Playwright 轨迹 + axe JSON
- 陌生访客 3 分钟找到指定案例页成功率

### 重写需求
7 天内交付固定范围半标品：可点击作品集网页、冻结清单、2 轮修改、移动端与 a11y 报告、Pages 演示。通过：主路径可点；375px 可用；critical=0；边界书面化。

---

## 第二件事：年薪层级 AI 工作流

| 层级 | AI 角色 | 人的核心 | 方向 02 |
|---|---|---|---|
| 30–80w | 效率放大器 | 框架/验收 | IA 初稿、填充、清单自查 |
| 100–300w | 自动化实验台 | 假说/失败 | 模板消融、自动 a11y |
| 500w–千万 | 红队/新标尺 | 定义问题 | 「零培训找到案例页率」 |
| 上亿 | 决策沙盘 | 下注 | 走量模板 vs 高客单工作室 |

护城河：边界话术 + Eval + 垂直案例（游戏交互→HMI），不是单套模板。

---

## 第三件事：GitHub 研究

### 统一样题
输入：简历/项目 PDF + 3 套案例 → 本地+远程模型+多智能体 → 冻结/IA/可点原型/a11y → 交付包。

### 检索元数据
- 日期：2026-12-16
- 工具：`connectors/user-github-xai` searchRepositories + listCommits；WebSearch
- 评分：业务 40 / 协同 30 / 追踪 20 / 维护 10
- 纳入：**18** 个经核验仓库

### 排名（commit 均经 listCommits）
1. onlook-dev/onlook @ed8ab9a — 93
2. GLips/Figma-Context-MCP @c083d65 — 91
3. All-Hands-AI/OpenHands @fe69a36 — 90（Stars 参考 OpenHands/OpenHands 检索值 95685）
4. Aider-AI/aider @5dc9490 — 87
5. langgenius/dify @0c286b8 — 86
6. grab/cursor-talk-to-figma-mcp @ddd90f3 — 85
7. langchain-ai/langgraph @7e673f6 — 84
8. n8n-io/n8n @6797a15 — 83
9. microsoft/playwright @63ea496 — 82
10. storybookjs/storybook @046e175 — 81
11. withastro/astro @c9851a2 — 79
12. promptfoo/promptfoo @deffcca — 78
13. dequelabs/axe-core @2c38c3e — 77
14. moazbuilds/CodeMachine-CLI @572def6 — 75
15. browser-use/browser-use @b9e1469 — 74
16. windmill-labs/windmill @2529ce5 — 73
17. triggerdotdev/trigger.dev @33ff850 — 72
18. RyanFitzgerald/devportfolio @852d650 — 70

### Top 3 试跑
本执行环境无完整 Docker 长跑与云端 API Key 预算 → **实测受限**。已完成存在性与 commit 核验、机制归纳、可复制指令。未完成：同脱敏 Brief 端到端耗时对照。

### 最值得移植
**范围冻结门 + 耐久检查点**（LangGraph / Trigger.dev 类）。

---

## 第四件事：7 问结论
见站点 `#principles`。行动：7 日 Demo + 上架草稿；成功线有效询价≥3。

## 第五–十件事
见站点可视化：计算器、部署、100×（不改代码）、20 风险、20 模型、5 轮迭代、`#verify` 验证框架。
