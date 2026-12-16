/* Direction 02 interactive layer — package calculator, repo table, branch tabs */
const REPOS = [
  {rank:1,name:"onlook-dev/onlook",url:"https://github.com/onlook-dev/onlook",sha:"ed8ab9a",date:"2026-12-16",stars:28356,score:93,fit:39,collab:27,track:17,maint:10,mech:"AI-First 可视化编辑器：在真实代码上点选改 UI，适合半标品原型交付",borrow:"把「可点击原型」做成可回写代码的可视化层，而不是静态截图",where:"本地/云端客户端；推理接远程模型；编辑状态在项目文件；人审后导出",status:"源码或文档可见",cmd:"git clone https://github.com/onlook-dev/onlook && cd onlook && bun install && bun dev  # 通过：本地打开编辑器并能选中一个组件改样式"},
  {rank:2,name:"GLips/Figma-Context-MCP",url:"https://github.com/GLips/Figma-Context-MCP",sha:"c083d65",date:"2026-06-24",stars:16451,score:91,fit:38,collab:28,track:15,maint:10,mech:"把 Figma 布局上下文送给 Cursor/Claude 等编码 Agent",borrow:"客户 Figma 稿 → Agent 读结构 → 生成固定范围网页，减少口头描述失真",where:"MCP 服务；设计在 Figma；推理在远程 Agent；布局 JSON 作交接",status:"源码或文档可见",cmd:"npx figma-developer-mcp --help  # 通过：能打印帮助且配置 FIGMA_API_KEY 后拉到一帧节点信息"},
  {rank:3,name:"All-Hands-AI/OpenHands",url:"https://github.com/All-Hands-AI/OpenHands",sha:"fe69a36",date:"2026-12-16",stars:95685,score:90,fit:36,collab:28,track:17,maint:9,mech:"端到端软件工程 Agent：读仓库、改文件、跑命令、开 PR",borrow:"用同一脱敏 Brief 让 Agent 搭作品集站骨架，人只冻结范围与验收",where:"本地 Docker/远程沙箱；多模型路由；工作区文件为存储；轨迹可回放",status:"源码或文档可见",cmd:"git clone https://github.com/All-Hands-AI/OpenHands && cd OpenHands && make build && make run  # 通过：UI 能下发「生成单页作品集」任务并看到文件变更"},
  {rank:4,name:"Aider-AI/aider",url:"https://github.com/Aider-AI/aider",sha:"5dc9490",date:"2026-05-22",stars:50486,score:87,fit:34,collab:27,track:16,maint:10,mech:"终端结对编程 Agent，Git 友好的增量改码",borrow:"范围冻结后用 Aider 按验收清单逐项改页，commit 即检查点",where:"本地终端；远程 LLM；仓库即状态；/voice 与 lint 可接",status:"源码或文档可见",cmd:"pip install aider-chat && aider --message 'Add a portfolio case-study section with sticky nav'  # 通过：生成 diff 且测试页可点"},
  {rank:5,name:"langgenius/dify",url:"https://github.com/langgenius/dify",sha:"0c286b8",date:"2026-12-16",stars:163162,score:86,fit:33,collab:28,track:16,maint:9,mech:"可视化 Agent/工作流 + RAG + 工具调用",borrow:"把「收素材→范围冻结→IA→生成→a11y」做成可观测流水线",where:"自托管；远程/本地模型；节点状态持久化；人工审核节点",status:"源码或文档可见",cmd:"cd dify/docker && cp .env.example .env && docker compose up -d  # 通过：工作室能跑通一条作品集 Brief 工作流"},
  {rank:6,name:"grab/cursor-talk-to-figma-mcp",url:"https://github.com/grab/cursor-talk-to-figma-mcp",sha:"ddd90f3",date:"2026-07-26",stars:7168,score:85,fit:35,collab:27,track:14,maint:9,mech:"Cursor ↔ Figma 双向 MCP（读写节点、填充、分区）",borrow:"客户确认 Figma 结构后，再导出为半标品网页，减少返工争论",where:"MCP + Figma 插件；Agent 在 IDE；设计源在 Figma 文件",status:"源码或文档可见",cmd:"git clone https://github.com/grab/cursor-talk-to-figma-mcp && npm i && npm run build  # 通过：插件连上后 list 到当前页节点"},
  {rank:7,name:"langchain-ai/langgraph",url:"https://github.com/langchain-ai/langgraph",sha:"7e673f6",date:"2026-12-16",stars:46399,score:84,fit:31,collab:27,track:18,maint:8,mech:"有状态图 Agent，可中断/恢复/人在回路",borrow:"检查点=范围冻结与客户确认门；超时可从节点恢复",where:"Python 库嵌本地客户端；checkpointer 存状态；远程/本地模型",status:"源码或文档可见",cmd:"pip install -U langgraph && python -c 'import langgraph; print(langgraph.__version__)'  # 通过：打印版本"},
  {rank:8,name:"n8n-io/n8n",url:"https://github.com/n8n-io/n8n",sha:"6797a15",date:"2026-12-16",stars:214349,score:83,fit:30,collab:28,track:17,maint:8,mech:"自动化工作流 + AI 节点 + 错误重试/人工审批",borrow:"素材收集表单→生成任务→部署 webhook 串成售后边界",where:"自托管；Ollama/云端 LLM；执行日志在 n8n",status:"源码或文档可见",cmd:"npx n8n  # 通过：导入含表单+AI 节点流程并成功执行一次"},
  {rank:9,name:"microsoft/playwright",url:"https://github.com/microsoft/playwright",sha:"63ea496",date:"2026-12-16",stars:102671,score:82,fit:32,collab:22,track:18,maint:10,mech:"多浏览器 E2E，可挂 axe 做可访问性与移动视口回归",borrow:"把交付验收写成可重复脚本：点击路径 + 375px + a11y",where:"本地 CI/开发机；无模型调度；产物为报告与截图",status:"源码或文档可见",cmd:"npm init playwright@latest && npx playwright test  # 通过：样例测试绿"},
  {rank:10,name:"storybookjs/storybook",url:"https://github.com/storybookjs/storybook",sha:"046e175",date:"2026-12-16",stars:91975,score:81,fit:33,collab:20,track:17,maint:11,mech:"组件级可点击工作坊，适合交互原型与评审",borrow:"案例组件用 Story 演示状态切换，客户点选验收而非口头",where:"本地/Chromatic；无强制 LLM；故事文件即规格",status:"源码或文档可见",cmd:"npm create storybook@latest  # 通过：浏览器打开 Storybook 并能切换一个按钮状态"},
  {rank:11,name:"withastro/astro",url:"https://github.com/withastro/astro",sha:"c9851a2",date:"2026-12-16",stars:64641,score:79,fit:30,collab:22,track:15,maint:12,mech:"内容驱动静态站点框架，作品集交付默认 SSG",borrow:"半标品默认导出静态页，部署成本低、售后边界清晰",where:"本地构建；可接远程 CMS；产物在 dist 目录（交付可改名 site-out）",status:"源码或文档可见",cmd:"npm create astro@latest  # 通过：astro build 成功并本地 preview"},
  {rank:12,name:"promptfoo/promptfoo",url:"https://github.com/promptfoo/promptfoo",sha:"deffcca",date:"2026-12-16",stars:28506,score:78,fit:28,collab:25,track:16,maint:9,mech:"Prompt/Agent Eval 与回归，把主观「好看」变成可跑断言",borrow:"为 IA/文案/结构生成建立黄金样本与失败用例",where:"本地 CLI；多模型对比；结果 JSON/HTML",status:"源码或文档可见",cmd:"npx promptfoo@latest init && npx promptfoo@latest eval  # 通过：产出 eval 报告"},
  {rank:13,name:"dequelabs/axe-core",url:"https://github.com/dequelabs/axe-core",sha:"2c38c3e",date:"2026-12-15",stars:8030,score:77,fit:30,collab:18,track:18,maint:11,mech:"业界标准可访问性规则引擎",borrow:"交付前自动跑 critical/serious 零阻断",where:"嵌入 Playwright/Jest；规则包本地；报告 JSON",status:"源码或文档可见",cmd:"npm i axe-core && node -e \"const axe=require('axe-core');console.log(axe.version)\"  # 通过：打印版本"},
  {rank:14,name:"moazbuilds/CodeMachine-CLI",url:"https://github.com/moazbuilds/CodeMachine-CLI",sha:"572def6",date:"2026-02-25",stars:2521,score:75,fit:29,collab:26,track:13,maint:7,mech:"编排多种编码 Agent 成可重复工作流",borrow:"把范围冻结后的实现步骤固化成可复跑流水线",where:"本地 CLI；调度多 Agent；日志在工作目录",status:"源码或文档可见",cmd:"git clone https://github.com/moazbuilds/CodeMachine-CLI && cd CodeMachine-CLI && npm i && npm start  # 通过：能列出工作流模板"},
  {rank:15,name:"browser-use/browser-use",url:"https://github.com/browser-use/browser-use",sha:"b9e1469",date:"2026-12-12",stars:123684,score:74,fit:27,collab:25,track:14,maint:8,mech:"浏览器操控 Agent，适合交付后冒烟与竞品点选",borrow:"用同一验收脚本让 Agent 点完整条求职作品集路径",where:"本地 Python；远程 LLM 控浏览器；轨迹可存",status:"源码或文档可见",cmd:"pip install browser-use && playwright install  # 通过：示例脚本打开页面并点击导航"},
  {rank:16,name:"windmill-labs/windmill",url:"https://github.com/windmill-labs/windmill",sha:"2529ce5",date:"2026-12-16",stars:19124,score:73,fit:26,collab:27,track:14,maint:6,mech:"代码优先工作流 + 内部应用，可做接单后台",borrow:"询价表单、范围确认、交付清单自动化",where:"自托管；脚本/流；权限与审计",status:"源码或文档可见",cmd:"curl https://docs.windmill.dev | head  # 通过：按官方 docker compose 起服务并跑 Hello 脚本"},
  {rank:17,name:"triggerdotdev/trigger.dev",url:"https://github.com/triggerdotdev/trigger.dev",sha:"33ff850",date:"2026-12-16",stars:16962,score:72,fit:24,collab:26,track:16,maint:6,mech:"耐久任务与长流程，适合生成/部署异步化",borrow:"大素材生成任务可恢复，避免超时整单作废",where:"云端/自托管；任务状态机；webhook 交接",status:"源码或文档可见",cmd:"npx trigger.dev@latest init  # 通过：本地 dev 能触发一次任务"},
  {rank:18,name:"RyanFitzgerald/devportfolio",url:"https://github.com/RyanFitzgerald/devportfolio",sha:"852d650",date:"2025-07-26",stars:5009,score:70,fit:34,collab:15,track:10,maint:11,mech:"Astro+Tailwind 极简作品集模板，半标品基线",borrow:"作为套餐 A 的默认骨架，减少从零设计",where:"静态模板；无 Agent；内容在 Markdown/配置",status:"源码或文档可见",cmd:"git clone https://github.com/RyanFitzgerald/devportfolio && npm i && npm run dev  # 通过：本地预览作品集首页"},
];

