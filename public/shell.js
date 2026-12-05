// ============================================================================
// 千家智建 1000home.com — 全站频道骨架与交互弹窗挂载层 (UI Shell Layer v4.0)
// 升级包含：1) 参照 taocross.world 的 10 国语言全量实时切换顶栏
//           2) 首页 1 分钟卡通形象代言（智建小Q）中英双语注释+中文讲解产品宣传片剧场
//           3) 专门面向大模型与智能体的【智能体/MCP接口】实时连接与演练频道
// ============================================================================
(function () {
  var root = document.getElementById("qjAppRoot");
  if (!root) return;

  root.innerHTML = `
  <!-- 顶部创始人与合作伙伴路演快捷视角切换栏 -->
  <div class="demo-Ribbon">
    <div class="demo-Ribbon-left">
      <span class="pulse-dot"></span>
      <strong>千家智建 1000home.com 全功能交互演示平台 (DEMO)</strong>
      <span style="opacity:0.78;">| 核心底座：Gemini 多模态推理 + Grok 动态供应链检索 + 受控 RSI | 2027 成都全球运营启航</span>
    </div>
    <div class="demo-role-pills">
      <span style="opacity:0.82;">切换路演视角：</span>
      <button class="role-pill active" data-role="guest" onclick="switchDemoRole('guest')">👤 访客/新业主</button>
      <button class="role-pill" data-role="vip" onclick="switchDemoRole('vip')">💎 VIP年费会员 ($5,000/年)</button>
      <button class="role-pill" data-role="vendor" onclick="switchDemoRole('vendor')">🏭 厂商/集成商交响应书</button>
      <button class="role-pill" data-role="admin" onclick="switchDemoRole('admin')">🛡️ 创始人总控后台</button>
      <button class="role-pill" onclick="resetDemoData()">🔄 重置数据</button>
    </div>
  </div>

  <!-- 参照 taocross.world：10 国语言全量即时切换栏（界面 + 正文 + 12份报价大表 + 导出附件全量生效） -->
  <div class="lang-switcher-bar">
    <div class="lang-switcher-inner">
      <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
        <span style="color:#38bdf8;font-weight:700;">🌐 十语种全量语言中心：</span>
        <span style="opacity:0.82;">覆盖界面标题、正文、平面图纸、12份产品报价表及CSV/合同导出附件</span>
      </div>
      <div class="lang-pills-wrap no-i18n" id="globalLangBar">
        <button class="lang-pill active" data-lang="zh-CN" onclick="switchLanguage('zh-CN')">🇨🇳 简体中文</button>
        <button class="lang-pill" data-lang="zh-TW" onclick="switchLanguage('zh-TW')">🇭🇰 繁體中文</button>
        <button class="lang-pill" data-lang="en" onclick="switchLanguage('en')">🇺🇸 English</button>
        <button class="lang-pill" data-lang="ja" onclick="switchLanguage('ja')">🇯🇵 日本語</button>
        <button class="lang-pill" data-lang="ko" onclick="switchLanguage('ko')">🇰🇷 한국어</button>
        <button class="lang-pill" data-lang="fr" onclick="switchLanguage('fr')">🇫🇷 Français</button>
        <button class="lang-pill" data-lang="de" onclick="switchLanguage('de')">🇩🇪 Deutsch</button>
        <button class="lang-pill" data-lang="es" onclick="switchLanguage('es')">🇪🇸 Español</button>
        <button class="lang-pill" data-lang="ru" onclick="switchLanguage('ru')">🇷🇺 Русский</button>
        <button class="lang-pill" data-lang="ar" onclick="switchLanguage('ar')">🇸🇦 العربية</button>
      </div>
    </div>
  </div>

  <!-- 主站导航栏 -->
  <header class="site-header">
    <div class="header-inner">
      <div class="brand-logo" onclick="appNav('home')">
        <div class="logo-mark no-i18n">千</div>
        <div class="brand-text">
          <h1>千家智建 1000home.com</h1>
          <span>千家智客26年积淀 · 智慧建筑垂直大模型与空间智能体</span>
        </div>
      </div>

      <nav class="main-nav">
        <button class="nav-btn active" data-view="home" onclick="appNav('home')">首页总览</button>
        <button class="nav-btn" data-view="studio" onclick="appNav('studio')">
          AI方案与图纸 <span class="nav-badge">免费出方案</span>
        </button>
        <button class="nav-btn" data-view="quotes" onclick="appNav('quotes')">
          详细报价清单库 <span class="nav-badge gold">12份明细</span>
        </button>
        <button class="nav-btn" data-view="ecosystem" onclick="appNav('ecosystem')">品牌与集成商</button>
        <button class="nav-btn" data-view="matchmaking" onclick="appNav('matchmaking')">
          项目需求对接 <span class="nav-badge emerald" id="navRfxBadge">1单/3响应</span>
        </button>
        <button class="nav-btn" data-view="agent" onclick="appNav('agent')">AI智能体&amp;专家</button>
        <button class="nav-btn" data-view="connector" onclick="appNav('connector')">
          智能体/MCP接口 <span class="nav-badge emerald">实时连接</span>
        </button>
        <button class="nav-btn" data-view="retrofit" onclick="appNav('retrofit')">
          现有建筑节能降碳估算 <span class="nav-badge emerald">28%实例</span>
        </button>
        <button class="nav-btn" data-view="futurelab" onclick="appNav('futurelab')">
          🧠 六席总工AI驾驶舱 <span class="nav-badge gold">6大专舱</span>
        </button>
        <button class="nav-btn" data-view="pricing" onclick="appNav('pricing')">
          会员订阅 <span class="nav-badge gold">$5,000/年</span>
        </button>
        <button class="nav-btn" data-view="user-admin" onclick="appNav('user-admin')">用户后台</button>
        <button class="nav-btn" data-view="sys-admin" onclick="appNav('sys-admin')">管理后台</button>
        <button class="nav-btn" data-view="help" onclick="appNav('help')">帮助</button>
      </nav>

      <div class="header-actions" id="headerAuthArea"></div>
    </div>
  </header>

  <main class="main-container">
    <!-- ==================== 频道 1：网站首页总览 ==================== -->
    <section id="view-home" class="view-section active">
      <div class="hero-card">
        <div class="hero-grid">
          <div>
            <div class="hero-eyebrow">🚀 始于1998千家论坛 · 扎根智能建筑行业26年一手供应链真值驱动</div>
            <h2 class="hero-title">
              面向全球商业与公共建筑的<br /><em>智慧建筑垂直大模型</em>与空间智能体平台
            </h2>
            <p class="hero-desc">
              在线输入建筑需求，秒级获取符合国标强条与国际 LEED/WELL 标准的<strong>免费智慧建筑设计方案、建筑外观与智能化点位平面图、12份全量产品与配件级详细报价清单</strong>，精准匹配优选供应厂商品牌与本地 TOP3 系统集成服务商，支持 10 国语言全量切换与外部大模型 MCP 实时调用。
            </p>
            <div class="hero-cta-row">
              <button class="btn btn-primary btn-lg" onclick="appNav('studio')">⚡ 在线提交项目需求 · 免费获取设计方案</button>
              <button class="btn btn-gold btn-lg" onclick="appNav('quotes')">📋 审阅 12 份详细产品报价清单 (220项明细)</button>
              <button class="btn btn-emerald btn-lg" onclick="appNav('connector')">🔌 大模型 / MCP 智能体专用接口</button>
              <button class="btn btn-lg" style="background:linear-gradient(135deg,#0d9488,#047857);color:#fff;box-shadow:0 2px 10px rgba(13,148,136,0.35);" onclick="appNav('retrofit')">🌿 现有建筑节能降碳空间估算</button>
              <button class="btn btn-lg" style="background:linear-gradient(135deg,#1e3a8a,#6d28d9);color:#fff;box-shadow:0 2px 12px rgba(109,40,217,0.38);" onclick="appNav('futurelab')">🧠 六席总工 AI 设计舱与决策驾驶舱</button>
            </div>
            <div class="stats-strip">
              <div class="stat-item"><strong>26 年</strong><span>千家智客行业深耕 (1998–2026)</span></div>
              <div class="stat-item"><strong>38.6 万+</strong><span>方快3/报价优选历史方案报价库</span></div>
              <div class="stat-item"><strong>10 语种</strong><span>全站界面/报价表/导出附件全量互通</span></div>
              <div class="stat-item"><strong>210,000 家</strong><span>全国系统集成商 532 评估底库</span></div>
            </div>
          </div>

          <div class="hero-quick-panel">
            <h3>
              <span>🎯 三个典型行业需求 DEMO 一键体验</span>
              <span class="tag tag-green">含外观+平面图+3×3报价单</span>
            </h3>
            <div class="preset-scenario-card" onclick="selectStudioPreset('commercial', true, 'overview')">
              <h4><span>🏢 场景一：超高层写字楼与商业综合体</span><span style="color:#38bdf8;">12.8万㎡ →</span></h4>
              <p>广州琶洲·粤港澳数智金融中心 | 霍尼韦尔/海尔BA + 康普万兆 + 达实人脸派梯 + 经济/推荐/旗舰3档报价</p>
            </div>
            <div class="preset-scenario-card" onclick="selectStudioPreset('hospital', true, 'overview')">
              <h4><span>🏥 场景二：大型三甲综合智慧医院</span><span style="color:#34d399;">9.6万㎡ →</span></h4>
              <p>广州国际智慧医疗医学中心 | 24间百级洁净手术室压差自控 + 视声GVS医护对讲 + 康普全屏蔽布线</p>
            </div>
            <div class="preset-scenario-card" onclick="selectStudioPreset('park', true, 'overview')">
              <h4><span>🌱 场景三：近零碳 AI 智算与科创产业园</span><span style="color:#fbbf24;">16.5万㎡ →</span></h4>
              <p>大湾区/天府近零碳科创总部园 | 海尔磁悬浮冷站 + 欢联机房预端接光配 + 施耐德碳直测 + 公寓智控</p>
            </div>
            <div style="font-size:11.5px;color:#94a3b8;margin-top:8px;text-align:center;">
              点击任一行业卡片，即刻查看建筑外观效果图、带智能化设计点位的平面图、细化产品清单与推荐集成商
            </div>
          </div>
        </div>
      </div>

      <!-- 新增：1分钟卡通代言人“智建小Q”中英双语注释+中文讲解产品宣传片剧场 -->
      <div class="promo-theater-card">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:16px;">
          <div>
            <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:4px;">
              <span class="tag tag-gold">🎬 60秒官方科普级产品宣传片</span>
              <span class="tag tag-blue">卡通顾问“智建小Q”形象代言 · 中文讲解 + 中英双语注释</span>
            </div>
            <h3 style="font-size:20px;color:#fff;">1 分钟读懂千家智建：智能建筑业主与投资管理方的 AI 首席供应链顾问</h3>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button class="btn btn-gold btn-sm" onclick="playPromoWithVoice()">🔊 播放视频并同步开启中文语音讲解</button>
            <button class="btn btn-outline btn-sm" style="background:rgba(255,255,255,0.1);color:#fff;border-color:rgba(255,255,255,0.3);" onclick="stopPromoVoice()">⏹ 停止语音</button>
            <a class="btn btn-emerald btn-sm" href="./promo-1min.mp4" download="千家智建1000home_1分钟中英双语卡通宣传片.mp4">⬇ 下载 MP4 宣传片</a>
          </div>
        </div>

        <div class="promo-theater-grid">
          <div>
            <video id="qjPromoVideo" src="./promo-1min.mp4" controls preload="metadata" playsinline style="width:100%;border-radius:12px;border:1px solid rgba(255,255,255,0.18);background:#071936;display:block;"></video>
            <div id="promoVoiceStatus" style="margin-top:8px;font-size:12px;color:#93c5fd;display:flex;justify-content:space-between;flex-wrap:wrap;gap:6px;">
              <span>💡 提示：点击右上角【播放视频并同步开启中文语音讲解】，可体验“智建小Q”中文旁白同步播报！</span>
              <span class="no-i18n">1280×720 HD · 60.0s · Bilingual CN/EN</span>
            </div>
          </div>

          <div style="display:grid;gap:8px;">
            <div style="font-size:12.5px;color:#cbd5e1;font-weight:600;margin-bottom:2px;">🎯 点击分镜章节直接跳转对应讲解画面（专为建筑业主与投资方定制）：</div>
            <div class="promo-chapter-item" onclick="seekPromoChapter(0)">
              <span class="promo-time-badge no-i18n">00:00</span>
              <div>
                <strong style="font-size:13px;color:#fff;">第1幕 · 直击业主与投资方三大痛点</strong>
                <div style="font-size:11.5px;color:#cbd5e1;">设计周期漫长、非标报价黑箱、恶意低价竞标导致后期运维失控</div>
              </div>
            </div>
            <div class="promo-chapter-item" onclick="seekPromoChapter(9)">
              <span class="promo-time-badge no-i18n">00:09</span>
              <div>
                <strong style="font-size:13px;color:#fff;">第2幕 · 千家智客26年数据底座与垂类大模型</strong>
                <div style="font-size:11.5px;color:#cbd5e1;">融合38.6万套工程报价真值、1万+监测品牌与21万家集成商532底库</div>
              </div>
            </div>
            <div class="promo-chapter-item" onclick="seekPromoChapter(19)">
              <span class="promo-time-badge no-i18n">00:19</span>
              <div>
                <strong style="font-size:13px;color:#fff;">第3幕 · 第一步：免费生成方案、图纸与12份清单</strong>
                <div style="font-size:11.5px;color:#cbd5e1;">秒出外观与CAD平面图，列明子产品线、国产/进口配件与国标强条</div>
              </div>
            </div>
            <div class="promo-chapter-item" onclick="seekPromoChapter(31)">
              <span class="promo-time-badge no-i18n">00:31</span>
              <div>
                <strong style="font-size:13px;color:#fff;">第4幕 · 第二步：在线需求对接与防恶竞清标</strong>
                <div style="font-size:11.5px;color:#cbd5e1;">直连霍尼韦尔/康普/海康等原厂与广州佳都/高新兴/宏景，降本15%+</div>
              </div>
            </div>
            <div class="promo-chapter-item" onclick="seekPromoChapter(42)">
              <span class="promo-time-badge no-i18n">00:42</span>
              <div>
                <strong style="font-size:13px;color:#fff;">第5幕 · 第三步：AI+国标专家护航与全周期ESG降碳</strong>
                <div style="font-size:11.5px;color:#cbd5e1;">支持10语种切换与智能体MCP连接，建成后持续巡检节能降碳24%以上</div>
              </div>
            </div>
            <div class="promo-chapter-item" onclick="seekPromoChapter(52)">
              <span class="promo-time-badge no-i18n">00:52</span>
              <div>
                <strong style="font-size:13px;color:#fff;">第6幕 · 价值总结：上线即享10倍顾问投资回报</strong>
                <div style="font-size:11.5px;color:#cbd5e1;">$5,000/年订阅即刻启用 · 2027中国成都全球运营总部铁三角共创</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 首页：现有建筑节能降碳空间估算快捷展示卡（内置北方28%标杆 + 成都高新园区补贴样板） -->
      <div class="card" style="margin-bottom:24px;border-left:5px solid #059669;background:linear-gradient(95deg,#f0fdf4 0%,#eff6ff 55%,#ffffff 100%);">
        <div class="card-header" style="margin-bottom:4px;">
          <div>
            <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:6px;">
              <span class="tag tag-green">🌿 既有存量建筑 AI 诊断模块</span>
              <span class="tag tag-gold">★ 标杆一：北方12层政府办公大楼 · 综合节能率 28.0% · 年省 ¥66.64万</span>
              <span class="tag tag-blue">🐼 标杆二：成都高新区3.6万㎡科创园公建 · 市区补贴 ¥102万 · 1.99年极速回本</span>
            </div>
            <h3 class="card-title">现有建筑节能降碳空间估算与蓉城政策补贴精算中心</h3>
            <p class="section-subtitle">录入建筑地点、面积、楼层、功能、始建年度与当前能耗账单，勾选 ≥2 项措施，自动核算节能降碳空间、成都市住建/经信/高新区财政补贴冲抵净投资及 EPC / 合同能源管理（EMC）实施方案</p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button class="btn btn-primary btn-sm" onclick="openRetrofitWithPreset('chengdu_park_hub')">🐼 查看蓉城专属补贴样板</button>
            <button class="btn btn-emerald btn-sm" onclick="openRetrofitWithPreset('north_gov_12f')">🏛️ 北方28%政府楼实例 →</button>
          </div>
        </div>
      </div>

      <!-- 首页：六席总工 AI 智能体设计舱与投委会驾驶舱展示卡 -->
      <div class="card" style="margin-bottom:24px;border-left:5px solid #6d28d9;background:linear-gradient(95deg,#090d16 0%,#1e3a8a 48%,#31102f 82%,#064e3b 100%);color:#fff;">
        <div class="card-header" style="margin-bottom:10px;">
          <div style="max-width:820px;">
            <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:6px;">
              <span class="tag tag-gold">🧠 六席总工并行会审智能体舰队 (Shared Spatial Blackboard)</span>
              <span class="tag tag-blue">神经符号 Z3 SMT 一票否决</span>
              <span class="tag tag-green">38.6万套底库 TCO + CFO 红军极限挑刺</span>
            </div>
            <h3 class="card-title" style="color:#fff;">千家智建“六席总工 AI 智能体”专项设计舱与投委会决策驾驶舱</h3>
            <p class="section-subtitle" style="color:#cbd5e1;">每个总工 Agent 均配备独立动态赛博工程总图、交互推演算子与可导出清标账本——点击下方任意席位即可直达对应驾驶舱：</p>
          </div>
        </div>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(265px,1fr));gap:8px;">
          <button class="btn btn-sm" style="background:rgba(30,58,138,0.85);color:#fff;text-align:left;justify-content:flex-start;" onclick="openFutureLabMode('r2b')">① 🤖 机器人动线师：R2B硅基友好建筑舱 →</button>
          <button class="btn btn-sm" style="background:rgba(6,95,70,0.85);color:#fff;text-align:left;justify-content:flex-start;" onclick="openFutureLabMode('pedf')">② ⚡ 光储能源总工：PEDF+V2G微电网舱 →</button>
          <button class="btn btn-sm" style="background:rgba(15,23,42,0.9);color:#fff;border:1px solid rgba(56,189,248,0.4);text-align:left;justify-content:flex-start;" onclick="openFutureLabMode('isac')">③ 📡 通感安全架构师：Wi-Fi 7/SPE/零信任舱 →</button>
          <button class="btn btn-sm" style="background:rgba(127,29,29,0.85);color:#fff;text-align:left;justify-content:flex-start;" onclick="openFutureLabMode('smt')">④ 🛡️ 国标消防总监：Z3 SMT一票否决舱 →</button>
          <button class="btn btn-sm" style="background:rgba(88,28,135,0.85);color:#fff;text-align:left;justify-content:flex-start;" onclick="openFutureLabMode('tco')">⑤ 💎 阳光造价精算师：10年TCO与补贴舱 →</button>
          <button class="btn btn-sm" style="background:rgba(131,24,67,0.85);color:#fff;text-align:left;justify-content:flex-start;" onclick="openFutureLabMode('redteam')">⑥ 🎯 投委会红军挑刺官：VE砍泡沫与IRR舱 →</button>
        </div>
      </div>

      <!-- 首页 12 份详细产品清单快捷导航矩阵 -->
      <div class="card" style="margin-bottom:24px;border-left:5px solid #d97706;">
        <div class="card-header">
          <div>
            <h3 class="card-title">📋 12 份工程级详细产品配置与阳光报价清单库（3×3 行业三档方案报价 + 3 份正式响应报价）</h3>
            <p class="section-subtitle">逐项列明主设备【品牌 + 系统解决方案子品牌/产品线】、配件辅材【国产 / 进口】宽泛标签，以及关键技术指标与国际/国家标准（共 220 条工程细目）</p>
          </div>
          <button class="btn btn-gold btn-sm" onclick="appNav('quotes')">进入全屏报价清单中心 →</button>
        </div>
        <div id="homeQuotesQuickGrid"></div>
      </div>

      <div class="card" style="margin-bottom:24px;">
        <div class="card-header">
          <div>
            <h3 class="card-title">🏗️ 三大行业标杆示范项目：建筑外观图与智能化工程平面图</h3>
            <p class="section-subtitle">每个项目均配备专属建筑外观效果图、可按子系统分层高亮的智能化设计平面图、产品清单（BOM）与广州推荐集成商</p>
          </div>
          <button class="btn btn-primary btn-sm" onclick="appNav('studio')">进入双栏 AI 设计工坊 →</button>
        </div>
        <div class="grid-3" id="homeProjectVisuals"></div>
      </div>

      <div class="card" style="margin-bottom:24px;">
        <div class="card-header">
          <div>
            <h3 class="card-title">🏅 核心关联供应厂商品牌矩阵（阳光市场销售价 · 杜绝低价恶意竞争）</h3>
            <p class="section-subtitle">涵盖楼宇自控（霍尼韦尔、海尔智能楼宇）、综合布线（康普、欢联）、安防（海康威视）、门禁（深圳达实）、能源（施耐德）、照明（HDL）、智能家居/空间（视声）</p>
          </div>
          <button class="btn btn-outline btn-sm" onclick="appNav('ecosystem')">查看完整三维价格策略库 →</button>
        </div>
        <div class="grid-3" id="homeBrandShowcase"></div>
      </div>

      <div class="card" style="margin-bottom:24px;">
        <div class="card-header">
          <div>
            <h3 class="card-title">🤝 本地一体化交付优选集成服务商示范（以广州为例推荐三强）</h3>
            <p class="section-subtitle">推荐：佳都科技集团股份有限公司、高新兴科技集团股份有限公司、广东宏景科技股份有限公司</p>
          </div>
          <button class="btn btn-emerald btn-sm" onclick="appNav('matchmaking')">在线发起【项目需求对接】 →</button>
        </div>
        <div class="grid-3" id="homeGzIntegrators"></div>
      </div>

      <div class="grid-2">
        <div class="card">
          <h3 class="card-title" style="margin-bottom:10px;">🎓 国家级国标起草人泰斗智库（AI+专家碳硅融合底座）</h3>
          <p style="font-size:13px;color:#475569;margin-bottom:12px;">
            千家智建将向忠宏总顾问及国内权威国标主编专家的审查规则直接蒸馏入模型，并在复杂项目节点介入人工把关：
          </p>
          <div style="font-size:12.5px;color:#334155;display:grid;gap:7px;">
            <div>• <strong>向忠宏</strong>（千家智客创始人、CIBIS峰会总策划，曾服务国寿嘉园、万科、朗诗、施耐德等数十家名企）</div>
            <div>• <strong>程大章</strong>（同济大学教授/博导，《智能建筑施工及验收规范》《智能建筑评估标准》主编）</div>
            <div>• <strong>张文才</strong>（中国建筑设计研究院副总工、住建部建筑智能化专委会主任委员，《智能建筑设计标准》编审）</div>
            <div>• <strong>张 宜</strong>（中建标协信息通信专委会秘书长，《综合布线系统工程设计规范》及《建筑智能化技术招标书范本》主编）</div>
            <div>• <strong>赵济安 / 赵哲身 / 段淳林</strong>（智能建筑权威赵济安、建筑节能特贴教授赵哲身、华南理工品牌所长段淳林）</div>
          </div>
        </div>

        <div class="card" style="background:linear-gradient(135deg,#0f294a,#1e3a8a);color:#fff;">
          <span class="tag tag-gold" style="margin-bottom:10px;">2027 天府之国 · 全球运营新篇章</span>
          <h3 style="font-size:19px;margin-bottom:10px;">🏛️ 落户中国软件名城成都 · 打造“铁三角”本地共创标杆</h3>
          <p style="font-size:13px;color:#dbeafe;line-height:1.7;margin-bottom:14px;">
            依托成都在软件研发与 AI 服务创新领域的全国领先土壤，千家智建携 26 年行业公信力实现<strong>“上线首日即拥有首批付费订阅客户”</strong>，联合本地<strong>方案设计与供应链领军伙伴（冯总团队）</strong>及<strong>本地项目集成与运维领军伙伴（鞠总团队）</strong>共建全球运营中心。
          </p>
          <div style="display:flex;gap:10px;flex-wrap:wrap;">
            <button class="btn btn-gold btn-sm" onclick="switchDemoRole('admin')">查看成都铁三角总控台</button>
            <button class="btn btn-outline btn-sm" style="background:transparent;color:#fff;border-color:rgba(255,255,255,0.4);" onclick="appNav('connector')">查看智能体/MCP连接中心</button>
          </div>
        </div>
      </div>
    </section>

    <!-- ==================== 频道 2：AI 方案与图纸工坊 ==================== -->
    <section id="view-studio" class="view-section">
      <div class="studio-layout">
        <div class="card">
          <h3 class="card-title" style="margin-bottom:6px;">📝 在线提交智能建筑项目需求</h3>
          <p class="section-subtitle" style="margin-bottom:14px;">一键切换三大行业预设与三档配置（3×3 共 9 套细化清单实时联动）</p>

          <div class="form-label">快速载入三大行业典型需求模板：</div>
          <div class="scenario-tabs">
            <div class="scenario-tab active" data-preset="commercial" onclick="selectStudioPreset('commercial', false, 'overview')">🏢 商业写字楼</div>
            <div class="scenario-tab" data-preset="hospital" onclick="selectStudioPreset('hospital', false, 'overview')">🏥 三甲医院</div>
            <div class="scenario-tab" data-preset="park" onclick="selectStudioPreset('park', false, 'overview')">🌱 AI科创园</div>
          </div>

          <div>
            <div class="form-group">
              <label class="form-label">项目名称</label>
              <input id="inpProjectName" class="form-control" />
            </div>
            <div class="form-group">
              <label class="form-label">业主 / 投资管理单位</label>
              <input id="inpOwnerOrg" class="form-control" />
            </div>
            <div class="grid-2" style="gap:10px;">
              <div class="form-group">
                <label class="form-label">项目所在城市（匹配集成商）</label>
                <select id="inpCity" class="form-control">
                  <option value="广州">广州（示范推荐3强）</option>
                  <option value="成都">成都（全球总部共创区）</option>
                </select>
              </div>
              <div class="form-group">
                <label class="form-label">总建筑面积 (㎡)</label>
                <input id="inpArea" type="number" min="5000" max="1000000" step="1000" class="form-control" />
              </div>
            </div>
            <div class="form-group">
              <label class="form-label">配置优化档次（实时切换经济/推荐/旗舰三档真实子产品线清单）</label>
              <select id="inpTier" class="form-control" onchange="quickSwitchStudioTier(this.value)">
                <option value="economic">经济实用优选档（严守强标底线 · 控制初投资）</option>
                <option value="standard" selected>绿色高效推荐档（帕累托最优 · 3年节能回本）</option>
                <option value="flagship">国际旗舰标杆档（LEED v5白金 / WELL金级顶配）</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label">项目功能与智能化需求描述</label>
              <textarea id="inpDesc" rows="4" class="form-control"></textarea>
            </div>
            <button type="button" class="btn btn-primary" style="width:100%;padding:11px;" onclick="runAiSchemeGenerator()">
              🧠 启动千家智建垂类大模型 · 生成方案与细化报价单
            </button>
          </div>
        </div>

        <div id="studioArtifactsCanvas"></div>
      </div>
    </section>

    <!-- ==================== 频道 3：12 份工程级详细产品报价清单库 ==================== -->
    <section id="view-quotes" class="view-section">
      <div class="card" style="margin-bottom:20px;background:linear-gradient(95deg,#071936 0%,#0f294a 58%,#1e3a8a 100%);color:#fff;">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:16px;">
          <div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
              <span class="tag tag-gold">共 12 份独立详细报价清单 · 220 条工程细目</span>
              <span class="tag tag-green">支持 10 国语言全量展示与对应语种 CSV/签章单导出</span>
            </div>
            <h2 style="font-size:23px;margin-bottom:6px;">📊 千家智建工程级详细产品清单与阳光报价中心</h2>
            <p style="color:#cbd5e1;font-size:13px;max-width:980px;line-height:1.65;">
              涵盖<strong>三大行业典型需求模板 3×3 九份分档报价单</strong>及<strong>【项目需求对接】三份原厂/本地总集成响应报价单</strong>。清单严格执行三大编制准则：
              ① 明确指出主设备<strong>品牌及系统解决方案子品牌/产品线</strong>；
              ② 配件及未指明品牌辅材统一以<strong>【国产】、【进口】</strong>宽泛标签说明；
              ③ 备注栏突出<strong>关键技术指标与国际/国家标准</strong>合规依据。
            </p>
          </div>
          <div style="display:flex;flex-direction:column;gap:8px;">
            <button class="btn btn-gold" onclick="exportAll12QuotesCsv()">⬇ 一键导出全部 12 份报价总表 (.CSV)</button>
            <button class="btn btn-outline btn-sm" style="background:rgba(255,255,255,0.1);color:#fff;border-color:rgba(255,255,255,0.3);" onclick="appNav('matchmaking')">前往项目需求对接大厅 →</button>
          </div>
        </div>
      </div>

      <div id="quotesMatrixContainer" style="margin-bottom:20px;"></div>
      <div id="activeQuoteDetailContainer"></div>
    </section>

    <!-- ==================== 频道 4：品牌产品库与集成服务商供应库 ==================== -->
    <section id="view-ecosystem" class="view-section">
      <div class="card" style="margin-bottom:24px;">
        <div class="card-header">
          <div>
            <h3 class="card-title">🏭 智能建筑动态品牌产品库（阳光市场报价 · 杜绝低价恶竞）</h3>
            <p class="section-subtitle">品牌厂商按不同地区/行业领域/项目类型给出包含合理利润与品牌溢价的用户采购价</p>
          </div>
          <select id="ecoSubsystemFilter" class="form-control" style="width:240px;" onchange="filterEcoView()">
            <option value="ALL">全部智能化子系统 (9大核心品牌)</option>
            <option value="BA">楼宇自控系统 (霍尼韦尔 / 海尔)</option>
            <option value="PDS">综合布线系统 (康普 / 欢联)</option>
            <option value="SEC">安防视频监控 (海康威视)</option>
            <option value="ACS">门禁与智慧通行 (深圳达实)</option>
            <option value="EMS">能源管理与配电 (施耐德)</option>
            <option value="LGT">智能照明解决方案 (HDL)</option>
            <option value="SPC">智能家居/智慧空间交互 (视声)</option>
          </select>
        </div>
        <div class="grid-3" id="ecoBrandGrid"></div>
      </div>

      <div class="card">
        <div class="card-header">
          <div>
            <h3 class="card-title">🛠️ 本地系统集成服务商供应库（基于千家 532 专业能力评估模型）</h3>
            <p class="section-subtitle">平台给出客观集成安装服务价格参考范围，由集成商、品牌厂商与业主用户共同商定</p>
          </div>
          <select id="ecoCityFilter" class="form-control" style="width:240px;" onchange="filterEcoView()">
            <option value="广州">广州（佳都科技 / 高新兴 / 广东宏景）</option>
            <option value="成都">成都（铁三角标准交付基地及本地优选）</option>
          </select>
        </div>
        <div class="grid-3" id="ecoIntegratorGrid"></div>
      </div>
    </section>

    <!-- ==================== 频道 5：【项目需求对接】在线招采与响应书大厅 ==================== -->
    <section id="view-matchmaking" class="view-section">
      <div class="card" style="margin-bottom:20px;background:linear-gradient(90deg,#0a192f,#1e3a8a);color:#fff;">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:16px;">
          <div>
            <span class="tag tag-gold" style="margin-bottom:6px;">业主直连原厂与本地TOP集成商 · 在线投递响应书与分项报价清单</span>
            <h2 style="font-size:22px;margin-bottom:6px;">🤝 千家智建【项目需求对接】与在线响应中心</h2>
            <p style="color:#cbd5e1;font-size:13.5px;">
              项目需求用户可一键向关联供应商品牌与本地推荐集成商发起对接；厂商与集成服务商可在线提交正式《项目响应书》及逐项产品/工程量清单！
            </p>
          </div>
          <button class="btn btn-gold btn-lg" onclick="openLaunchRfxModal()">+ 发起新的【项目需求对接】</button>
        </div>
      </div>
      <div id="matchmakingListContainer"></div>
    </section>

    <!-- ==================== 频道 6：AI 空间智能体 & 方案设计专家支持 ==================== -->
    <section id="view-agent" class="view-section">
      <div class="chat-shell">
        <div class="chat-main">
          <div style="padding:14px 20px;border-bottom:1px solid #e2e8f0;display:flex;justify-content:space-between;align-items:center;">
            <div>
              <strong style="font-size:15.5px;color:#0a192f;">🤖 千家智建垂类大模型 AI 智能体（支持专家人工无缝介入）</strong>
              <div style="font-size:12px;color:#64748b;">深度融合方快3/报价优选数据、GB 55024强条与12份细化子产品线报价库</div>
            </div>
            <span class="tag tag-green">● 在线深度推理中</span>
          </div>

          <div style="padding:10px 16px;background:#eff6ff;border-bottom:1px solid #dbeafe;display:flex;gap:6px;flex-wrap:wrap;">
            <span style="font-size:12px;color:#1e40af;font-weight:600;line-height:26px;">快捷提问演示：</span>
            <button class="btn btn-outline btn-sm" onclick="sendAgentQuestion('霍尼韦尔WEBs-N4/Spyder和海尔MetaBuilding在12.8万㎡写字楼中如何组合性价比最高？')">霍尼韦尔+海尔BA配单优化</button>
            <button class="btn btn-outline btn-sm" onclick="sendAgentQuestion('广州推荐的佳都科技、高新兴、广东宏景科技三家集成商各自适合什么类型项目？')">广州三家集成商能力对比</button>
            <button class="btn btn-outline btn-sm" onclick="sendAgentQuestion('康普SYSTIMAX与欢联ENJOYLink综合布线如何在三甲医院与产业园项目中混搭配置？')">康普与欢联布线选型建议</button>
            <button class="btn btn-outline btn-sm" onclick="sendAgentQuestion('既有商业建筑如何用施耐德PME和HDL KNX做节能降碳改造并满足财会〔2025〕34号ESG要求？')">存量楼宇ESG降碳方案</button>
          </div>

          <div class="chat-messages" id="agentMessagesBox"></div>

          <div class="chat-input-bar">
            <input id="agentChatInput" class="form-control" placeholder="输入您在方案设计、品牌子产品线报价、国产/进口配件选型或存量ESG运维方面的任何问题..." onkeydown="if(event.key==='Enter')sendAgentQuestion()" />
            <button class="btn btn-primary" onclick="sendAgentQuestion()">发送咨询</button>
          </div>
        </div>

        <div class="card" style="overflow-y:auto;">
          <span class="tag tag-gold" style="margin-bottom:8px;">Human-in-the-Loop 碳硅协同</span>
          <h3 style="font-size:16.5px;color:#0a192f;margin-bottom:6px;">👨‍🏫 呼叫方案设计专家介入解答</h3>
          <p style="font-size:12.5px;color:#475569;margin-bottom:14px;">
            遇到复杂跨系统工艺或独特商务谈判流程时，一键转交千家国家级智库泰斗或成都共创专家组人工复核：
          </p>
          <div class="form-group">
            <label class="form-label">选择指派专家团队</label>
            <select id="expertSelect" class="form-control">
              <option value="向忠宏总顾问 + 成都冯总方案供应链专家组">向忠宏总顾问 + 成都冯总方案与供应链组</option>
              <option value="成都鞠总标准集成交付与运维专家组">成都鞠总集成安装定额与联调专家组</option>
              <option value="程大章 / 张文才教授（国家级公建与绿建泰斗）">程大章 / 张文才教授（国家级绿建与国标审定）</option>
              <option value="张宜秘书长（综合布线与招标书范本主编）">张宜秘书长（万兆布线与招标文件把关）</option>
              <option value="赵哲身教授（BAS节能建模与冷站调优泰斗）">赵哲身教授（高效冷站与存量节能诊断）</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">需专家人工介入的复杂商务/技术诉求</label>
            <textarea id="expertIssueInput" rows="3" class="form-control" placeholder="例如：请专家协助审定洁净手术室压差联调验收节点及跨品牌接口责任条款..."></textarea>
          </div>
          <button class="btn btn-gold" style="width:100%;margin-bottom:18px;" onclick="escalateToHumanExpert()">
            ⚡ 提交专家人工介入工单
          </button>

          <h4 style="font-size:13.5px;color:#0a192f;margin-bottom:8px;">📌 近期专家人工复核记录</h4>
          <div id="expertTicketList"></div>
        </div>
      </div>
    </section>

    <!-- ==================== 新增频道 7：大模型与智能体 / MCP 专用调用接口与接入引导 ==================== -->
    <section id="view-connector" class="view-section">
      <div id="connectorHubRoot"></div>
    </section>

    <!-- ==================== 新增频道 8：现有建筑节能降碳空间估算与实施顾问 ==================== -->
    <section id="view-retrofit" class="view-section">
      <div id="retrofitModuleRoot"></div>
    </section>

    <!-- ==================== 新增频道 9：未来十年 R2B 机器人友好建筑 & 光储直柔微电网双设计舱 ==================== -->
    <section id="view-futurelab" class="view-section">
      <div id="futureLabRoot"></div>
    </section>

    <!-- ==================== 频道 8：会员订阅与年费购买中心 ($5,000/年) ==================== -->
    <section id="view-pricing" class="view-section">
      <div style="text-align:center;max-width:760px;margin:0 auto 28px;">
        <span class="tag tag-gold" style="margin-bottom:8px;">上线即享千家26年供应链顾问特权 · 10倍以上工程顾问ROI</span>
        <h2 style="font-size:28px;color:#0a192f;margin-bottom:8px;">千家智建 1000home.com 订阅式顾问会员体系</h2>
        <p style="color:#475569;font-size:14.5px;">面向国内及全球智能建筑、绿色建筑、健康建筑业主用户和投资、运营、管理方提供全生命周期 AI+专家顾问服务</p>
      </div>

      <div class="grid-3" style="margin-bottom:28px;">
        <div class="card">
          <span class="tag">L0 免费引流体验</span>
          <h3 style="font-size:20px;margin:10px 0 6px;">免费概念探索版</h3>
          <div style="font-size:30px;font-weight:800;color:#0a192f;margin-bottom:14px;">$0 <span style="font-size:13px;font-weight:500;color:#64748b;">/ 永久开放</span></div>
          <div style="font-size:13px;color:#334155;display:grid;gap:8px;margin-bottom:20px;">
            <div>✓ 在线提交需求获取免费初步设计方案</div>
            <div>✓ 查看项目建筑外观与智能化平面图预览</div>
            <div>✓ 在线浏览 12 份详细产品配置与市场初步估价参考</div>
            <div>✓ 浏览关联品牌与本地推荐集成服务商名单</div>
          </div>
          <button class="btn btn-outline" style="width:100%;" onclick="openAuthModal()">免费注册企业账号</button>
        </div>

        <div class="card" style="border:2px solid #1d4ed8;box-shadow:var(--shadow-lg);position:relative;">
          <span class="tag tag-gold">★ 核心推荐 · 全球标准顾问会员</span>
          <h3 style="font-size:20px;margin:10px 0 6px;color:#1d4ed8;">Pro 年度订阅顾问会员</h3>
          <div style="font-size:32px;font-weight:800;color:#0a192f;margin-bottom:4px;">$5,000 <span style="font-size:14px;font-weight:600;color:#64748b;">USD / 年</span></div>
          <div style="font-size:12px;color:#059669;font-weight:600;margin-bottom:14px;">国内企业支持 ¥36,000 / 年人民币对公及专票结算</div>
          <div style="font-size:13px;color:#0f172a;display:grid;gap:8px;margin-bottom:20px;">
            <div>✓ <strong>全年无限次</strong>使用垂类大模型进行方案设计与经济/推荐/旗舰多档次比选</div>
            <div>✓ 自动精准匹配 <strong>3–5家最优供应商品牌子产品线</strong>与 <strong>1–3家本地集成服务商</strong></div>
            <div>✓ <strong>一键导出 10 国语言全套五类招采文档及 Excel/CSV 工程量报价清单</strong></div>
            <div>✓ 在线发起<strong>【项目需求对接】</strong>收取原厂与集成商正式《响应书》与响应明细表</div>
            <div>✓ <strong>AI 智能体 + 方案设计专家团队</strong>协同深度答疑与专属 MCP API 密钥</div>
            <div>✓ 建成后定期<strong>运营维护检测评估与节能降碳/ESG合理化建议</strong></div>
          </div>
          <button class="btn btn-primary btn-lg" style="width:100%;" onclick="openPayModal('pro_usd')">💎 立即购买下单 ($5,000/年)</button>
        </div>

        <div class="card">
          <span class="tag tag-purple">大型地产 / 医疗 / 园区集团定制</span>
          <h3 style="font-size:20px;margin:10px 0 6px;">Enterprise 集团资产旗舰版</h3>
          <div style="font-size:30px;font-weight:800;color:#0a192f;margin-bottom:14px;">$28,000 <span style="font-size:13px;font-weight:500;color:#64748b;">USD / 年起</span></div>
          <div style="font-size:13px;color:#334155;display:grid;gap:8px;margin-bottom:20px;">
            <div>✓ 包含 Pro 年度会员全部核心权益（集团不限子账号席位）</div>
            <div>✓ 集团专属加密项目库（Project Vault）与企业私有集采品牌战采库定制</div>
            <div>✓ 全集团存量楼宇季度 ESG 碳盘查报告（符合财会〔2025〕34号）</div>
            <div>✓ 国家级智库泰斗与首席专家上门顾问优先通道（¥10,000/天专属折扣）</div>
          </div>
          <button class="btn btn-gold" style="width:100%;" onclick="openPayModal('enterprise')">预约集团版签约购买</button>
        </div>
      </div>
    </section>

    <!-- ==================== 频道 9：用户管理后台 ==================== -->
    <section id="view-user-admin" class="view-section">
      <div class="dash-layout">
        <div class="dash-menu" id="userDashMenu">
          <div style="padding:10px 12px;border-bottom:1px solid #f1f5f9;margin-bottom:8px;">
            <div style="font-size:11.5px;color:#64748b;">业主会员工作台</div>
            <strong style="font-size:14px;color:#0a192f;">用户管理后台</strong>
          </div>
          <button class="dash-menu-btn active" data-utab="schemes" onclick="setUserDashTab('schemes')"><span>📁 我的设计方案与报价</span><span>→</span></button>
          <button class="dash-menu-btn" data-utab="brands" onclick="setUserDashTab('brands')"><span>🏷️ 推荐品牌与集成商名单</span><span>→</span></button>
          <button class="dash-menu-btn" data-utab="rfx" onclick="setUserDashTab('rfx')"><span>📨 项目需求对接与响应书</span><span>→</span></button>
          <button class="dash-menu-btn" data-utab="esg" onclick="setUserDashTab('esg')"><span>🌱 既有项目运维与ESG建议</span><span>→</span></button>
          <button class="dash-menu-btn" data-utab="billing" onclick="setUserDashTab('billing')"><span>🧾 会员订单与顾问凭证</span><span>→</span></button>
        </div>
        <div id="userDashContent"></div>
      </div>
    </section>

    <!-- ==================== 频道 10：管理员总控后台 ==================== -->
    <section id="view-sys-admin" class="view-section">
      <div class="dash-layout">
        <div class="dash-menu" id="adminDashMenu">
          <div style="padding:10px 12px;border-bottom:1px solid #f1f5f9;margin-bottom:8px;">
            <div style="font-size:11.5px;color:#b45309;font-weight:700;">FOUNDERS &amp; ADMIN</div>
            <strong style="font-size:14px;color:#0a192f;">平台运营总控后台</strong>
          </div>
          <button class="dash-menu-btn active" data-atab="overview" onclick="setAdminDashTab('overview')"><span>📊 经营变现与铁三角总览</span><span>→</span></button>
          <button class="dash-menu-btn" data-atab="pricing" onclick="setAdminDashTab('pricing')"><span>🛡️ 品牌价格库与防恶竞风控</span><span>→</span></button>
          <button class="dash-menu-btn" data-atab="integrators" onclick="setAdminDashTab('integrators')"><span>🏢 21万集成商532评级库</span><span>→</span></button>
          <button class="dash-menu-btn" data-atab="llm" onclick="setAdminDashTab('llm')"><span>🤖 Gemini+Grok与RSI调校</span><span>→</span></button>
        </div>
        <div id="adminDashContent"></div>
      </div>
    </section>

    <!-- ==================== 频道 11：帮助系统 ==================== -->
    <section id="view-help" class="view-section">
      <div class="grid-2" style="margin-bottom:20px;">
        <div class="card">
          <h3 class="card-title" style="margin-bottom:12px;">📖 业主用户 5 分钟全流程使用指南</h3>
          <div style="font-size:13.5px;color:#334155;display:grid;gap:10px;">
            <div><strong>第一步（免费获取方案与平面图）：</strong>在【AI方案与图纸工坊】选择所属建筑行业（商业写字楼/三甲医院/AI科创园）及经济/推荐/旗舰档次，垂类大模型自动输出六大智能化子系统方案、建筑外观图及带智能化设计点位的平面图。</div>
            <div><strong>第二步（查阅 12 份详细产品清单）：</strong>在【详细报价清单库 (12份)】中逐行审阅三大行业 3×3 共 9 份方案清单与 3 份响应清单，清晰核对各主设备【品牌+子品牌/产品线】、配件辅材【国产/进口】标签及国际/国标技术指标备注。</div>
            <div><strong>第三步（十语种全量切换与合同附件导出）：</strong>通过顶栏十语种按钮可随时切换中/繁/英/日/韩/法/德/西/俄/阿语，不仅网页表格全量转换，导出的 CSV 报价表及五类招采合同附件也会同步输出为所选语言。</div>
            <div><strong>第四步（发起项目需求对接 &amp; 智能体连接）：</strong>点击【发起项目需求对接】，在线接收品牌厂商与本地集成商递交的《响应书》；外部大模型与企业智能体可通过【智能体/MCP接口】直接毫秒级调用平台算价与选商能力。</div>
          </div>
        </div>

        <div class="card">
          <h3 class="card-title" style="margin-bottom:12px;">⚖️ 详细报价清单编制规范与“杜绝低价恶意竞争”说明</h3>
          <div style="font-size:13.5px;color:#334155;display:grid;gap:10px;">
            <div>• <strong>品牌与子产品线明确化：</strong>杜绝模糊笼统写“某知名品牌”，所有核心设备明确到系统解决方案子品牌/产品线（如康普 SYSTIMAX® GigaSPEED X10D® 与 NETCONNECT® 分级定价，霍尼韦尔 WEBs-N4™ / Spyder® Model 7 与 Model 5 分档选型）。</div>
            <div>• <strong>配件辅材宽泛产地标签：</strong>对于阀门、精密特殊传感器、高速光模块、硬盘、桥架管槽、锁具机柜等配件及未指明特定品牌项，严格以【国产】、【进口】宽泛等级标签透明呈现，方便招标阶段公平询比价。</div>
            <div>• <strong>技术指标与强标锚定：</strong>每一分项均在备注中锁定硬核技术参数与 GB 55024-2022、ASHRAE 36、ISO/IEC 11801、财会〔2025〕34号等国标/国际标准，防止低价减配偷换规格。</div>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <div>
            <h3 class="card-title">🔌 面向全球外部大模型与 AI 智能体的 MCP / 数据源快速接入指引</h3>
            <p class="section-subtitle">千家智建开放标准 JSON-RPC 2.0 MCP 工具集与静态高速数据源，支持智能体快速发现与毫秒级响应</p>
          </div>
          <button class="btn btn-emerald btn-sm" onclick="appNav('connector')">打开智能体/MCP在线演练台 →</button>
        </div>
        <div class="ai-trace-box" style="margin-bottom:0;">
          <div>• Web 核心工作台：https://1000home.com （支持 ?lang=zh-CN|zh-TW|en|ja|ko|fr|de|es|ru|ar 参数直达）</div>
          <div>• 智能体服务协议定义：/data-feeds/service-schema.json | 12份BOM全量库：/data-feeds/quotes-12-bom.json | 品牌与集成商库：/data-feeds/brands-integrators.json</div>
          <div>• 页内与跨窗口实时调用：window.QianjiaMCP.invoke(toolName, args) 及 postMessage({ target: "1000home-mcp", rpc })</div>
          <div>• 全球运营总部：中国·成都高新区（千家智建联合本地设计供应链冯总团队、集成服务鞠总团队共创）</div>
        </div>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <div class="footer-inner">
      <div>
        <strong style="color:#fff;font-size:15px;">千家智建 1000home.com — 智慧建筑垂直大模型与空间智能体服务平台</strong>
        <p style="margin-top:6px;">依托千家智客（始于1998千家论坛 · 2000千家网 · 2004千家品牌实验室 · 智客帮方快3/报价优选/安装优选）26年产业积淀研发</p>
        <p style="margin-top:4px;">全球运营总部：中国·成都（联合本地设计供应链冯总团队、集成服务鞠总团队共创） | 品牌与数据研发底座：广州智家科技有限公司</p>
      </div>
      <div style="text-align:right;">
        <div>10语种全球全量互通 · MCP 智能体开放协议 · Vercel 边缘部署</div>
        <div style="margin-top:6px;color:#64748b;" class="no-i18n">© 1998–2027 Qianjia Smartech / 1000home.com All Rights Reserved.</div>
      </div>
    </div>
  </footer>

  <!-- 弹窗 1：企业业主注册登记 -->
  <div id="authModal" class="modal-backdrop">
    <div class="modal-card">
      <div class="card-header">
        <h3 class="card-title">👤 企业业主体验登记</h3>
        <button class="btn btn-outline btn-sm" onclick="closeAuthModal()">✕ 关闭</button>
      </div>
      <div>
        <div class="form-group"><label class="form-label">项目负责人姓名与职务</label><input id="regName" class="form-control" value="李建国（总工程师）" /></div>
        <div class="form-group"><label class="form-label">业主单位 / 投资管理机构名称</label><input id="regOrg" class="form-control" value="广州越秀数智商业置业有限公司" /></div>
        <div class="grid-2" style="gap:10px;">
          <div class="form-group"><label class="form-label">联系专线</label><input id="regPhone" class="form-control" value="020-8556-3422" /></div>
          <div class="form-group"><label class="form-label">企业联系邮箱</label><input id="regEmail" class="form-control" value="lijg@yuexiu-smart-demo.cn" /></div>
        </div>
        <button type="button" class="btn btn-primary" style="width:100%;padding:10px;" onclick="submitRegistration()">立即启用业主工作台</button>
      </div>
    </div>
  </div>

  <!-- 弹窗 2：会员年费购买下单 ($5,000/年) -->
  <div id="payModal" class="modal-backdrop">
    <div class="modal-card">
      <div class="card-header">
        <h3 class="card-title">💎 千家智建订阅式顾问会员购买下单</h3>
        <button class="btn btn-outline btn-sm" onclick="closePayModal()">✕ 关闭</button>
      </div>
      <div>
        <div class="form-group">
          <label class="form-label">选择订阅顾问套餐</label>
          <select id="payPlanSelect" class="form-control" onchange="updatePayAmountPreview()">
            <option value="pro_usd">Pro 全球标准顾问会员 — $5,000 USD / 年（折合 ¥36,000/年）</option>
            <option value="single_pass">Single-Project 单项目招采通行证 — $1,800 USD / 次</option>
            <option value="enterprise">Enterprise 集团多项目旗舰会员 — $28,000 USD / 年</option>
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">签约与发票抬头企业名称</label>
          <input id="payInvoiceOrg" class="form-control" value="广州越秀数智商业置业有限公司" />
        </div>
        <div class="form-group">
          <label class="form-label">选择结算通道（演示模拟）</label>
          <select id="payChannelSelect" class="form-control">
            <option value="跨境美元在线企业结算 ($5,000 USD)">跨境美元在线企业结算 ($5,000 USD)</option>
            <option value="国内企业对公专户转账 (¥36,000 含增值税专票)">国内企业对公专户转账 (¥36,000 含增值税专票)</option>
            <option value="企业快捷扫码收银台（即时生效）">企业快捷扫码收银台（即时生效）</option>
          </select>
        </div>
        <div style="background:#fffbeb;border:1px solid #fcd34d;padding:12px;border-radius:10px;margin-bottom:16px;">
          <div style="font-size:12px;color:#92400e;">订单结算金额：</div>
          <div id="payAmountDisplay" style="font-size:15px;font-weight:800;color:#b45309;margin-top:4px;">$5,000.00 USD / 年</div>
        </div>
        <button type="button" class="btn btn-gold btn-lg" style="width:100%;" onclick="confirmMembershipPayment()">✓ 确认下单并即时激活 VIP 会员权益</button>
      </div>
    </div>
  </div>

  <!-- 弹窗 3：业主发起【项目需求对接】 -->
  <div id="launchRfxModal" class="modal-backdrop">
    <div class="modal-card">
      <div class="card-header">
        <h3 class="card-title">🚀 在线发起【项目需求对接】邀约</h3>
        <button class="btn btn-outline btn-sm" onclick="closeLaunchRfxModal()">✕ 关闭</button>
      </div>
      <div>
        <div class="grid-2" style="gap:10px;">
          <div class="form-group"><label class="form-label">对接项目名称</label><input id="rfxProjName" class="form-control" /></div>
          <div class="form-group"><label class="form-label">业主单位</label><input id="rfxOwnerOrg" class="form-control" /></div>
        </div>
        <div class="grid-2" style="gap:10px;">
          <div class="form-group"><label class="form-label">项目城市</label><input id="rfxCity" class="form-control" /></div>
          <div class="form-group"><label class="form-label">系统估价参考基准</label><input id="rfxBudget" class="form-control" /></div>
        </div>
        <div class="form-group">
          <label class="form-label">勾选定向通知的供应厂商品牌（可多选）：</label>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;font-size:12px;background:#f8fafc;padding:10px;border-radius:8px;">
            <label><input type="checkbox" class="rfx-brand-chk" value="霍尼韦尔（Honeywell）" checked /> 霍尼韦尔</label>
            <label><input type="checkbox" class="rfx-brand-chk" value="海尔智能楼宇（Haier）" checked /> 海尔智能楼宇</label>
            <label><input type="checkbox" class="rfx-brand-chk" value="康普（CommScope）" checked /> 康普</label>
            <label><input type="checkbox" class="rfx-brand-chk" value="欢联（ENJOYLink）" checked /> 欢联</label>
            <label><input type="checkbox" class="rfx-brand-chk" value="海康威视（Hikvision）" checked /> 海康威视</label>
            <label><input type="checkbox" class="rfx-brand-chk" value="深圳达实（达实智能）" checked /> 深圳达实</label>
            <label><input type="checkbox" class="rfx-brand-chk" value="施耐德电气（Schneider）" checked /> 施耐德</label>
            <label><input type="checkbox" class="rfx-brand-chk" value="河东科技（HDL）" checked /> HDL</label>
            <label><input type="checkbox" class="rfx-brand-chk" value="视声智能（GVS 视声）" checked /> 视声 GVS</label>
          </div>
        </div>
        <div class="form-group">
          <label class="form-label">勾选定向通知的广州推荐集成服务商：</label>
          <div style="display:grid;gap:6px;font-size:12.5px;background:#eff6ff;padding:10px;border-radius:8px;">
            <label><input type="checkbox" class="rfx-int-chk" value="佳都科技集团股份有限公司" checked /> 佳都科技集团股份有限公司 (600728.SH)</label>
            <label><input type="checkbox" class="rfx-int-chk" value="高新兴科技集团股份有限公司" checked /> 高新兴科技集团股份有限公司 (300098.SZ)</label>
            <label><input type="checkbox" class="rfx-int-chk" value="广东宏景科技股份有限公司" checked /> 广东宏景科技股份有限公司 (301396.SZ)</label>
          </div>
        </div>
        <div class="form-group">
          <label class="form-label">补充商务与交付要求说明</label>
          <textarea id="rfxNote" rows="2" class="form-control" placeholder="例如：请各受邀品牌商与本地集成商于10个工作日内在线提交分项报价响应书与本地同类业绩证明..."></textarea>
        </div>
        <button type="button" class="btn btn-primary" style="width:100%;padding:11px;" onclick="submitNewRfxOrder()">🚀 立即发布对接需求并通知厂商/集成商</button>
      </div>
    </div>
  </div>

  <!-- 弹窗 4：厂商与集成服务商在线提交《响应书》 -->
  <div id="vendorRespModal" class="modal-backdrop">
    <div class="modal-card">
      <div class="card-header">
        <div>
          <h3 class="card-title">✍️ 厂商 / 集成服务商在线提交《项目响应书》</h3>
          <div id="respTargetTitle" style="font-size:12px;color:#1d4ed8;margin-top:2px;"></div>
        </div>
        <button class="btn btn-outline btn-sm" onclick="closeVendorResponseModal()">✕ 关闭</button>
      </div>
      <div>
        <input type="hidden" id="respTargetRfxId" />
        <div class="form-group">
          <label class="form-label">选择模拟演示的响应企业身份</label>
          <select id="respCompanySelect" class="form-control">
            <option value="本地集成服务商|广东宏景科技股份有限公司（301396.SZ）">【集成服务商】广东宏景科技股份有限公司（广州TOP3推荐）</option>
            <option value="本地集成服务商|高新兴科技集团股份有限公司（300098.SZ）">【集成服务商】高新兴科技集团股份有限公司（广州TOP3推荐）</option>
            <option value="本地集成服务商|佳都科技集团股份有限公司（600728.SH）">【集成服务商】佳都科技集团股份有限公司（广州TOP3推荐）</option>
            <option value="供应厂商|海尔智能楼宇（青岛海尔空调电子有限公司）">【品牌厂商】海尔智能楼宇（磁悬浮冷站与BA系统）</option>
            <option value="供应厂商|康普（CommScope SYSTIMAX 大中华区）">【品牌厂商】康普 CommScope（万兆综合布线系统）</option>
            <option value="供应厂商|广东欢联电子科技有限公司（ENJOYLink）">【品牌厂商】欢联 ENJOYLink（国标严选综合布线系统）</option>
            <option value="供应厂商|杭州海康威视数字技术股份有限公司">【品牌厂商】海康威视（AI视频监控与平安建筑系统）</option>
            <option value="供应厂商|施耐德电气（中国）有限公司">【品牌厂商】施耐德电气（PME能源与碳排管理系统）</option>
            <option value="供应厂商|广州河东科技有限公司（HDL）">【品牌厂商】河东科技 HDL（KNX商业智能照明系统）</option>
            <option value="供应厂商|广州视声智能股份有限公司（GVS 870976）">【品牌厂商】视声智能 GVS（智慧空间/病房交互系统）</option>
          </select>
        </div>
        <div class="grid-2" style="gap:10px;">
          <div class="form-group"><label class="form-label">正式响应报价（含合理利润与税费）</label><input id="respQuote" class="form-control" value="¥228.50 万元（严格遵循千家智建成本拆解规范）" /></div>
          <div class="form-group"><label class="form-label">供货 / 施工联调周期承诺</label><input id="respCycle" class="form-control" value="合同签订后 14 天进场/到货，40 天完成联调" /></div>
        </div>
        <div class="form-group"><label class="form-label">质保服务与原厂/本地团队承诺</label><input id="respWarranty" class="form-control" value="3年免费原厂质保 + 广州本地驻点工程师2小时上门应急响应" /></div>
        <div class="form-group"><label class="form-label">技术响应方案亮点说明</label><textarea id="respHighlight" rows="3" class="form-control">完全响应千家智建生成的子系统清单及智能化平面图点位，承诺零恶意低价漏项，免费开放标准 BACnet / KNX / Brick 语义点表供空间智能体接入。</textarea></div>
        <div class="form-group"><label class="form-label">商务对接负责人</label><input id="respContact" class="form-control" value="刘总监（华南重点工程部）" /></div>
        <button type="button" class="btn btn-emerald" style="width:100%;padding:11px;" onclick="submitVendorResponse()">📤 正式签署并在线递交《项目响应书》</button>
      </div>
    </div>
  </div>

  <!-- 弹窗 5：五类工程文档与标准报价单在线预览（支持所选语言全量输出与下载） -->
  <div id="docModal" class="modal-backdrop">
    <div class="modal-card" style="max-width:860px;">
      <div class="card-header">
        <h3 class="card-title" id="docModalTitle">工程招采文档预览</h3>
        <div style="display:flex;gap:8px;">
          <button class="btn btn-primary btn-sm" id="docModalDownloadBtn">⬇ 下载当前语言附件</button>
          <button class="btn btn-outline btn-sm" onclick="closeDocModal()">✕ 关闭</button>
        </div>
      </div>
      <pre id="docModalContent" class="no-i18n" style="background:#0f172a;color:#e2e8f0;padding:18px;border-radius:10px;font-size:12.5px;line-height:1.65;white-space:pre-wrap;max-height:68vh;overflow-y:auto;"></pre>
    </div>
  </div>

  <div id="toastContainer" class="toast-container"></div>
  `;
})();
