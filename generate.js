#!/usr/bin/env node
/**
 * 知识库工作台 · 发布管道生成脚本
 * 功能：扫描 Obsidian 知识库两个专题 → 生成 data.js + 页面数据
 * 用法：node generate.js [--out 输出目录]
 * 输出：index.html（页面模板读取 data.js）、data.js（动态数据）
 *
 * 数据流（单向，只读 Obsidian）：
 *   Obsidian（正式来源，只读） → 本脚本编译 → 静态站点 → push GitHub → Pages 部署 → 手机访问
 */
const fs = require('fs');
const path = require('path');

// ========== 配置 ==========
const VAULT = '/Users/xucheng/Documents/c 徐的知识库';
const TOPICS = [
  { key: 'agent',     name: 'AI Agent工程知识',        dir: '40_专题知识库/AI Agent工程知识',              icon: '🤖', color: 'agent', v3group: 'core', recursive: true },
  { key: 'enterprise', name: '企业AI与智能体商业化',    dir: '40_专题知识库/企业AI与智能体商业化',          icon: '🏢', color: 'enterprise', v3group: 'core', recursive: true },
  { key: 'infrastructure', name: 'AI产业链与数字基础设施', dir: '40_专题知识库/AI产业链与数字基础设施', icon: '⚡', color: 'enterprise', v3group: 'core', recursive: true },
  { key: 'pipeline', name: '知识流水线',              dir: '70_知识流水线',                    icon: '📚', color: 'pipeline', v3group: 'pipeline', recursive: true },
  // 2026-09-08 白名单扩容：学习向 / 方法论向内容全部纳入，隐私类（个人健康·出行·车辆·档案·会议记录·全局记忆）保持排除
  { key: 'codex',      name: 'Codex 工作区',            dir: '90_系统与协作/Codex工作区',                  icon: '🛠', color: 'agent', v3group: 'system', recursive: true },
  { key: 'harness',    name: 'DeepSeek Harness 项目',   dir: '20_工作与项目/DeepSeek Harness项目',          icon: '🧪', color: 'agent', v3group: 'project', recursive: true },
  { key: 'multiagent', name: '多智能体协作',            dir: '20_工作与项目/多智能体协作任务',              icon: '🕸', color: 'agent', v3group: 'project', recursive: true },
  { key: 'taskboard',  name: '任务面板与知识库',        dir: '90_系统与协作/任务面板与知识库',              icon: '🧭', color: 'pipeline', v3group: 'system', recursive: true },
  { key: 'gov',        name: '政府资源配置与政策落地',  dir: '40_专题知识库/政府资源配置与政策落地机制',    icon: '🏛', color: 'enterprise', v3group: 'core', recursive: true },
  { key: 'bio',        name: '生物医疗与生物医药',      dir: '40_专题知识库/生物医疗与生物医药',            icon: '🧬', color: 'enterprise', v3group: 'core', recursive: true },
  { key: 'lowalt',     name: '低空经济',                dir: '40_专题知识库/低空经济',                      icon: '🛫', color: 'enterprise', v3group: 'core', recursive: true },
  { key: 'law',        name: '法律',                    dir: '40_专题知识库/法律',                          icon: '⚖️', color: 'enterprise', v3group: 'core', recursive: true },
  // { key: 'growth',     name: '个人能力提升',            dir: '10_个人生活与个人管理/个人能力提升',                  icon: '🌱', color: 'pipeline', group: 'ext', recursive: true },
  { key: 'notes',      name: '徐总每日随记',            dir: '10_个人生活与个人管理/徐总每日随记',                  icon: '📝', color: 'pipeline', v3group: 'personal', recursive: true },
  { key: 'doubao',     name: '豆包工作区',              dir: '90_系统与协作/豆包工作区',                    icon: '🫘', color: 'agent', v3group: 'system', recursive: true },
  { key: 'codexmisc',  name: 'Codex',                   dir: '40_专题知识库/Codex',                         icon: '📦', color: 'agent', v3group: 'core', recursive: true },
  { key: 'aitools',    name: 'AI 工具操作手册',         dir: '50_资产库/AI工具与自动化资产',        icon: '📖', color: 'agent', v3group: 'asset', recursive: true },
  { key: 'myinsights', name: '我的洞察',                  dir: '60_问题与洞察/我的洞察',                        icon: '💡', color: 'pipeline', v3group: 'question', recursive: true },
];
const DAILY_DIR = path.join(VAULT, '70_知识流水线', '每日学习整理');
const WEEKLY_DIR = path.join(VAULT, '70_知识流水线', '每周知识复盘');
const QUESTION_DIR = path.join(VAULT, '60_问题与洞察', '徐总问题专题库');
const OUT_DIR = process.argv.includes('--out')
  ? process.argv[process.argv.indexOf('--out') + 1]
  : '/Users/xucheng/Documents/知识库工作台-publish';
const AI_TRENDS_LOCAL_URL = 'http://192.168.31.27:8788/dashboard.html';

// 排除敏感/非精选文件（白名单策略：只发布学习向内容，跳过备份、内部维护页）
// 注意：/原始资料/ 已移出排除列表——原始资料随各 TOPIC 的「原始资料」子目录（及根目录同名文件）
// 一并发布（见 build() 中 rawMatDir 扫描）；如需重新屏蔽，把 /原始资料/ 加回此数组即可。
// 2026-09-07 补充：递归扫描时跳过系统/备份/记忆等内部目录，避免污染发布内容。
// 2026-09-08 补充：添加白名单，重要的"知识卡调用日志"等文件即使命中排除模式也强制发布。
const WHITELIST_PATTERNS = [
  /知识卡调用日志/, /候选知识卡/, /知识卡片与Agent调用标准/,
];
const EXCLUDE_PATTERNS = [
  /资料池/, /蒸馏笔记/, /研究问题/, /健康身体/,
  /\.bak/, /\.tmp/, /nohup/, /日志/, /全局记忆/, /^\./,
  /\.maintenance-backups/, /\.workbuddy/, /\.trash/, /\.obsidian/,
  /_archive/, /存档/, /archive/, /旧版/, /_bak/,
];
// 白名单优先：命中白名单的文件即使命中排除模式也强制发布
function isExcluded(name) {
  if (WHITELIST_PATTERNS.some(p => p.test(name))) return false;
  return EXCLUDE_PATTERNS.some(p => p.test(name));
}
// 目录级硬排除：递归扫描时若命中则不进入该目录（.maintenance-backups/.workbuddy/.trash 等）
const EXCLUDE_DIRS = ['.maintenance-backups', '.workbuddy', '.trash', '.obsidian', 'archive', '_archive', '存档', '_bak'];

// ========== 工具函数 ==========
function readMDFiles(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true })
    .filter(e => e.isFile() && e.name.endsWith('.md'))
    .filter(e => !isExcluded(e.name))
    .map(e => path.join(dir, e.name));
}

function readMDFilesRecursive(dir) {
  if (!fs.existsSync(dir)) return [];
  const out = [];
  fs.readdirSync(dir, { withFileTypes: true }).forEach(e => {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) {
      // 跳过排除目录（备份/记忆/回收站等内部目录不进发布）
      if (EXCLUDE_DIRS.indexOf(e.name) >= 0) return;
      if (/^\./.test(e.name)) return;
      out.push(...readMDFilesRecursive(full));
    }
    else if (e.isFile() && e.name.endsWith('.md') && !isExcluded(full)) out.push(full);
  });
  return out;
}

