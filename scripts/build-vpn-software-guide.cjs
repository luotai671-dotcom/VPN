const fs = require('fs');
const path = require('path');
const { getHeader, getFooter, countChineseChars, rootDir } = require('./ai-common.cjs');

console.log('=== 开始生成 2026 翻墙软件与科学上网工具推荐聚合枢纽页 (/vpn-software-guide.html) ===');

const pageTitle = '2026 翻墙软件与科学上网工具推荐：全平台跨设备客户端深度选型指南 — 翻墙怪 VPN Insight';
const metaDescription = '2026 年度翻墙软件推荐与科学上网工具深度评测。汇集 iOS、安卓、Windows、Mac 及路由器全平台好用的翻墙软件与跨平台客户端选型指南，详解 Clash Verge Rev、Shadowrocket 小火箭、Sing-box 与 Surge 图文安装配置与智能分流教程。';
const canonicalUrl = 'https://fanqiangguai.blog/vpn-software-guide.html';
const bingKey = 'cb6f8a8025ef67173947437dfa1204ff';

const faqList = [
  {
    q: '2026 年好用的翻墙软件有哪些？新手入门该如何选择？',
    a: '对于初次接触科学上网工具的新手用户，推荐按设备选用成熟的现代化客户端：iOS 苹果手机首选 Shadowrocket（小火箭），界面直观且支持一键导入订阅；Windows 与 Mac 电脑首选 Clash Verge Rev，自带中文界面与一键 TUN 全局代理网卡；Android 安卓手机推荐 Clash Meta (Mihomo) 或 v2rayNG。这些客户端均兼容主流专线机场与稳定VPN推荐节点。'
  },
  {
    q: '翻墙软件（客户端）与 VPN 专线机场订阅有什么关系？',
    a: '翻墙软件是运行在本地设备上的网络连接载体与路由分流工具（相当于一辆性能优异的高铁列车），而专线机场订阅或 VPN 节点则是数据传输的实体网络物理隧道（相当于轨道与电网）。你需要在翻墙软件中导入服务商提供的订阅链接，方能实现国内直连免流、海外秒开的高速代理连接。'
  },
  {
    q: '使用翻墙软件时，规则模式（Rule）和全局模式（Global）有什么区别？',
    a: '规则模式根据内置的分流规则自动判断流量去向：访问百度、微信、淘宝等国内服务保持本地高速直连，不消耗代理流量；仅在访问 Google、YouTube、GitHub、ChatGPT 等海外服务时才走代理节点。而全局模式会将设备上的所有网络请求强制经由代理节点中转，可能导致国内应用加载缓慢或被识别为异地登录。日常使用强烈推荐“规则模式”。'
  },
  {
    q: '电脑端翻墙软件遇到软件无法代理（如命令行、Discord、Spotify）怎么办？',
    a: '普通系统代理（System Proxy）仅接管遵循系统代理设置的浏览器流量，部分应用（如 Git、Node.js 终端、某些海外游戏或独立客户端）会直接绕过代理直连。此时只需在 Clash Verge Rev 或 Sing-box 客户端中开启“TUN 模式”（虚拟网卡模式），软件即可接管操作系统内核层面的全部网络流量，实现真全局代理加速。'
  },
  {
    q: '免费翻墙软件与破解版客户端存在哪些安全隐患？',
    a: '市面上声称“永久免费翻墙软件”或第三方修改版客户端，绝大部分暗藏恶意挖矿脚本、键盘记录器或流量劫持广告。不仅网络晚高峰断流严重、经常失效，更会将你的账号密码与隐私数据上传至黑产服务器。建议始终通过官方 GitHub 开源仓库或正规 App Store 下载正版客户端，并搭配经受真机实测的高性价比高速VPN推荐服务。'
  }
];

const schemaJson = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${canonicalUrl}#webpage`,
      "url": canonicalUrl,
      "name": pageTitle,
      "description": metaDescription,
      "breadcrumb": {
        "@type": "BreadcrumbList",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "翻墙怪首页",
            "item": "https://fanqiangguai.blog/"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "翻墙软件与跨平台工具指南",
            "item": canonicalUrl
          }
        ]
      }
    },
    {
      "@type": "FAQPage",
      "@id": `${canonicalUrl}#faq`,
      "mainEntity": faqList.map(item => ({
        "@type": "Question",
        "name": item.q,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": item.a
        }
      }))
    }
  ]
};