const MODULES = [
  {id:"home", label:"首页 / 关于 / 联系", days:0.5, price:0, base:true},
  {id:"cases", label:"案例页（每页）", days:0.6, price:180, unit:true, min:1, max:5, def:3},
  {id:"proto", label:"可点击交互原型（状态切换）", days:1.2, price:420, def:true},
  {id:"mobile", label:"移动端适配自检（375/768）", days:0.4, price:120, def:true},
  {id:"a11y", label:"可访问性基础自检（axe critical=0）", days:0.3, price:90, def:true},
  {id:"pages", label:"GitHub Pages 部署", days:0.3, price:80, def:true},
  {id:"domain", label:"自定义域部署（加价）", days:0.4, price:150, def:false},
  {id:"rush", label:"加急 48h（加价）", days:0, price:260, def:false},
];

function $(sel, root=document){return root.querySelector(sel)}
function $all(sel, root=document){return [...root.querySelectorAll(sel)]}

function money(n){return "¥" + n.toLocaleString("zh-CN")}

function renderCalc(){
  const box = $("#calc-controls");
  if(!box) return;
  box.innerHTML = MODULES.map(m => {
    if(m.unit){
      return `<label><span>${m.label}</span><input type="number" min="${m.min}" max="${m.max}" value="${m.def}" data-id="${m.id}"></label>`;
    }
    const checked = (m.base || m.def) ? "checked" : "";
    const disabled = m.base ? "disabled" : "";
    return `<label><span>${m.label}${m.base?"（必含）":""}</span><input type="checkbox" data-id="${m.id}" ${checked} ${disabled}></label>`;
  }).join("");
  box.addEventListener("input", updateCalc);
  updateCalc();
}

