const fs = require('fs');
const path = require('path');
const { getVpnNavHtml, getDevicesNavHtml, getAiNavHtml, rootDir } = require('./ai-common.cjs');

function getAllHtmlFiles(dir) {
  let results = [];
  for (const file of fs.readdirSync(dir)) {
    if (file === 'node_modules' || file.startsWith('.') || file === 'go' || file === 'scripts') continue;
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);
    if (stat.isDirectory()) {
      results = results.concat(getAllHtmlFiles(fullPath));
    } else if (file.endsWith('.html')) {
      results.push(fullPath);
    }
  }
  return results;
}

// 精确匹配带平衡 <div> 的块
function replaceBalancedDivById(html, id, replacement) {
  const startMarker = `<div class="nav-item-dropdown" id="${id}">`;
  const startIdx = html.indexOf(startMarker);
  if (startIdx === -1) return html;

  let depth = 0;
  let pos = startIdx;
  while (pos < html.length) {
    const nextOpen = html.indexOf('<div', pos);
    const nextClose = html.indexOf('</div>', pos);
    if (nextClose === -1) break;
    if (nextOpen !== -1 && nextOpen < nextClose) {
      depth++;
      pos = nextOpen + 4;
    } else {
      depth--;
      pos = nextClose + 6;
      if (depth === 0) {
        return html.slice(0, startIdx) + replacement + html.slice(pos);
      }
    }
  }
  return html;
}

function getFooterColumnsHtml(root) {
  return `<div class="footer-col">
          <h3>核心推荐</h3>
          <a href="${root}index.html">首页 (VPN推荐)</a>
          <a href="${root}vpn.html">2026 专线排行榜</a>
          <a href="${root}vpn-software-guide.html">翻墙软件与工具指南</a>
          <a href="${root}streaming.html">4K 流媒体解锁专线</a>
          <a href="${root}devices.html">全平台客户端推荐</a>
          <a href="/ai-tools">AI 工具与专用分流</a>
          <a href="${root}security.html">安全与隐私指南</a>
          <a href="${root}blog.html">博客资讯长尾中心</a>
        </div>

        <div class="footer-col">
          <h3>协议与设备端</h3>
          <a href="${root}posts/wireguard-vpn-2026.html">WireGuard 协议实测</a>
          <a href="${root}posts/openvpn-stealth-vpn-2026.html">OpenVPN 与混淆协议</a>
          <a href="${root}posts/ios-mac-apple-vpn.html">苹果生态 VPN 推荐</a>
          <a href="${root}posts/windows-android-router-vpn.html">Win/安卓/路由器 VPN</a>
          <a href="${root}devices.html#ios">iOS (Shadowrocket 小火箭)</a>
          <a href="${root}devices.html#router">软路由网关 (OpenClash)</a>
        </div>

        <div class="footer-col">
          <h3>套餐与场景专题</h3>
          <a href="${root}posts/cheap-monthly-yearly-vpn.html">高性价比便宜方案</a>
          <a href="${root}posts/vpn-coupons-free-trial.html">优惠码与免费试用</a>
          <a href="${root}posts/dedicated-ip-low-latency-vpn.html">专线与独立 IP 评测</a>
          <a href="${root}posts/chatgpt-ai-streaming-vpn.html">ChatGPT 与流媒体解锁</a>
          <a href="${root}methodology.html">评测方法与晚高峰测试</a>
          <a href="${root}beginner.html">新手断连快速自检指南</a>
        </div>

        <div class="footer-col">
          <h3>关于与合规</h3>
          <a href="${root}about.html">关于翻墙怪团队</a>
          <a href="${root}disclosure.html">广告与联盟合作声明</a>
          <a href="${root}privacy.html">隐私政策与数据安全</a>
          <a href="${root}terms.html">服务条款与免责声明</a>
          <a href="${root}sitemap.html">全站站点地图 (Sitemap)</a>
        </div>`;
}

const allFiles = getAllHtmlFiles(rootDir);
let updated = 0;

for (const f of allFiles) {
  const rel = path.relative(rootDir, f).replace(/\\/g, '/');
  if (rel === 'go.html') continue;

  const depth = rel.split('/').length - 1;
  const root = depth === 0 ? '' : depth === 1 ? '../' : '../../';

  let activePage = '';
  if (rel === 'index.html') activePage = 'index';
  else if (rel === 'vpn.html') activePage = 'vpn';
  else if (rel === 'devices.html' || rel === 'vpn-software-guide.html') activePage = 'devices';
  else if (rel === 'streaming.html') activePage = 'streaming';
  else if (rel === 'security.html') activePage = 'security';
  else if (rel.startsWith('blog')) activePage = 'blog';
  else if (rel.includes('ai-tools/shadowrocket')) activePage = 'ai-shadowrocket';
  else if (rel.includes('ai-tools/clash-verge')) activePage = 'ai-clash-verge';
  else if (rel.includes('ai-tools/clash-meta')) activePage = 'ai-clash-meta';
  else if (rel.includes('ai-tools/chatgpt-claude-routing')) activePage = 'ai-chatgpt-claude';
  else if (rel.includes('ai-tools') || rel === 'ai.html') activePage = 'ai';

  let content = fs.readFileSync(f, 'utf8');
  const original = content;

  content = replaceBalancedDivById(content, 'nav-vpn-dropdown', getVpnNavHtml(activePage, depth));
  content = replaceBalancedDivById(content, 'nav-devices-dropdown', getDevicesNavHtml(activePage, depth));
  content = replaceBalancedDivById(content, 'nav-ai-dropdown', getAiNavHtml(activePage, depth));

  // 同步 5 栏页脚中的 4 个链接列
  const footerColsRegex = /<div class="footer-col">[\s\S]*?<\/div>\s*<div class="footer-col">[\s\S]*?<\/div>\s*<div class="footer-col">[\s\S]*?<\/div>\s*<div class="footer-col">[\s\S]*?<\/div>/;
  if (footerColsRegex.test(content)) {
    content = content.replace(footerColsRegex, getFooterColumnsHtml(root));
  }

  if (content !== original) {
    fs.writeFileSync(f, content, 'utf8');
    updated++;
  }
}

console.log(`✓ 全站导航与页脚同步完成，共更新 ${updated} 个 HTML 文件`);