function frontmatterValue(raw, key) {
  const fmMatch = raw.match(/^---\n([\s\S]*?)\n---/);
  if (!fmMatch) return '';
  const match = fmMatch[1].match(new RegExp('^' + key + ':\\s*(.+)$', 'm'));
  return match ? match[1].trim().replace(/^["']|["']$/g, '') : '';
}

/* 发布脱敏：正文与摘要中的 API Key / Token 一律打码。
   白名单扩容后纳入了 Harness、Codex 工作区等工程笔记，里面出现真实密钥，
   静态站是公开的，必须在编译阶段清掉（Obsidian 原文不动）。 */
function sanitizeSecrets(text) {
  if (!text) return text;
  let out = String(text);
  out = out.replace(/sk-[A-Za-z0-9]{16,}/g, 'sk-***已脱敏***');
  out = out.replace(/Bearer\s+[A-Za-z0-9_\-\.]{20,}/g, 'Bearer ***已脱敏***');
  out = out.replace(/(API_KEY|API_TOKEN|api[_-]?key|apikey|access[_-]?key|ACCESS_KEY|secret|SECRET|password|PASSWORD|token|TOKEN|AK|ak)(["'\s]*[:=]["'\s]*)([A-Za-z0-9_\-]{12,})/g, '$1$2***已脱敏***');
  return out;
}

function sectionText(raw, heading) {
  const lines = raw.split('\n');
  let start = -1;
  let level = 0;
  for (let i = 0; i < lines.length; i++) {
    const match = lines[i].match(/^(#+)\s+(.+)$/);
    if (match && match[2].includes(heading)) {
      start = i + 1;
      level = match[1].length;
      break;
    }
  }
  if (start < 0) return '';
  const out = [];
  for (let i = start; i < lines.length; i++) {
    const match = lines[i].match(/^(#+)\s+(.+)$/);
    if (match && match[1].length <= level) break;
    out.push(lines[i]);
  }
  return out.join('\n').trim();
}

function stripMd(text, maxLen) {
  const clean = (text || '')
    .replace(/^---[\s\S]*?---/m, '')
    .replace(/\[\[([^\]|#]+)(?:#[^\]|]*)?(?:\|[^\]]*)?\]\]/g, '$1')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/[>*_`#|-]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  return maxLen ? clean.slice(0, maxLen) : clean;
}

function injectTvWorkbenchNavigation(html, file) {
  const entryStart = '<!-- AI_FUTURE_TRENDS_ENTRY:START -->';
  const entryEnd = '<!-- AI_FUTURE_TRENDS_ENTRY:END -->';
  const remoteStart = '<!-- TV_REMOTE_NAV:START -->';
  const remoteEnd = '<!-- TV_REMOTE_NAV:END -->';
  const linkPattern = /<a href="my-insights\.html"[\s\S]*?<\/a>/i;
  const mobile = file === 'mobile.html';
  const entryStyle = mobile
    ? 'display:flex;align-items:center;justify-content:center;margin:0 3px;padding:10px 16px;background:linear-gradient(135deg,#1463d8,#12b7d4,#6b75ff);color:#fff;border-radius:20px;text-decoration:none;font-size:13px;font-weight:700;box-shadow:0 4px 16px rgba(36,132,224,0.34);white-space:nowrap;'
    : 'display:flex;align-items:center;justify-content:center;margin:0 4px;padding:12px 20px;background:linear-gradient(135deg,#1463d8,#12b7d4,#6b75ff);color:#fff;border-radius:24px;text-decoration:none;font-size:14px;font-weight:700;box-shadow:0 4px 20px rgba(36,132,224,0.34);white-space:nowrap;';

  html = html.replace(/<!-- AI_FUTURE_TRENDS_ENTRY:START -->[\s\S]*?<!-- AI_FUTURE_TRENDS_ENTRY:END -->/g, '');
  html = html.replace(/<!-- TV_REMOTE_NAV:START -->[\s\S]*?<!-- TV_REMOTE_NAV:END -->/g, '');

  if (file === 'index.html' || file === 'mobile.html') {
    if (!linkPattern.test(html)) throw new Error('Cannot find the My Insights home shortcut in ' + file);
    const entry = entryStart + '\n'
      + '<a class="ai-future-trends-entry" href="' + AI_TRENDS_LOCAL_URL + '" style="' + entryStyle + '" title="电视与 Mac 需连接同一家庭网络" aria-label="打开 AI 未来发展趋势工作台">📡 AI 未来发展趋势</a>\n'
      + entryEnd;
    html = html.replace(linkPattern, match => match + '\n' + entry);
  }

  const tvRemoteScript = `(function () {
  'use strict';
  if (!/(?:^|[?&])tv=1(?:&|$)/.test(window.location.search)) return;
  var selector = '[onclick],button,a[href],input,[role="button"]';
  var current = null;
  var style = document.createElement('style');
  style.textContent = '.tv-focus{outline:4px solid #1463d8!important;outline-offset:3px!important;box-shadow:0 0 0 7px rgba(20,99,216,.2)!important;position:relative;z-index:999!important}';
  document.head.appendChild(style);
  function addTvQuery(link) {
    var href = link.getAttribute('href') || '';
    var route = href.split('?')[0].split('#')[0];
    if (/^(index|mobile|my-insights|knowledge-discovery)\\.html$/.test(route) || route === '${AI_TRENDS_LOCAL_URL}') {
      if (!/(?:^|[?&])tv=1(?:&|$)/.test(href)) {
        var hashAt = href.indexOf('#');
        var hash = hashAt < 0 ? '' : href.substring(hashAt);
        var base = hashAt < 0 ? href : href.substring(0, hashAt);
        link.setAttribute('href', base + (base.indexOf('?') < 0 ? '?' : '&') + 'tv=1' + hash);
      }
    }
  }
  var anchors = document.querySelectorAll('a[href]');
  for (var a = 0; a < anchors.length; a++) addTvQuery(anchors[a]);
  function candidates() {
    var all = document.querySelectorAll(selector), result = [];
    for (var i = 0; i < all.length; i++) {
      var element = all[i], rect = element.getBoundingClientRect(), css = window.getComputedStyle(element);
      if (rect.width > 12 && rect.height > 12 && css.display !== 'none' && css.visibility !== 'hidden' && !element.disabled) result.push(element);
    }
    return result;
  }
  function choose(next) {
    if (!next) return;
    if (current) current.classList.remove('tv-focus');
    current = next;
    current.classList.add('tv-focus');
    if (document.activeElement && /^(INPUT|TEXTAREA)$/.test(document.activeElement.tagName) && document.activeElement !== current) document.activeElement.blur();
    try { current.scrollIntoView({block:'nearest',inline:'nearest'}); } catch (ignore) { current.scrollIntoView(false); }
  }
  function move(direction) {
    var options = candidates();
    if (!options.length) return;
    if (!current || !document.documentElement.contains(current)) { choose(options[0]); return; }
    var rect = current.getBoundingClientRect(), cx = rect.left + rect.width / 2, cy = rect.top + rect.height / 2;
    var best = null, score = Infinity;
    for (var i = 0; i < options.length; i++) {
      var element = options[i];
      if (element === current || element.contains(current) || current.contains(element)) continue;
      var r = element.getBoundingClientRect(), dx = r.left + r.width / 2 - cx, dy = r.top + r.height / 2 - cy;
      var primary = direction === 'down' ? dy : direction === 'up' ? -dy : direction === 'right' ? dx : -dx;
      var cross = direction === 'down' || direction === 'up' ? Math.abs(dx) : Math.abs(dy);
      if (primary < 5) continue;
      var nextScore = primary + cross * 2.5;
      if (nextScore < score) { score = nextScore; best = element; }
    }
    if (best) choose(best); else window.scrollBy(0, direction === 'down' ? 260 : direction === 'up' ? -260 : 0);
  }
  document.addEventListener('keydown', function (event) {
    var code = event.keyCode, active = document.activeElement;
    if (active && /^(INPUT|TEXTAREA)$/.test(active.tagName) && active === current && code !== 27) return;
    var direction = {37:'left',38:'up',39:'right',40:'down'}[code];
    if (direction) { event.preventDefault(); event.stopPropagation(); move(direction); }
    else if ((code === 13 || code === 23 || code === 66) && current && document.documentElement.contains(current)) {
      event.preventDefault(); event.stopPropagation();
      var selected = current; current = null; selected.classList.remove('tv-focus'); selected.click();
    }
  }, true);
  window.setTimeout(function () {
    var list = candidates();
    if (!list.length) return;
    choose(document.querySelector('.ai-future-trends-entry') || list[0]);
  }, 1200);
}());`;

  if (!/<script[^>]+src="tv-remote\.js/.test(html) && !html.includes('AI_FUTURE_TRENDS_TV_REMOTE')) {
    const remoteBlock = remoteStart + '\n<script id="AI_FUTURE_TRENDS_TV_REMOTE">\n' + tvRemoteScript + '\n</script>\n' + remoteEnd;
    html = html.replace(/<\/body>/i, remoteBlock + '\n</body>');
  }

  return html;
}

function updateAssetVersions(outDir, version) {
  ['index.html', 'mobile.html', 'my-insights.html', 'knowledge-discovery.html'].forEach(file => {
    const full = path.join(outDir, file);
    if (!fs.existsSync(full)) return;
    let html = injectTvWorkbenchNavigation(fs.readFileSync(full, 'utf-8'), file);
    if (file === 'index.html' || file === 'mobile.html') {
      const oldReviewHeading = "['wechat', '星标公众号 · 全量待评（伊森只梳理，Codex 判定）']";
      const newReviewHeading = "['wechat', '星标公众号 · 全量梳理（伊森只梳理，Codex 判定）']";
      if (html.includes(oldReviewHeading)) html = html.replace(oldReviewHeading, newReviewHeading);

      const oldReviewHint = '星标公众号的文章全部列出、不做淘汰（判定权在 Codex）；扩展渠道仍只显示过筛后的重要篇。点「原文」看全文，要入库直接说编号。';
      const newReviewHint = "星标公众号全部列出；伊森只梳理不淘汰，Codex负责最终判定。当前待 Codex 评 ' + (stat.wechatPendingReview || 0) + ' 篇。扩展渠道仍只显示过筛后的重要篇。点「原文」看全文，要入库直接说编号。";
      if (html.includes(oldReviewHint)) html = html.replace(oldReviewHint, newReviewHint);

      html = html
        .replace(/<script src="data\.js(?:\?v=[^"]*)?"><\/script>/, `<script src="data.js?v=${version}"></script>`)
        .replace(/<script src="docs\.js(?:\?v=[^"]*)?" defer><\/script>/, `<script src="docs.js?v=${version}" defer></script>`);
    }
    fs.writeFileSync(full, html, 'utf-8');
  });
}

function updateNavigationOnly() {
  try {
    const version = new Date().toISOString().replace(/\D/g, '').slice(0, 12);
    updateAssetVersions(OUT_DIR, version);
    console.log('✅ 工作台导航与电视遥控支持已生成:', OUT_DIR);
  } catch (err) {
    console.error('❌ 工作台导航生成失败:', err.message);
    process.exit(1);
  }
}

function parseMD(filePath) {
  const raw = fs.readFileSync(filePath, 'utf-8');
  const rel = path.relative(VAULT, filePath).replace(/\\/g, '/');

  // frontmatter
  let title = '', updated = '';
  const fmMatch = raw.match(/^---\n([\s\S]*?)\n---/);
  let fmUpdated = null;
  let fmUpdatedTime = null;
  if (fmMatch) {
    const fm = fmMatch[1];
    const t = fm.match(/^title:\s*(.+)$/m);
    const u = fm.match(/^updated:\s*(.+)$/m);
    const c = fm.match(/^created:\s*(.+)$/m);
    if (t) title = t[1].trim().replace(/["']/g, '');
    if (u) {
      const val = u[1].trim();
      const dt = val.match(/(\d{4})-(\d{2})-(\d{2})(?:[ T]+(\d{2}):(\d{2}))?/);
      if (dt) {
        fmUpdated = dt[1] + '-' + dt[2] + '-' + dt[3];
        if (dt[4] && dt[5]) fmUpdatedTime = fmUpdated + ' ' + dt[4] + ':' + dt[5];
      }
    }
    if (!fmUpdated && c) {
      const val = c[1].trim();
      const dt = val.match(/(\d{4})-(\d{2})-(\d{2})/);
      if (dt) fmUpdated = dt[1] + '-' + dt[2] + '-' + dt[3];
    }
  }
  if (!title) {
    const h1 = raw.match(/^#\s+(.+)$/m);
    if (h1) title = h1[1].trim();
  }
  if (!title) title = path.basename(filePath, '.md');

  // 从文件名提取日期（如 2026-06-01.md、2026-09-10｜多智能体工作记录.md）
  const basename = path.basename(filePath, '.md');
  const fnMatch = basename.match(/(\d{4})[-_]?(\d{2})[-_]?(\d{2})/);
  const filenameDate = fnMatch ? fnMatch[1] + '-' + fnMatch[2] + '-' + fnMatch[3] : null;

  // 文件实际修改时间（mtime，文件移动会改变，仅作为最后兜底）
  const stat = fs.statSync(filePath);
  const mt = stat.mtime;
  const mtimeDate = mt.getFullYear() + '-' +
    String(mt.getMonth() + 1).padStart(2, '0') + '-' +
    String(mt.getDate()).padStart(2, '0');
  const mtimeFull = mtimeDate + ' ' +
    String(mt.getHours()).padStart(2, '0') + ':' +
    String(mt.getMinutes()).padStart(2, '0');

  // 优先级：frontmatter updated（带时分）→ 文件 mtime（真正的最后修改时间）
  // updatedTime 反映真正的内容修改时间，用户修改内容后会立即更新并排在最近更新最前面
  // 不再用文件名日期（那是内容的日期，不是修改时间，且时分固定为 00:00 不准确）
  const updatedTime = fmUpdatedTime || mtimeFull;
  updated = updatedTime.slice(0, 10);

  // 正文（去掉 frontmatter）
  const body = fmMatch ? raw.slice(fmMatch[0].length) : raw;

  // 链接 [[...]] 与反向链接
  const links = [];
  const linkRe = /\[\[([^\]|#]+)(?:#[^\]|]*)?(?:\|[^\]]*)?\]\]/g;
  let m;
  while ((m = linkRe.exec(body)) !== null) {
    const target = m[1].trim();
    if (target && !links.includes(target)) links.push(target);
  }

  // 摘要（取正文首个非空段落，去 MD 符号）
  const cleanBody = sanitizeSecrets(body).replace(/^---[\s\S]*?---/m, '').trim();
  const para = cleanBody.split(/\n+/).find(l => l.trim() && !l.trim().startsWith('#') && !l.trim().startsWith('>') && !l.trim().startsWith('|'));
  const desc = para
    ? para.replace(/\[\[([^\]|#]+)(?:#[^\]|]*)?(?:\|[^\]]*)?\]\]/g, '$1').replace(/[*_`#]/g, '').trim().slice(0, 90)
    : '';

  // 完整正文（MD → HTML，先脱敏）
  // 原始资料（/原始资料/）走「正文置顶 + 采集档案折叠」阅读优先视图；其余笔记保持原样
  const contentHtml = /原始资料/.test(rel) ? buildRawReaderHtml(body, rel) : mdToHtml(sanitizeSecrets(body));

  // 字数
  const wordCount = cleanBody.replace(/\s/g, '').length;

  return { path: rel, title, updated, updatedTime, links, desc, wordCount, contentHtml };
}

/**
 * 轻量 MD → HTML 转换器
 * 支持：#/##/### 标题、- 列表、> 引用、``` 代码块、表格、**加粗**、[[wiki链接]]、水平线
 */
function mdToHtml(md) {
  if (!md) return '';
  // 2026-08-12 修复：原写法再次执行 /^---[\s\S]*?---/m 删除 frontmatter，但调用方传入的 md
  // 都已去掉 frontmatter（parseFile 的 body、sectionText 的节内容），导致正文第一个 --- 到
  // 第二个 --- 之间的首节被整节误删（KNOWLEDGEPIP-88）。去掉二次 strip，正文 --- 交由下方
  // 水平线分支正常渲染为 <hr>。
  let text = md.trim();
  // 移除 YAML 之后的空行前导
  let html = '';
  let inCode = false;
  let inList = false;
  let inTable = false;
  const lines = text.split('\n');
  const esc = (s) => s
    .replace(/\uFFFD+/g, '?') // 源文件损坏字符 → 占位
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    // wiki 链接 → 纯文本
    .replace(/\[\[([^\]|#]+)(?:#[^\]|]*)?(?:\|[^\]]*)?\]\]/g, '$1')
    // 加粗
    .replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>')
    .replace(/__([^_]+)__/g, '<b>$1</b>')
    // 行内代码
    .replace(/`([^`]+)`/g, '<code style="background:#EEF1F8;padding:1px 5px;border-radius:4px;font-size:0.9em;color:#2563EB;">$1</code>');

  for (let i = 0; i < lines.length; i++) {
    let line = lines[i];
    const t = line.trim();

    // 代码块
    if (t.startsWith('```')) {
      if (!inCode) { html += '<pre style="background:#0F1B33;color:#D8E2F5;border-radius:12px;padding:14px;font-size:12.5px;line-height:1.7;overflow-x:auto;margin:14px 0;white-space:pre-wrap;word-break:break-word;">'; inCode = true; }
      else { html += '</pre>'; inCode = false; }
      continue;
    }
    if (inCode) { html += esc(line) + '\n'; continue; }

    // 表格行
    if (t.startsWith('|') && t.endsWith('|')) {
      if (!inTable) { html += '<div style="overflow-x:auto;margin:14px 0;"><table style="width:100%;border-collapse:collapse;font-size:12.5px;"><tbody>'; inTable = true; }
      // 分隔行 |---|---| 跳过
      if (/^\|[\s:|-]+\|$/.test(t) && t.includes('-')) continue;
      const cells = t.replace(/^\||\|$/g, '').split('|').map(c => esc(c.trim()));
      html += '<tr>' + cells.map(c => '<td style="border:1px solid #E3E8F0;padding:6px 10px;color:#47536B;line-height:1.6;">' + c + '</td>').join('') + '</tr>';
      continue;
    }
    if (inTable && !t.startsWith('|')) { html += '</tbody></table></div>'; inTable = false; }

    // 标题
    if (/^###\s/.test(t)) { html += '<h3 style="font-size:15px;font-weight:700;margin:20px 0 8px;color:#1E3A5F;">' + esc(t.replace(/^###\s+/, '')) + '</h3>'; continue; }
    if (/^##\s/.test(t)) { html += '<h2 style="font-size:16px;font-weight:700;margin:22px 0 10px;color:#1E3A5F;">' + esc(t.replace(/^##\s+/, '')) + '</h2>'; continue; }
    if (/^#\s/.test(t)) { html += '<h1 style="font-size:19px;font-weight:800;margin:18px 0 10px;color:#16233B;">' + esc(t.replace(/^#\s+/, '')) + '</h1>'; continue; }

    // 列表
    if (/^[-*]\s/.test(t) || /^\d+\.\s/.test(t)) {
      if (!inList) { html += '<ul style="margin:10px 0 14px;padding-left:20px;">'; inList = true; }
      html += '<li style="font-size:14px;line-height:1.85;color:#47536B;margin-bottom:6px;">' + esc(t.replace(/^[-*]\s+/, '').replace(/^\d+\.\s+/, '')) + '</li>';
      continue;
    }
    if (inList && !/^[-*]\s/.test(t) && !/^\d+\.\s/.test(t)) { html += '</ul>'; inList = false; }

    // 引用
    if (t.startsWith('>')) {
      html += '<blockquote style="background:#EAF1FE;border-left:3px solid #2563EB;border-radius:0 10px 10px 0;padding:12px 14px;margin:14px 0;font-size:13.5px;line-height:1.8;color:#1E3A5F;">' + esc(t.replace(/^>\s*/, '')) + '</blockquote>';
      continue;
    }

    // 水平线
    if (/^(-{3,}|\*{3,})$/.test(t)) { html += '<hr style="border:none;border-top:1px solid #E3E8F0;margin:18px 0;">'; continue; }

    // 空行
    if (!t) continue;

    // 普通段落
    html += '<p style="font-size:14.5px;line-height:1.85;color:#47536B;margin-bottom:12px;">' + esc(t) + '</p>';
  }
  if (inCode) html += '</pre>';
  if (inList) html += '</ul>';
  if (inTable) html += '</tbody></table></div>';
  return html;
}

/**
 * 原始资料（raw）阅读优先视图：
 * 1) 「原始内容 / 通读 / 可读正文」等正文章节整体置顶为主阅读区（含其下 ASR 逐字稿，保证原文完整可见）；
 * 2) 来源、完整性、核心要点、待蒸馏、关联、处理记录等 Agent 采集元数据，收进默认折叠的「采集档案」；
 * 3) 正文顶层 H1 不重复渲染（详情容器已有标题，桌面 / 移动均如此）。
 * 仅用于 /原始资料/ 路径；找不到正文主章节时回退普通 mdToHtml，避免误伤。
 * 样式全部内联，桌面 / 移动共用同一份 contentHtml，无需改 HTML 模板。
 */
// ========== 网页通读稿覆盖（reader-drafts/，仅工作台编译层，不写入 Obsidian） ==========
// 用途：raw 原始资料在网页端优先展示整理后的通顺通读稿（去时间戳、合并口语、分节成文）；
// 原始 ASR 逐字稿与采集元数据仍完整保留在折叠档案中可溯源。Obsidian vault 源文件保持不变。
const READER_DRAFT_DIR = path.join(__dirname, 'reader-drafts');
let _readerDraftsCache = null;

function normDraftPath(p) {
  return String(p || '').trim().replace(/\\/g, '/').replace(/^\.\//, '').replace(/^["']|["']$/g, '');
}

function loadReaderDrafts() {
  const byPath = new Map();
  const byVideo = new Map();
  if (!fs.existsSync(READER_DRAFT_DIR)) return { byPath, byVideo };
  let files = [];
  try {
    files = fs.readdirSync(READER_DRAFT_DIR, { withFileTypes: true })
      .filter(e => e.isFile() && e.name.toLowerCase().endsWith('.md'))
      .map(e => path.join(READER_DRAFT_DIR, e.name));
  } catch (e) {
    console.warn('[reader-drafts] 读取目录失败：', e.message);
    return { byPath, byVideo };
  }
  for (const fp of files) {
    try {
      const raw = fs.readFileSync(fp, 'utf-8');
      const fm = raw.match(/^---\n([\s\S]*?)\n---/);
      const body = fm ? raw.slice(fm[0].length) : raw;
      const meta = fm ? fm[1] : '';
      const get = key => {
        const m = meta.match(new RegExp('^' + key + ':\\s*(.+)$', 'm'));
        return m ? m[1].trim().replace(/^["']|["']$/g, '') : '';
      };
      const draft = {
        file: path.basename(fp),
        rawPath: normDraftPath(get('raw_path')),
        videoId: get('video_id'),
        title: get('title'),
        body
      };
      if (draft.rawPath) byPath.set(draft.rawPath, draft);
      if (draft.videoId) byVideo.set(draft.videoId, draft);
    } catch (e) {
      console.warn('[reader-drafts] 跳过损坏通读稿：', path.basename(fp), e.message);
    }
  }
  return { byPath, byVideo };
}

function getReaderDrafts() {
  if (!_readerDraftsCache) _readerDraftsCache = loadReaderDrafts();
  return _readerDraftsCache;
}

function findReaderDraft(body, rel) {
  const d = getReaderDrafts();
  const key = normDraftPath(rel);
  if (key && d.byPath.has(key)) return d.byPath.get(key);
  // 兜底：从 raw 正文提取视频 ID（source_url 的 /video/<id> 或「视频 ID `...`」字段）
  const vm = String(body || '').match(/video\/(\d{15,})/) || String(body || '').match(/视频\s*ID[`：:\s]+(\d{15,})/);
  if (vm && d.byVideo.has(vm[1])) return d.byVideo.get(vm[1]);
  return null;
}

function buildDraftReaderHtml(draft, originalBody) {
  const draftHtml = mdToHtml(sanitizeSecrets(draft.body));
  // 原始采集全文（含 ASR 时间戳）整体收进折叠档案；去掉与详情容器重复的首个顶层 H1
  const archiveBody = String(originalBody || '').replace(/^#\s+[^\n]*\n/, '');
  const archiveHtml = mdToHtml(sanitizeSecrets(archiveBody));
  const banner = '<div style="margin:0 0 14px;padding:11px 14px;border:1px solid #BFDBFE;background:#EFF6FF;border-radius:12px;font-size:13px;line-height:1.7;color:#1E40AF;">'
    + '📖 <b>网页通读版</b>：已去除时间戳、合并口语并按叙事整理成文；下方折叠区保留完整 ASR 逐字稿与采集档案，可随时溯源。'
    + (draft.title ? '<br><span style="color:#3B5B92;">通读稿：' + draft.title + '</span>' : '')
    + '</div>';
  return '<div class="wb-reader">'
    + '<section class="wb-reader-main" style="margin:0 0 10px;">' + banner + draftHtml + '</section>'
    + '<details class="wb-reader-archive" style="margin:18px 0 8px;border:1px solid #E3E8F0;border-radius:14px;background:#F7F9FC;overflow:hidden;">'
    + '<summary style="cursor:pointer;padding:13px 16px;font-size:14px;font-weight:700;color:#1E3A5F;user-select:none;">📂 原始采集档案（ASR 逐字稿 · 来源 · 要点 · 待蒸馏 · 关联 · 处理记录）</summary>'
    + '<div style="padding:2px 16px 14px;">' + archiveHtml + '</div>'
    + '</details>'
    + '</div>';
}

function buildRawReaderHtml(body, rel) {
  // 优先：工作台本地「网页通读稿」覆盖（reader-drafts/，不写 Obsidian）
  const draft = findReaderDraft(body, rel);
  if (draft) return buildDraftReaderHtml(draft, body);

  const clean = sanitizeSecrets(body);
  const lines = clean.split('\n');
  const preamble = [];
  const sections = [];
  let cur = null;
  for (const line of lines) {
    const hm = line.match(/^##\s+(.+?)\s*$/);
    if (hm) {
      if (cur) sections.push(cur);
      cur = { heading: hm[1].trim(), lines: [] };
    } else if (cur) {
      cur.lines.push(line);
    } else {
      preamble.push(line);
    }
  }
  if (cur) sections.push(cur);

  // 顶层主章节：原始内容 / 通读 / 可读正文；纯逐字稿章节不算主区
  const isMainTop = h => /原始内容|通读|可读正文|^正文/.test(h) && !/逐字稿|ASR|时间戳/.test(h);

  const mainBlocks = [];
  const archiveBlocks = [];

  // preamble：顶层 H1 由详情容器标题承担，不重复渲染；其余（整理结果 / 上级链接等）进档案
  const preMeta = preamble.filter(ln => !/^#\s+/.test(ln)).join('\n').trim();
  if (preMeta) archiveBlocks.push(preMeta);

  for (const s of sections) {
    const block = '## ' + s.heading + '\n' + s.lines.join('\n').trim();
    // 主章节整章进主区（含 2.1 要点与 2.2 ASR 逐字稿，原文不折叠）；其余元数据章节进档案
    if (isMainTop(s.heading)) mainBlocks.push(block);
    else archiveBlocks.push(block);
  }

  // 非标准 raw 结构（找不到正文主章节）时不做重组，保持原渲染
  if (!mainBlocks.length) return mdToHtml(clean);

  const mainHtml = mdToHtml(mainBlocks.join('\n\n'));
  const archiveHtml = mdToHtml(archiveBlocks.join('\n\n'));
  return '<div class="wb-reader">'
    + '<section class="wb-reader-main" style="margin:0 0 10px;">' + mainHtml + '</section>'
    + '<details class="wb-reader-archive" style="margin:18px 0 8px;border:1px solid #E3E8F0;border-radius:14px;background:#F7F9FC;overflow:hidden;">'
    + '<summary style="cursor:pointer;padding:13px 16px;font-size:14px;font-weight:700;color:#1E3A5F;user-select:none;">📂 采集档案与元信息（来源 · 完整性 · 要点 · 待蒸馏 · 关联 · 处理记录）</summary>'
    + '<div style="padding:2px 16px 14px;">' + archiveHtml + '</div>'
    + '</details>'
    + '</div>';
}

function parseDailyFiles() {
  if (!fs.existsSync(DAILY_DIR)) return [];
  return fs.readdirSync(DAILY_DIR, { withFileTypes: true })
    .filter(e => e.isFile() && e.name.endsWith('.md'))
    .map(e => path.join(DAILY_DIR, e.name))
    .sort()
    .reverse(); // 最新在前
}

function parseDaily(filePath) {
  const raw = fs.readFileSync(filePath, 'utf-8');
  const dateMatch = filePath.match(/(\d{4}-\d{2}-\d{2})/);
  const date = dateMatch ? dateMatch[1] : '';

  const items = [];
  // 兼容两种小节格式：### 2.1 标题（旧） / 1. 标题（新，有序列表）
  const secMatch = raw.match(/## 2\. 今天新增了什么([\s\S]*?)(?=\n## \d|$)/);
  const sec = secMatch ? secMatch[1] : '';
  // 分离出有序列表条目：标题行（含后续行直到下一个条目/空行）
  const itemBlocks = [];
  const lines = sec.split('\n');
  let cur = null;
  lines.forEach(line => {
    const tm = line.match(/^\s*(?:###\s+)?(\d+\.\d*)\s*(.*)$/);
    if (tm && tm[2] && tm[2].trim()) {
      if (cur) itemBlocks.push(cur);
      cur = { title: tm[2].trim(), body: [] };
    } else if (cur) {
      cur.body.push(line);
    }
  });
  if (cur) itemBlocks.push(cur);

  itemBlocks.forEach(b => {
    const content = b.body.join('\n').trim();
    // 提取关键事实/判断行
    const lines2 = content.split('\n')
      .filter(l => /关键事实|关键概念|关键判断|关键因果关系|新增内容|事实：|概念：|因果关系：/.test(l))
      .map(l => l.replace(/^[-*]\s*/, '').replace(/^[^：:]+[：:]\s*/, '').trim())
      .filter(Boolean);
    const summary = lines2.length ? lines2[0].slice(0, 90) : content.replace(/[-*#]/g, '').trim().slice(0, 90);
    // 完整要点列表（该小节所有 - 或 事实/概念/因果 开头的行）
    const points = content.split('\n')
      .filter(l => /^[-*]\s/.test(l.trim()) || /^(事实|概念|因果关系|关键判断)[：:]/.test(l.trim()))
      .map(l => l.trim().replace(/^[-*]\s*/, '').replace(/\[\[([^\]|#]+)(?:#[^\]|]*)?(?:\|[^\]]*)?\]\]/g, '$1').slice(0, 120))
      .filter(Boolean)
      .slice(0, 6);
    items.push({ title: b.title, summary, points, date });
  });

  // 解析 "## 3. 今天最重要的 3 个判断"
  const judgeMatch = raw.match(/## 3\. 今天最重要的[^\n]*([\s\S]*?)(?=\n## \d|$)/);
  const judgments = judgeMatch
    ? judgeMatch[1].split('\n').map(l => l.replace(/^\d+\.\s*/, '').replace(/\*\*/g, '').trim()).filter(Boolean).slice(0, 3)
    : [];

  return { date, items, judgments };
}

function parseWeeklyReview() {
  if (!fs.existsSync(WEEKLY_DIR)) return null;
  const files = fs.readdirSync(WEEKLY_DIR, { withFileTypes: true })
    .filter(e => e.isFile() && e.name.endsWith('.md'))
    .map(e => path.join(WEEKLY_DIR, e.name))
    .sort()
    .reverse();
  if (!files.length) return null;
  const filePath = files[0];
  const raw = fs.readFileSync(filePath, 'utf-8');
  const titleMatch = raw.match(/^#\s+(.+)$/m);
  const title = titleMatch ? titleMatch[1].trim() : path.basename(filePath, '.md');
  const section = (heading) => {
    const match = raw.match(new RegExp('##\\s+\\d+\\.\\s*' + heading + '[\\s\\S]*?(?=\\n##\\s+\\d+\\.|$)'));
    return match ? match[0].replace(/^##[^\n]*\n?/, '').replace(/\s+/g, ' ').trim() : '';
  };
  const overview = section('本周知识增量总览');
  const change = section('本周知识主线发生了什么');
  const dateMatch = raw.match(/^date:\s*(\d{4}-\d{2}-\d{2})/m);
  return {
    title,
    date: dateMatch ? dateMatch[1] : '',
    path: path.relative(VAULT, filePath).replace(/\\/g, '/'),
    overview: overview.slice(0, 220),
    change: change.slice(0, 260),
  };
}

/* 问题专题：结构性章节（不属于「回答内容」，解析正文主体时排除） */
const Q_STRUCT_HEADINGS = [
  '核心问题', '原始提问', '提问方向', '待蒸馏项', '下次可追问', '下一步可追问',
  '关联的正式笔记', '关联的原始资料', '关联笔记', '来源', '元信息', '相关链接', '状态',
];

function uniq(arr) {
  const seen = new Set();
  return (arr || []).filter(x => { const k = String(x); if (seen.has(k)) return false; seen.add(k); return true; });
}

function mergeLinks(sectionArr, pathArr) {
  return (sectionArr || []).map(x => String(x).replace(/^\[\[|\]\]$/g, '').trim())
    .concat(pathArr || [])
    .map(x => String(x || '').trim())
    .filter(Boolean);
}

/* 枚举正文二级章节 → [{heading, text}] */
function bodySections(raw) {
  const lines = String(raw || '').split('\n');
  const out = [];
  let cur = null;
  for (let i = 0; i < lines.length; i++) {
    const m = lines[i].match(/^(#{1,6})\s+(.+)$/);
    if (m && m[1].length <= 2) {
      if (cur) out.push(cur);
      cur = m[1].length === 2 ? { heading: m[2].trim(), lines: [] } : null;
      continue;
    }
    if (cur) cur.lines.push(lines[i]);
  }
  if (cur) out.push(cur);
  return out.map(s => ({ heading: s.heading, text: s.lines.join('\n').trim() })).filter(s => s.text);
}

/* 展示标题：去掉「已整理｜2026-09-03｜来源｜」类前缀 */
function displayTitle(relPath) {
  let t = path.basename(String(relPath || ''), '.md');
  t = t.replace(/^(?:已整理|未整理)\uFF5C[^\uFF5C]*\uFF5C[^\uFF5C]*\uFF5C/, '');
  return t || path.basename(String(relPath || ''), '.md');
}

function parseQuestionTopic(filePath) {
  const raw = fs.readFileSync(filePath, 'utf-8');
  const base = parseMD(filePath);
  const rel = path.relative(VAULT, filePath).replace(/\\/g, '/');
  const originalQuestion = sectionText(raw, '原始提问') || sectionText(raw, '原始提问（逐字保留）');
  const direction = sectionText(raw, '提问方向') || sectionText(raw, '提问方向（徐总真正在问什么）') || sectionText(raw, '核心问题') || sectionText(raw, '问题背景') || sectionText(raw, '问题');
  const appendix = sectionText(raw, '关联笔记 / 原始资料') || sectionText(raw, '关联笔记');
  const linkRe = /\[\[([^\]|#]+)(?:#[^\]|]*)?(?:\|[^\]]*)?\]\]/g;
  const formalNotes = (sectionText(raw, '关联的正式笔记') || appendix).match(linkRe) || [];
  const rawMaterials = (sectionText(raw, '关联的原始资料') || appendix).match(linkRe) || [];
  const distillItems = sectionText(raw, '待蒸馏项').split('\n')
    .map(l => l.trim())
    .filter(l => /^-\s+\[[ xX]\]/.test(l))
    .map(l => l.replace(/^-\s+\[[ xX]\]\s*/, '').replace(/\[\[([^\]|#]+)(?:#[^\]|]*)?(?:\|[^\]]*)?\]\]/g, '$1'))
    .slice(0, 8);
  const nextQuestions = (sectionText(raw, '下次可追问的方向') || sectionText(raw, '下一步可追问')).split('\n')
    .map(l => l.trim().replace(/^\d+\.\s*/, '').replace(/^-\s*/, ''))
    .filter(Boolean)
    .slice(0, 8);
  const categoryFromPath = rel.split('/')[1] || frontmatterValue(raw, '所属分类') || '未分类';
  const status = frontmatterValue(raw, '状态') || frontmatterValue(raw, 'status') || '已回答';
  const questionType = frontmatterValue(raw, '问题类型') || '';
  const answerSections = [
    ['我的回答（微信原文版）', '微信原文版'],
    ['我的回答（结构化提炼版）', '结构化提炼版'],
    ['可复用框架 / 下一步验证', '可复用框架 / 下一步验证'],
  ]
    .map(([heading, label]) => {
      const text = sectionText(raw, heading);
      return text ? `## ${label}\n\n${text}` : '';
    })
    .filter(Boolean);
  let answer = answerSections.length
    ? answerSections.join('\n\n')
    : (sectionText(raw, '我的回答（核心结构）') || sectionText(raw, '我的回答') || sectionText(raw, '回答摘要'));
  // 兜底：模板未使用「我的回答」章节时（如只有「结论 / 分析 / 与现有…的关系」），
  // 取除结构性章节外的全部正文，避免问题专题只剩一句提问、点开无内容。
  if (!answer || answer.replace(/\s/g, '').length < 30) {
    const restSections = bodySections(raw)
      .filter(s => !Q_STRUCT_HEADINGS.some(h => s.heading.indexOf(h) >= 0));
    if (restSections.length) {
      answer = restSections.map(s => '## ' + s.heading + '\n\n' + s.text).join('\n\n');
    }
  }
  // 全文双链按路径分类：原始资料 → 养料，其余 → 正式笔记（补充 Obsidian 未写「关联笔记」章节的情况）
  const allLinks = (base.links || []).filter(Boolean);
  const noteLinks = allLinks.filter(p => !/原始资料/.test(p));
  const rawLinks = allLinks.filter(p => /原始资料/.test(p));
  const summary = stripMd(answer || direction || originalQuestion || base.desc, 180);
  const directionHtml = mdToHtml(direction);
  const answerHtml = mdToHtml(answer);

  return {
    path: base.path,
    title: base.title.replace(/^\d{4}-\d{2}-\d{2}｜/, ''),
    date: frontmatterValue(raw, 'date') || base.updated,
    updated: base.updated,
    category: categoryFromPath.replace(/^\d+_/, '').replace(/_/g, ' '),
    status,
    questionType,
    originalQuestion: stripMd(originalQuestion, 260),
    direction: stripMd(direction, 260),
    directionHtml,
    summary,
    answerHtml,
    formalNotes: uniq(mergeLinks(formalNotes, noteLinks)).slice(0, 12),
    rawMaterials: uniq(mergeLinks(rawMaterials, rawLinks)).slice(0, 12),
    distillItems,
    nextQuestions,
    links: base.links,
    linkPaths: base.links,
    wordCount: base.wordCount,
    contentHtml: base.contentHtml,
  };
}

function parseQuestionTopics() {
  const files = readMDFilesRecursive(QUESTION_DIR)
    .filter(f => !/00_问题专题库总览\.md$/.test(f))
    // 任务占位文件（type: task-knowledge / 只有 Task link 与 Task binding）不是问题专题，剔除
    .filter(f => {
      try {
        const raw = fs.readFileSync(f, 'utf-8');
        if (/^type:\s*task-knowledge/m.test(raw)) return false;
        const body = raw.replace(/^---\n[\s\S]*?\n---/, '').replace(/\s/g, '');
        return body.replace(/(Tasklink|Taskbinding|TaskID|Bound|ObsidianURI|[-:.\dTZ])/g, '').length > 60;
      } catch (e) { return true; }
    })
    .sort()
    .reverse();
  return files.map(parseQuestionTopic);
}

function buildArchitectureLayers(nodes) {
  const layers = [
    ['能源与算力', /能源|算力|GPU|NPU|智算|数据中心|Token工厂/i],
    ['模型与推理', /模型|推理|训练|微调|Token/i],
    ['数据与知识资产', /数据|知识资产|RAG|数据库|知识库/i],
    ['Agent Runtime', /Runtime|Workflow|Agent工程|执行链|状态机/i],
    ['工具与协议', /MCP|Tool|工具调用|Function Calling|API/i],
    ['记忆与上下文', /记忆|Memory|Context|上下文/i],
    ['安全、权限与治理', /权限|安全|治理|审计|合规|人审/i],
    ['评测与可观测性', /评测|观测|Trace|监控|SLA|日志/i],
    ['业务交付与 FDE', /FDE|业务流程|Ontology|企业AI|交付|MVP/i],
    ['商业化与组织能力', /商业化|ROI|组织|经营|结果服务|RaaS/i],
  ];
  return layers.map(([name, pattern]) => {
    const matched = nodes.filter(n => pattern.test(n.title + ' ' + n.desc)).length;
    const status = matched >= 5 ? '已形成' : (matched >= 1 ? '正在形成' : '待补齐');
    return { name, matched, status };
  });
}

function nowInChina() {
  return new Date().toLocaleString('sv-SE', { timeZone: 'Asia/Shanghai', hour12: false }).replace(' ', 'T');
}

/* ISO(2026-08-10T23:49:27) → 中文(2026年8月10日 23:49) */
function fmtChinaTime(iso) {
  const m = iso.match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/);
  if (!m) return iso;
  return m[1] + '年' + Number(m[2]) + '月' + Number(m[3]) + '日 ' + m[4] + ':' + m[5];
}

/* 负责人中文名统一（API 返回原始名，展示层用简称） */
const ASSIGNEE_NAMES = {
  'Codex Agent': 'Codex',
  '本地用户': '徐总',
  '伊森（WorkBuddy）': '伊森',
  '伊森(WorkBuddy)': '伊森',
  'Oliver（千问办公）': 'Oliver',
  'Oliver(千问办公)': 'Oliver',
  '克里斯（OpenClaw）': '克里斯',
  '克里斯(OpenClaw)': '克里斯',
};

/* 编译时拉取 Taskboard 任务快照（本地服务），供前端静态展示任务进展；失败容错返回 null */
async function fetchTasksSnapshot() {
  const url = 'http://127.0.0.1:47823/api/tasks?projectId=knowledge-pipeline';
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 2500);
    const res = await fetch(url, { signal: controller.signal });
    clearTimeout(timer);
    if (!res.ok) return null;
    const data = await res.json();
    const tasks = data.tasks || [];
    const activeStatus = ['in_progress', 'todo', 'in_review', 'blocked'];
    const summary = {};
    activeStatus.forEach(s => { summary[s] = tasks.filter(t => t.status === s).length; });
    const prioRank = { blocked: 0, urgent: 1, high: 2, medium: 3 };
    const rank = t => (t.status === 'blocked' ? 0 : (prioRank[t.priority] != null ? prioRank[t.priority] : 4));
    const recent = tasks
      .filter(t => activeStatus.includes(t.status))
      .sort((a, b) => (rank(a) - rank(b)) || ((b.updatedAt || '').localeCompare(a.updatedAt || '')))
      .slice(0, 6)
      .map(t => {
        const rawAssignee = (t.assignee && t.assignee.name) || '';
        return {
          id: String(t.identifier || '').replace(/^KNOWLEDGEPIP-/i, 'KP-'),
          title: String(t.title || '').replace(/[（(](待办|进行中|已入库待审核|审核整理|待审核|阻塞)[）)]\s*$/, '').replace(/^审核(?=\S)/, '').trim(),
          status: t.status,
          priority: t.priority || '',
          assignee: ASSIGNEE_NAMES[rawAssignee] || rawAssignee,
        };
      });
    return { summary, recent, total: tasks.length, fetchedAt: fmtChinaTime(nowInChina()) };
  } catch (e) {
    return null;
  }
}

// ========== 主流程 ==========
async function build() {
  const nowChina = nowInChina();
  const graph = {
    generatedAt: nowChina.slice(0, 10),
    generatedTime: nowChina.slice(0, 16).replace('T', ' '),
    topics: [],
    nodes: [],
  };

  const allNodes = [];
  TOPICS.forEach(t => {
    const dir = path.join(VAULT, t.dir);
    // recursive 组（扩展白名单）：整目录递归，子目录内容一并纳入
    // 非 recursive 组（原有 4 主线）：保持原行为——只扫根目录 + 「原始资料」子目录
    let files;
    if (t.recursive) {
      files = readMDFilesRecursive(dir);
    } else {
      files = readMDFiles(dir);
      const rawMatDir = path.join(dir, '原始资料');
      if (fs.existsSync(rawMatDir)) files.push(...readMDFilesRecursive(rawMatDir));
    }
    const topicNodes = [];
    files.forEach(f => {
      if (EXCLUDE_PATTERNS.some(p => p.test(f))) return;
      const node = parseMD(f);
      node.topic = t.key;
      topicNodes.push(node);
      allNodes.push(node);
    });
    // 按更新时间排序
    topicNodes.sort((a, b) => (b.updated || '').localeCompare(a.updated || ''));
    graph.topics.push({
      name: t.name,
      key: t.key,
      icon: t.icon,
      v3group: t.v3group,
      count: topicNodes.length,
      files: topicNodes.map(n => ({ path: n.path, title: n.title, updated: n.updated, desc: n.desc, wordCount: n.wordCount })),
    });
  });

  // 根目录「原始资料 / 养料」：扫描知识库根目录下的原始资料目录（未整理素材、用户提供、抖音分享等）
  const rootRawDir = path.join(VAULT, '30_资料库', '原始资料');
  if (fs.existsSync(rootRawDir)) {
    const rootRawFiles = readMDFilesRecursive(rootRawDir);
    rootRawFiles.forEach(f => {
      if (EXCLUDE_PATTERNS.some(p => p.test(f))) return;
      const node = parseMD(f);
      node.topic = 'raw';
      allNodes.push(node);
    });
  }

  // 计算反向链接（只统计两个专题内部）
  const nodeSet = {};
  allNodes.forEach(n => { nodeSet[n.path.replace(/\.md$/, '')] = n; });
  allNodes.forEach(n => {
    n.backlinks = [];
    allNodes.forEach(o => {
      if (o === n) return;
      const targetKey = n.path.replace(/\.md$/, '');
      if (o.links.some(l => l === targetKey || l === n.path)) n.backlinks.push(o.path);
    });
  });
  graph.nodes = allNodes.map(n => ({
    path: n.path, title: n.title, updated: n.updated, updatedTime: n.updatedTime,
    topic: n.topic, links: n.links, backlinks: n.backlinks, desc: n.desc, wordCount: n.wordCount,
    contentHtml: n.contentHtml,
  }));

  const recentCutoff = Date.parse(graph.generatedAt + 'T00:00:00+08:00') - 1 * 24 * 60 * 60 * 1000;
  const recentNodes = graph.nodes.filter(n => Date.parse(n.updated + 'T00:00:00+08:00') >= recentCutoff);
  const recentLinks = new Set();
  recentNodes.forEach(n => n.links.forEach(link => recentLinks.add(n.path + '→' + link)));

  // 每日整理
  const dailies = parseDailyFiles().slice(0, 7).map(parseDaily);
  const today = dailies[0] || { date: '', items: [], judgments: [] };
  const weeklyReview = parseWeeklyReview();
  const architectureLayers = buildArchitectureLayers(graph.nodes);
  const questionTopics = parseQuestionTopics();

  // 问题专题关联的原文（可能不在发布白名单专题内，如「政府资源配置与政策落地机制」「原始资料」）：
  // 按问题笔记声明的双链补编译正文，保证点开能读到原文，而不是只剩一个标题。
  const extraDocs = {};
  const extraSeen = new Set();
  questionTopics.forEach(q => {
    const paths = uniq((q.linkPaths || []).concat(q.formalNotes || [], q.rawMaterials || []));
    q.linkedNotes = paths.map(p => {
      const rel = /\.md$/.test(p) ? p : p + '.md';
      if (EXCLUDE_PATTERNS.some(re => re.test(rel))) return null;
      const full = path.join(VAULT, rel);
      if (!full.startsWith(VAULT) || !fs.existsSync(full)) return null;
      let body = '';
      try {
        raw_ = fs.readFileSync(full, 'utf-8');
        body = mdToHtml(raw_.replace(/^---\n[\s\S]*?\n---/, '').trim());
      } catch (e) { return null; }
      if (!extraSeen.has(rel)) { extraSeen.add(rel); extraDocs[rel] = body; }
      const plain = String(body).replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
      return {
        path: rel,
        title: displayTitle(rel),
        kind: /原始资料/.test(rel) ? 'raw' : 'note',
        wordCount: plain.replace(/\s/g, '').length,
        excerpt: plain.slice(0, 110),
        hasBody: plain.length > 30,
      };
    }).filter(Boolean);
    delete q.linkPaths;
    q.linkedCount = q.linkedNotes.length;
  });
  const tasksSnapshot = await fetchTasksSnapshot();

  // 虚拟专题「原始资料 / 养料」：不移动节点归属，仅按路径聚合入口（抖音分享、未提炼素材）
  const rawFiles = graph.nodes.filter(n => /原始资料/.test(n.path));
  if (rawFiles.length && !graph.topics.some(t => t.key === 'raw')) {
    graph.topics.push({ key: 'raw', name: '原始资料 / 养料', icon: '🗂', color: 'raw', v3group: 'raw', count: rawFiles.length, files: rawFiles });
  }

  // 知识卡中心：专门提取候选知识卡、调用日志、调用标准，供首页展示
  const knowledgeCards = (graph.nodes || [])
    .filter(n => /候选知识卡试点/.test(n.path || ''))
    .map(n => ({ path: n.path, title: n.title, updated: n.updated, wordCount: n.wordCount || 0, desc: n.desc || '' }));
  const callLogs = (graph.nodes || [])
    .filter(n => /知识卡调用日志/.test(n.path || ''))
    .map(n => ({ path: n.path, title: n.title, updated: n.updated, wordCount: n.wordCount || 0, desc: n.desc || '' }));
  const callStandards = (graph.nodes || [])
    .filter(n => /知识卡片与Agent调用标准/.test(n.path || ''))
    .map(n => ({ path: n.path, title: n.title, updated: n.updated, wordCount: n.wordCount || 0, desc: n.desc || '' }));
  const callEvaluations = (graph.nodes || [])
    .filter(n => /候选知识卡.*调用.*评估|候选知识卡.*测试记录/.test(n.path || ''))
    .map(n => ({ path: n.path, title: n.title, updated: n.updated, updatedTime: n.updatedTime, wordCount: n.wordCount || 0, desc: n.desc || '' }));

  // 每日工作记录：专门提取，供首页显眼位置展示和「每日记录」页面浏览
  const dailyWorkRecords = (graph.nodes || [])
    .filter(n => /每日工作记录\/\d{4}-\d{2}-\d{2}/.test(n.path || ''))
    .map(n => ({ path: n.path, title: n.title, updated: n.updated, updatedTime: n.updatedTime, wordCount: n.wordCount || 0, desc: n.desc || '' }))
    .sort((a, b) => (b.updatedTime || b.updated || '').localeCompare(a.updatedTime || a.updated || ''));

  const data = {
    generatedAt: graph.generatedAt,
    generatedTime: graph.generatedTime,
    rootTitle: '徐总的知识库',
    weeklyPages: recentNodes.length,
    weeklyChanges: recentLinks.size,
    sourceIndex: '知识库索引.md',
    digest: today.date ? ('70_知识流水线/每日学习整理/' + today.date + '｜AI知识增量整理.md') : '70_知识流水线/每日学习整理',
    topics: graph.topics,
    nodes: graph.nodes,
    today: {
      date: today.date,
      items: today.items,
      judgments: today.judgments,
    },
    dailies,
    weeklyReview,
    architectureLayers,
    questionTopics,
    tasks: tasksSnapshot,
    knowledgeCardCenter: {
      cards: knowledgeCards,
      logs: callLogs,
      standards: callStandards,
      evaluations: callEvaluations,
    },
    dailyWorkRecords,
  };

  // 拆分：data.js 只放元数据（不含正文，首屏秒开），docs.js 放正文（延迟加载）
  const dataLight = JSON.parse(JSON.stringify(data));
  dataLight.nodes = dataLight.nodes.map(n => {
    const { contentHtml, ...meta } = n;
    return meta;
  });
  dataLight.topics = dataLight.topics.map(t => {
    const { files, ...meta } = t;
    return { ...meta, count: files ? files.length : 0 };
  });
  dataLight.questionTopics = dataLight.questionTopics.map(q => {
    const { contentHtml, ...meta } = q;
    return meta;
  });

  // 最近更新：按笔记更新时间倒序，供首页「最近内容 · 点开即读」直接使用
  // 合并正式笔记（nodes）+ 问题专题库（questionTopics），问题专题库更新也能出现在最近更新里
  const topicNameMap = {};
  (graph.topics || []).forEach(t => { topicNameMap[t.key] = t.name; });
  topicNameMap['question'] = '问题专题库';
  const allUpdateItems = (data.nodes || []).map(n => ({
    path: n.path, title: n.title, updated: n.updated, updatedTime: n.updatedTime,
    topic: n.topic, topicName: topicNameMap[n.topic] || '',
    wordCount: n.wordCount || 0, desc: n.desc || '',
  })).concat((data.questionTopics || []).map(q => ({
    path: q.path, title: q.title, updated: q.updated, updatedTime: q.updatedTime,
    topic: 'question', topicName: '问题专题库',
    wordCount: q.wordCount || 0, desc: q.desc || '',
  })));
  dataLight.recentUpdates = allUpdateItems
    .filter(n => n.updated && Date.parse(n.updated + 'T00:00:00+08:00') >= recentCutoff)
    .slice()
    .sort((a, b) => {
      const ta = a.updatedTime || a.updated || '';
      const tb = b.updatedTime || b.updated || '';
      return String(tb).localeCompare(String(ta)) || String(a.title).localeCompare(String(b.title));
    })
    .slice(0, 120);

  // 正文映射：path -> contentHtml
  const docsMap = {};
  data.nodes.forEach(n => { docsMap[n.path] = n.contentHtml || ''; });
  Object.keys(docsMap).forEach(k => { docsMap[k] = sanitizeSecrets(docsMap[k]); });
  data.questionTopics.forEach(q => { docsMap[q.path] = q.contentHtml || ''; });
  // 补编译：问题专题关联的原文正文（不在白名单专题内但被问题笔记引用）
  Object.keys(extraDocs || {}).forEach(p => { if (!docsMap[p]) docsMap[p] = extraDocs[p]; });

  // 正文分片：热数据（首页最近更新前 80 篇 + 问题专题 + 问题关联原文）留在 docs.js 随首屏加载，
  // 其余按专题切成 docs-<key>.js，点开时按需加载，避免手机端一次性下载十几 MB 正文。
  const topicOfPath = {};
  data.nodes.forEach(n => { topicOfPath[n.path] = n.topic; });

  // 热数据优先级：①问题专题正文 ②问题关联原文 ③最近更新（按序填充到体积上限为止）
  const HOT_LIMIT = 3 * 1024 * 1024;
  const hotDocs = {};
  const chunks = {};
  let hotBytes = 0;
  const putHot = (p, html) => {
    if (hotDocs[p] !== undefined) return;
    hotDocs[p] = html || '';
    hotBytes += (html || '').length * 3;
  };
  data.questionTopics.forEach(q => { if (docsMap[q.path] !== undefined) putHot(q.path, docsMap[q.path]); });
  Object.keys(extraDocs || {}).forEach(p => { if (docsMap[p] !== undefined) putHot(p, docsMap[p]); });
  (dataLight.recentUpdates || []).forEach(r => {
    if (hotBytes >= HOT_LIMIT) return;
    if (docsMap[r.path] !== undefined) putHot(r.path, docsMap[r.path]);
  });
  Object.keys(docsMap).forEach(p => {
    if (hotDocs[p] !== undefined) return;
    const key = topicOfPath[p] || 'misc';
    (chunks[key] = chunks[key] || {})[p] = docsMap[p];
  });
  const docRoute = {};
  Object.keys(chunks).forEach(k => Object.keys(chunks[k]).forEach(p => { docRoute[p] = k; }));

  // 写 data.js（轻数据）
  const js = 'window.OBSIDIAN_DATA = ' + JSON.stringify(dataLight, null, 1) + ';';
  fs.writeFileSync(path.join(OUT_DIR, 'data.js'), js, 'utf-8');

  // 写 docs.js（热正文 + 分片路由表，延迟加载）
  const docVer = nowChina.replace(/[-:T ]/g, '').slice(0, 14);
  const docsJs = 'window.OBSIDIAN_DOCS = ' + JSON.stringify(hotDocs)
    + ';\nwindow.OBSIDIAN_DOC_ROUTE = ' + JSON.stringify(docRoute)
    + ';\nwindow.__DOCV = "' + docVer + '";';
  fs.writeFileSync(path.join(OUT_DIR, 'docs.js'), docsJs, 'utf-8');

  // 写正文分片 docs-<topic>.js
  Object.keys(chunks).forEach(k => {
    const chunkJs = 'window.OBSIDIAN_DOCS_CHUNK=window.OBSIDIAN_DOCS_CHUNK||{};'
      + 'window.OBSIDIAN_DOCS_CHUNK["' + k + '"]=' + JSON.stringify(chunks[k]) + ';';
    fs.writeFileSync(path.join(OUT_DIR, 'docs-' + k + '.js'), chunkJs, 'utf-8');
  });

  // 更新页面脚本版本号，避免手机浏览器继续使用旧 data.js / docs.js 缓存
  const assetVersion = data.generatedTime.replace(/\D/g, '');
  updateAssetVersions(OUT_DIR, assetVersion);

  // 汇总统计
  const stats = {
    generatedAt: data.generatedAt,
    generatedTime: data.generatedTime,
    topics: graph.topics.map(t => `${t.name}: ${t.count} 篇`),
    todayItems: today.items.length,
    todayJudgments: today.judgments.length,
    dailyFiles: dailies.length,
    totalNodes: graph.nodes.length,
    questionTopics: questionTopics.length,
  };
  console.log('✅ 生成完成:', JSON.stringify(stats, null, 2));
}

if (process.argv.includes('--nav-only')) {
  updateNavigationOnly();
} else {
  build().catch(err => {
    console.error('❌ 生成失败:', err.message);
    process.exit(1);
  });
}