function updateCalc(){
  const selected = [];
  let days = 1.0; // kickoff + freeze
  let price = 680; // base package skeleton
  for(const m of MODULES){
    const el = document.querySelector(`[data-id="${m.id}"]`);
    if(!el) continue;
    if(m.unit){
      const n = Math.max(m.min, Math.min(m.max, Number(el.value)||m.min));
      selected.push(`${m.label} × ${n}`);
      days += m.days * n;
      price += m.price * n;
    } else if(el.checked){
      selected.push(m.label);
      days += m.days;
      price += m.price;
    }
  }
  const revs = 2;
  $("#calc-list").innerHTML = selected.map(s=>`<li>${s}</li>`).join("");
  $("#calc-price").textContent = money(price) + "（建议值，非已验证成交价）";
  $("#calc-days").textContent = `建议工期 ${days.toFixed(1)} 人日 · 含 ${revs} 轮范围内修改`;
  $("#calc-boundary").innerHTML = `<strong>防返工边界（冻结后生效）</strong><br>
  不含：无限改视觉风格、全栈后台、SEO 排名承诺、未授权素材精修、超出勾选页数的新案例。<br>
  超出修改：按 ¥120/次 或另开增补单。验收：可点击主路径 + 移动端关键页 + axe critical=0。`;
}