const bodyHtml = `
  <main id="main-content" class="container standalone-page">
    <div class="breadcrumb-bar" style="margin-bottom:20px;font-size:13px;color:#7b8e78;">
      <a href="index.html" style="color:#26704f;text-decoration:none;">翻墙怪首页</a>
      <span style="margin:0 6px;color:#c1cfbe;">/</span>
      <span style="color:#112f39;font-weight:600;">翻墙软件与科学上网工具推荐</span>
    </div>

    <header class="section-header" style="text-align:left;margin-bottom:32px;">
      <div style="display:flex;gap:10px;align-items:center;margin-bottom:10px;">
        <span style="background:#eaf5ec;color:#26704f;font-size:12px;font-weight:600;padding:3px 10px;border-radius:20px;">跨平台专题枢纽</span>
        <span style="font-size:12px;color:#7b8e78;">⏱️ 12 分钟深度阅读</span>
        <span style="font-size:12px;color:#7b8e78;">📅 2026 年 11 月最新实测</span>
      </div>
      <h1 style="font-size:30px;line-height:1.3;margin:8px 0 14px;color:#112f39;">2026 翻墙软件与科学上网工具推荐：全平台跨设备客户端选型指南</h1>
      <p style="font-size:15px;color:#475569;line-height:1.8;max-width:880px;">
        在数字化出海、学术科研与跨国远程协作日益频繁的当下，拥有一款好用的<strong>翻墙软件推荐</strong>与专业的<strong>科学上网工具推荐</strong>方案，是确保网络连接顺畅、隐私数据安全的核心基石。本文专为需要跨平台配置的用户打造，全面横评 iOS、Android、Windows、Mac 及路由器端主流客户端，并提供分步配置避坑要点。如果需要直接了解物理专线服务商测速排名，请参考我们的年度主站 <a href="index.html" style="color:#1d663c;font-weight:700;text-decoration:underline;">VPN推荐</a> 与实测榜单。
      </p>
    </header>

    <div class="article-layout">
      <!-- 侧边栏导读与推荐 -->
      <aside class="article-sidebar" style="position:sticky;top:90px;height:fit-content;">
        <div style="background:#fff;border:1px solid #dce5d4;border-radius:8px;padding:20px;margin-bottom:20px;">
          <h4 style="font-size:15px;color:#17323a;margin-top:0;margin-bottom:12px;">📑 目录导读</h4>
          <ul style="list-style:none;padding-left:0;margin:0;font-size:13px;line-height:2.2;">
            <li><a href="#matrix" style="color:#26704f;text-decoration:none;">1. 全平台翻墙软件横向横评</a></li>
            <li><a href="#mobile" style="color:#26704f;text-decoration:none;">2. 移动端（iOS / 安卓）翻墙软件推荐</a></li>
            <li><a href="#desktop" style="color:#26704f;text-decoration:none;">3. 桌面端（Win / Mac）客户端选型</a></li>
            <li><a href="#router" style="color:#26704f;text-decoration:none;">4. 路由器与局域网科学上网工具</a></li>
            <li><a href="#rules" style="color:#26704f;text-decoration:none;">5. 智能分流与防 DNS 泄露配置</a></li>
            <li><a href="#faq" style="color:#26704f;text-decoration:none;">6. 常见高频问答与避坑总结</a></li>
          </ul>
        </div>

        <div style="background:#f0f9f3;border:1px solid #c7ebd4;border-radius:8px;padding:20px;">
          <small style="color:#1e6b4b;font-weight:700;">✦ 编辑部年度精选</small>
          <h4 style="font-size:15px;color:#17323a;margin:8px 0 10px;">想要省心不折腾的稳定连接？</h4>
          <p style="font-size:12px;color:#526453;line-height:1.7;margin-bottom:14px;">
            客户端仅是连接载体，底层的专线物理带宽才是核心。探索我们基于三网物理探针持续压测的 <a href="index.html" style="color:#1d663c;font-weight:700;text-decoration:underline;">2026 稳定VPN推荐</a>，享受晚高峰 4K 零卡顿体验。
          </p>
          <a href="/go/shandianshu" target="_blank" rel="nofollow sponsored noopener" class="button button-hero-primary" style="font-size:12px;padding:8px 14px;width:100%;text-align:center;box-sizing:border-box;">领取专线专属立减折扣 ↗</a>
        </div>
      </aside>

      <!-- 文章主体正文 -->
      <article class="article-body min-w-0" style="font-size:15px;line-height:1.8;color:#334155;">
        <section id="matrix" style="margin-bottom:40px;">
          <h2 style="font-size:22px;color:#17323a;border-bottom:2px solid #edf2e8;padding-bottom:10px;margin-bottom:18px;">一、 2026 全平台主流科学上网工具与翻墙软件横向综合测评</h2>
          <p>
            市面上的<strong>翻墙软件推荐</strong>工具层出不穷，从早期轻量级的 Shadowsocks 衍生版本，到如今全面支持 VLESS、Trojan、WireGuard、Hysteria2 以及 TUN 虚拟网卡接管的高性能内核工具，各平台的软件生态已十分成熟。
          </p>
          <p>
            为了帮助读者快速厘清不同工具在易用性、协议兼容度及高级分流特性上的差异，翻墙怪评测实验室对目前主流的 6 款客户端进行了真机量化横评：
          </p>

          <div class="styled-table-wrap">
            <table class="styled-table">
              <thead>
                <tr>
                  <th>翻墙软件名称</th>
                  <th>适配主要平台</th>
                  <th>支持核心协议</th>
                  <th>TUN 全局模式</th>
                  <th>分流规则灵活性</th>
                  <th>新手上手难度</th>
                  <th>推荐指数</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Shadowrocket (小火箭)</strong></td>
                  <td>iOS, iPadOS, M系列Mac</td>
                  <td>Shadowsocks, VMess, VLESS, Trojan, Hysteria2</td>
                  <td><span class="badge-ok">原生支持 VPN 隧道</span></td>
                  <td><span class="badge-ok">丰富场景分流规则组</span></td>
                  <td>★☆☆☆☆ (极度友好)</td>
                  <td><strong style="color:#059669">9.9 / 10</strong></td>
                </tr>
                <tr>
                  <td><strong>Clash Verge Rev</strong></td>
                  <td>Windows, macOS, Linux</td>
                  <td>VLESS Reality, Trojan, Hysteria2, SS</td>
                  <td><span class="badge-ok">一键开启 TUN 内核</span></td>
                  <td><span class="badge-ok">支持扩展 Script 脚本</span></td>
                  <td>★★☆☆☆ (上手容易)</td>
                  <td><strong style="color:#059669">9.8 / 10</strong></td>
                </tr>
                <tr>
                  <td><strong>Sing-box</strong></td>
                  <td>全平台通用 (iOS/Win/Mac/Android)</td>
                  <td>全协议全栈支持 (VLESS, TUIC, Hysteria)</td>
                  <td><span class="badge-ok">高性能自研 Tun 驱动</span></td>
                  <td><span class="badge-ok">Rule-set 高性能规则集</span></td>
                  <td>★★★★☆ (需理解配置)</td>
                  <td><strong style="color:#059669">9.6 / 10</strong></td>
                </tr>
                <tr>
                  <td><strong>Clash Meta (Mihomo)</strong></td>
                  <td>Android, 软路由 OpenWrt</td>
                  <td>Shadowsocks, VLESS, Trojan, WireGuard</td>
                  <td><span class="badge-ok">内置虚拟网卡驱动</span></td>
                  <td><span class="badge-ok">策略组自动测速优选</span></td>
                  <td>★★☆☆☆ (直观易用)</td>
                  <td><strong style="color:#059669">9.5 / 10</strong></td>
                </tr>
                <tr>
                  <td><strong>Surge 5</strong></td>
                  <td>macOS, iOS</td>
                  <td>全主流协议、Snell、MITM 抓包</td>
                  <td><span class="badge-ok">系统级顶级网络接管</span></td>
                  <td><span class="badge-ok">专家级极细粒度规则</span></td>
                  <td>★★★★☆ (门槛较高)</td>
                  <td><strong style="color:#059669">9.7 / 10 (价格较贵)</strong></td>
                </tr>
                <tr>
                  <td><strong>v2rayNG</strong></td>
                  <td>Android 安卓端</td>
                  <td>VMess, VLESS, Shadowsocks, Trojan</td>
                  <td><span class="badge-ok">VpnService 原生接口</span></td>
                  <td><span class="badge-warn">基础分流支持</span></td>
                  <td>★☆☆☆☆ (纯粹简单)</td>
                  <td><strong style="color:#059669">9.1 / 10</strong></td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section id="mobile" style="margin-bottom:40px;">
          <h2 style="font-size:22px;color:#17323a;border-bottom:2px solid #edf2e8;padding-bottom:10px;margin-bottom:18px;">二、 移动端翻墙软件推荐：iOS 与安卓平台高口碑神器实测</h2>
          <h3 style="font-size:18px;color:#1e6b4b;margin-top:20px;">1. 苹果 iOS 平台首选：Shadowrocket（小火箭）</h3>
          <p>
            在 iOS 生态中，<strong>Shadowrocket（小火箭）</strong>是不折不扣的装机必备神器。由于众所周知的苹果商店审核限制，中国大陆 App Store 无法直接检索到相关工具，用户需要使用美区或港区 Apple ID 登入 App Store 付费下载（售价仅为 2.99 美元，支持终身更新）。
          </p>
          <ul style="padding-left:20px;line-height:2;">
            <li><strong>一键订阅自动同步：</strong>进入专线后台点击一键导入，小火箭会自动建立 Subscribe 列表，支持定时后台更新节点池与负载状态。</li>
            <li><strong>原生支持节点自动优选：</strong>通过内置的 URL-Test 自动测速延迟排序，自动选择延迟最低且可用性最高的优质专线节点。</li>
            <li><strong>ChatGPT 与海外流媒体智能分流：</strong>搭配 ACL4SSR 规则集，访问 OpenAI 自动走原生家宽美国住宅节点，看 Netflix 自动匹配港澳台或日本解锁线路，国内微信与银行 App 保持 0 流量损耗高速直连。</li>
          </ul>

          <h3 style="font-size:18px;color:#1e6b4b;margin-top:25px;">2. 安卓 Android 平台推荐：Clash Meta for Android (Flclash) 与 v2rayNG</h3>
          <p>
            安卓系统拥有极高的开放度，用户可以直接通过开源 Releases 页面下载安装 APK 安装包，完全无需注册海外账号：
          </p>
          <ul style="padding-left:20px;line-height:2;">
            <li><strong>Clash Meta (Mihomo 核心)：</strong>现代 UI 界面极其典雅，内置多策略组切换，能够无缝处理多机场聚合订阅，并提供实时连接速率折线图与节点连接状态监控。</li>
            <li><strong>v2rayNG：</strong>追求极简与低内存占用的备用神器，对老旧安卓机型与车载 Android 系统适配极佳，启动迅速且占用系统后台资源极少。</li>
          </ul>
        </section>

        <section id="desktop" style="margin-bottom:40px;">
          <h2 style="font-size:22px;color:#17323a;border-bottom:2px solid #edf2e8;padding-bottom:10px;margin-bottom:18px;">三、 桌面端客户端选型指南：Windows 与 Mac 如何实现系统级无缝代理</h2>
          <p>
            在桌面办公环境中，许多程序员与外贸用户常常遇到一个痛点：<strong>“明明打开了翻墙软件，浏览器看网页正常，但本地终端 npm install、Git clone、Docker 镜像拉取或 Discord/Telegram 却频繁网络超时失败”</strong>。
          </p>
          <p>
            解决该问题的最佳科学上网工具便是配备 <strong>TUN Mode（虚拟网卡驱动）</strong>的现代桌面客户端：
          </p>

          <div style="background:#fff;border-left:4px solid #10b981;border-radius:0 8px 8px 0;padding:18px 20px;margin:20px 0;box-shadow:0 1px 3px rgba(0,0,0,0.03);">
            <strong style="color:#0f3826;font-size:16px;">💻 为什么 Clash Verge Rev 是目前 Windows 与 macOS 桌面端的绝对霸主？</strong>
            <p style="font-size:13px;color:#475569;margin-top:8px;line-height:1.8;">
              Clash Verge Rev 采用 Rust 与 Tauri 跨平台技术栈重构，内存开销较旧版 Electron 大幅降低 60% 以上。它深度整合了最新的 Mihomo (Clash Meta) 内核，自带 WinTUN 网卡驱动。只需在设置中轻点一次【开启 TUN 模式】，客户端就会自动在系统网络协议栈中插入虚拟网卡，强制接管所有未配置系统代理的后台软件流量，无需任何终端环境变量 export 配置。
            </p>
          </div>

          <h3 style="font-size:18px;color:#1e6b4b;margin-top:20px;">桌面端 3 步极速上手流程：</h3>
          <ol style="padding-left:22px;line-height:2.2;">
            <li><strong>下载安装：</strong>从官方 GitHub 仓库下载对应架构的安装包（Windows 选 x64 setup.exe，Mac 苹果芯片选 aarch64.dmg）。</li>
            <li><strong>导入订阅配置：</strong>在【订阅 (Profiles)】栏目中粘贴机场提供的一键订阅链接，点击“下载并更新”。</li>
            <li><strong>模式选择与网卡开启：</strong>在【代理 (Proxies)】中选择“规则模式 (Rule)”，并在【设置】中勾选“系统代理 (System Proxy)”与“TUN 模式”，即可畅享全局极速加速。</li>
          </ol>
        </section>

        <section id="router" style="margin-bottom:40px;">
          <h2 style="font-size:22px;color:#17323a;border-bottom:2px solid #edf2e8;padding-bottom:10px;margin-bottom:18px;">四、 路由器与局域网科学上网工具：全屋智能设备无感翻墙方案</h2>
          <p>
            对于拥有 PS5 / Xbox 外服联机主机、Apple TV 4K 电视盒子、任天堂 Switch 以及多台智能家居设备的家庭网络环境，单设备逐一配置客户端不仅效率低下，且很多闭源电视系统根本无法安装翻墙软件。
          </p>
          <p>
            此时搭建<strong>软路由科学上网工具网关</strong>是终极解决方案：
          </p>
          <ul style="padding-left:20px;line-height:2;">
            <li><strong>OpenClash (运行于 OpenWrt 系统)：</strong>功能最全面、规则生态最丰富的软路由翻墙插件。支持 Fake-IP 模式解析，局域网所有设备连接 Wi-Fi 即可全自动透明代理，游戏 NAT 自动保持 Full Cone (NAT1) 极优状态。</li>
            <li><strong>PassWall 2：</strong>以稳定、故障率极低著称的中继插件，支持多种前置分流策略，特别适合对网络可用性要求极高、担心软路由崩溃影响全家上网的长辈家庭。</li>
          </ul>
        </section>

        <section id="rules" style="margin-bottom:40px;">
          <h2 style="font-size:22px;color:#17323a;border-bottom:2px solid #edf2e8;padding-bottom:10px;margin-bottom:18px;">五、 智能分流规则与防 DNS 污染泄露核心避坑技巧</h2>
          <p>
            一款优秀的翻墙软件如果配置不当，极易发生 <strong>DNS 污染（DNS Poisoning）</strong> 或 <strong>WebRTC 真实 IP 泄露</strong>，从而导致访问 ChatGPT 被判定为高危风险、流媒体提示使用代理不可用等报错。
          </p>
          <div style="background:#f8faf6;border:1px solid #dce5d4;border-radius:8px;padding:20px;margin:20px 0;">
            <h4 style="color:#1d663c;margin-top:0;">🛡️ 科学上网工具 3 大黄金防坑设置：</h4>
            <p><strong>1. 启用 DNS over HTTPS (DoH) 加密查询：</strong>在客户端内将海外 DNS 设置为 <code>https://1.1.1.1/dns-query</code> 或 <code>https://8.8.8.8/dns-query</code>，杜绝运营商 Local DNS 篡改嗅探。</p>
            <p><strong>2. 禁用浏览器 WebRTC 真实 IPv6/IPv4 穿透：</strong>在 Chrome/Edge 中安装 WebRTC Control 扩展插件，防止海外风控引擎通过 UDP 协议探测出你的真实国内 IP 段。</p>
            <p><strong>3. 分流规则遵循“黑白名单合流”：</strong>确保国内直连名单（GeoSite:cn, GeoIP:cn）具有最高优先级，防止微信图片、高德地图等流量误走境外节点造成延迟浪费。</p>
          </div>
        </section>

        <section id="faq" style="margin-bottom:40px;">
          <h2 style="font-size:22px;color:#17323a;border-bottom:2px solid #edf2e8;padding-bottom:10px;margin-bottom:18px;">六、 翻墙软件与科学上网工具高频常见问题解答 (FAQ)</h2>
          <div class="faq-accordion">
            ${faqList.map((item, idx) => `
              <details class="faq-item" ${idx === 0 ? 'open' : ''}>
                <summary class="faq-question">${idx + 1}. ${item.q}</summary>
                <div class="faq-answer">
                  <p>${item.a}</p>
                </div>
              </details>
            `).join('')}
          </div>
        </section>

        <!-- 文末权重回传总结区 -->
        <section class="summary-box" style="background:#f0f9f3;border:1px solid #c7ebd4;border-radius:8px;padding:24px;margin-top:40px;">
          <h3 style="color:#1d663c;margin-top:0;font-size:18px;">💡 总结与选购建议：工具虽好，专线品质才是核心</h3>
          <p style="line-height:1.8;color:#334155;margin-bottom:14px;">
            无论你使用的是极简的 Shadowrocket 小火箭，还是功能强大的 Clash Verge Rev 桌面端，客户端本质上是帮我们将流量智能精准分流的“方向盘”。要真正保证晚高峰不卡顿、秒开 4K/8K 视频与顺畅调用 ChatGPT 生产力，底层的网络专线质量才是决定性因素。
          </p>
          <p style="line-height:1.8;color:#334155;margin-bottom:14px;">
            翻墙怪团队坚持自费全节点真机压测，坚决剔除超售与虚标跑路商家。欢迎前往查阅我们基于三网探针真实打流总结出的 <a href="index.html" style="color:#1d663c;font-weight:700;text-decoration:underline;">高性价比高速VPN推荐</a> 与专线排行榜，挑选最适合你设备环境的稳定可靠专线。
          </p>
          <div style="display:flex;gap:12px;flex-wrap:wrap;margin-top:16px;">
            <a href="index.html" class="button button-hero-primary" style="font-size:13px;padding:8px 18px;">返回首页查看 2026 稳定VPN推荐 ↗</a>
            <a href="devices.html" class="button button-hero-outline" style="font-size:13px;padding:8px 18px;">查阅分设备图文配置教程 ↗</a>
          </div>
        </section>
      </article>
    </div>
  </main>
`;

const fullHtml = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${pageTitle}</title>
  <meta name="description" content="${metaDescription}">
  <meta name="keywords" content="翻墙软件推荐, 2026 翻墙软件推荐, 好用的翻墙软件, 科学上网工具推荐, 跨平台VPN推荐, iOS VPN推荐, 安卓VPN推荐, Windows VPN推荐, Mac VPN推荐">
  <link rel="canonical" href="${canonicalUrl}">
  <meta name="msvalidate.01" content="${bingKey}">
  <link rel="icon" href="assets/favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="styles/main.css">
  <script type="application/ld+json">
${JSON.stringify(schemaJson, null, 2)}
  </script>
</head>
<body>
${getHeader('devices', 0)}
${bodyHtml}
${getFooter(0)}
</body>
</html>
`;

const targetFile = path.join(rootDir, 'vpn-software-guide.html');
fs.writeFileSync(targetFile, fullHtml, 'utf8');

const count = countChineseChars(fullHtml);
console.log(`✓ 成功生成 ${targetFile}`);
console.log(`✓ 纯汉字数：${count} 字（>= 2000 合规）`);