function renderRepos(){
  const tb = $("#repo-tbody");
  if(!tb) return;
  tb.innerHTML = REPOS.map(r => `
    <tr>
      <td><strong>#${r.rank}</strong><div class="visually-quiet">${r.score}分</div></td>
      <td><a href="${r.url}" target="_blank" rel="noopener">${r.name}</a><div class="visually-quiet">@${r.sha} · ${r.date}</div></td>
      <td>★${r.stars.toLocaleString()}</td>
      <td>
        <div class="score-row"><span>业务</span><div class="bar"><i style="width:${r.fit/40*100}%"></i></div><span>${r.fit}</span></div>
        <div class="score-row"><span>协同</span><div class="bar"><i style="width:${r.collab/30*100}%"></i></div><span>${r.collab}</span></div>
        <div class="score-row"><span>追踪</span><div class="bar"><i style="width:${r.track/20*100}%"></i></div><span>${r.track}</span></div>
        <div class="score-row"><span>维护</span><div class="bar"><i style="width:${r.maint/10*100}%"></i></div><span>${r.maint}</span></div>
      </td>
      <td>${r.mech}</td>
      <td><span class="tag warn">${r.status}</span></td>
      <td><button class="tab" data-repo="${r.rank}">结构图</button></td>
    </tr>`).join("");
  tb.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-repo]");
    if(!btn) return;
    const r = REPOS.find(x => String(x.rank)===btn.dataset.repo);
    if(!r) return;
    showRepoDetail(r);
  });
  showRepoDetail(REPOS[0]);
}

function showRepoDetail(r){
  const el = $("#repo-detail");
  if(!el) return;
  el.innerHTML = `
    <div class="repo-item">
      <div class="rank">#${r.rank}</div>
      <div>
        <h4 style="margin:0 0 6px"><a href="${r.url}" target="_blank" rel="noopener">${r.name}</a></h4>
        <p class="sub" style="margin:0 0 8px">可借用：${r.borrow}</p>
        <p class="sub" style="margin:0 0 8px">位置：${r.where}</p>
        <div class="diagram-frame"><object data="diagrams/repo-${String(r.rank).padStart(2,"0")}.svg" type="image/svg+xml">结构图</object></div>
        <pre style="margin-top:10px">${r.cmd}</pre>
      </div>
    </div>`;
}

function bindBranches(){
  $all(".branch-tabs .tab").forEach(tab => {
    tab.addEventListener("click", () => {
      $all(".branch-tabs .tab").forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      const id = tab.dataset.branch;
      $all(".branch-panel").forEach(p => p.classList.toggle("active", p.id === id));
    });
  });
}

function loadAssets(){
  const map = {
    "img-hero": "hero-desk",
    "img-scope": "scope-cards",
    "img-delivery": "delivery-pipeline",
  };
  for(const [id,key] of Object.entries(map)){
    const img = document.getElementById(id);
    if(img && window.ASSET_DATA && window.ASSET_DATA[key]) img.src = window.ASSET_DATA[key];
    else if(img) img.src = `assets/${key}-sm.jpg`;
  }
}

document.addEventListener("DOMContentLoaded", () => {
  loadAssets();
  renderCalc();
  renderRepos();
  bindBranches();
});
