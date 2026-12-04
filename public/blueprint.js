// ============================================================================
// 千家智建 1000home.com — 三大行业项目【建筑外观效果图 + 交互式智能化CAD平面图】渲染引擎
// 支持按九大关联品牌子系统图层动态高亮、点位明细查看及全屏审图
// ============================================================================

window.QIANJIA_BLUEPRINTS = {
  // 渲染三大项目专属高精度矢量建筑外观效果图 (零外部图片依赖，离线与Vercel毫秒级高清渲染)
  renderExteriorSVG: function (presetKey) {
    if (presetKey === "commercial") {
      return `
      <svg viewBox="0 0 800 450" style="width:100%;height:auto;border-radius:12px;display:block;box-shadow:0 8px 24px rgba(15,23,42,0.18);">
        <defs>
          <linearGradient id="skyComm" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#06142e"/>
            <stop offset="55%" stop-color="#133b70"/>
            <stop offset="100%" stop-color="#2c5e9e"/>
          </linearGradient>
          <linearGradient id="glassTower" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#1e4b85"/>
            <stop offset="50%" stop-color="#0f294a"/>
            <stop offset="100%" stop-color="#08182e"/>
          </linearGradient>
          <linearGradient id="warmPodium" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#fde68a" stop-opacity="0.88"/>
            <stop offset="100%" stop-color="#f59e0b" stop-opacity="0.45"/>
          </linearGradient>
        </defs>
        <rect width="800" height="450" fill="url(#skyComm)"/>
        <!-- 珠江远景天际线与猎德大桥轮廓 -->
        <path d="M520 345 Q640 280 780 345" stroke="#38bdf8" stroke-width="2" fill="none" opacity="0.5"/>
        <line x1="650" y1="265" x2="650" y2="350" stroke="#7dd3fc" stroke-width="3" opacity="0.6"/>
        <rect x="65" y="165" width="75" height="205" fill="#0d2240" opacity="0.75"/>
        <rect x="160" y="195" width="62" height="175" fill="#102a4c" opacity="0.7"/>
        <!-- 42层主塔楼 -->
        <polygon points="275,28 485,18 498,365 265,365" fill="url(#glassTower)" stroke="#60a5fa" stroke-width="1.5"/>
        <!-- 幕墙横向发光楼层带 -->
        <g stroke="#93c5fd" stroke-opacity="0.32" stroke-width="1">
          <line x1="274" y1="55" x2="487" y2="47"/><line x1="273" y1="80" x2="488" y2="73"/>
          <line x1="272" y1="105" x2="489" y2="99"/><line x1="271" y1="130" x2="490" y2="125"/>
          <line x1="270" y1="155" x2="491" y2="151"/><line x1="269" y1="180" x2="492" y2="177"/>
          <line x1="268" y1="205" x2="493" y2="203"/><line x1="268" y1="230" x2="494" y2="229"/>
        </g>
        <!-- 暖光高管与金融交易办公层 -->
        <rect x="284" y="92" width="194" height="14" fill="#fef08a" opacity="0.45"/>
        <rect x="282" y="142" width="198" height="16" fill="#fef08a" opacity="0.55"/>
        <rect x="280" y="195" width="202" height="15" fill="#fde047" opacity="0.4"/>
        <!-- 动态流光LED竖向灯带 (HDL景观智能照明) -->
        <line x1="305" y1="27" x2="285" y2="365" stroke="#fbbf24" stroke-width="2.5"/>
        <line x1="452" y1="20" x2="462" y2="365" stroke="#38bdf8" stroke-width="2.5"/>
        <!-- 6层高端商业透明中庭裙楼 -->
        <rect x="245" y="255" width="325" height="115" rx="6" fill="#0f294a" stroke="#fcd34d" stroke-width="2"/>
        <rect x="256" y="266" width="303" height="96" rx="4" fill="url(#warmPodium)"/>
        <g stroke="#ffffff" stroke-opacity="0.65" stroke-width="2">
          <line x1="308" y1="266" x2="308" y2="362"/><line x1="365" y1="266" x2="365" y2="362"/>
          <line x1="422" y1="266" x2="422" y2="362"/><line x1="485" y1="266" x2="485" y2="362"/>
          <line x1="256" y1="298" x2="559" y2="298"/><line x1="256" y1="330" x2="559" y2="330"/>
        </g>
        <!-- 景观广场与水景 -->
        <rect x="0" y="368" width="800" height="82" fill="#091526"/>
        <polygon points="180,370 620,370 690,450 110,450" fill="#1e293b"/>
        <rect x="295" y="392" width="180" height="24" rx="4" fill="#0284c7" opacity="0.55"/>
        <!-- 建筑铭牌角标 -->
        <rect x="18" y="18" width="345" height="58" rx="8" fill="#091526" fill-opacity="0.82" stroke="#38bdf8" stroke-opacity="0.5"/>
        <text x="32" y="41" fill="#f8fafc" font-size="14" font-weight="bold">广州琶洲·粤港澳数智金融中心综合体（外观效果图）</text>
        <text x="32" y="61" fill="#7dd3fc" font-size="11.5">128,000㎡ · 地上42F超甲级塔楼 + 6F商业裙楼 · 三星绿建/LEED v5金级</text>
      </svg>`;
    } else if (presetKey === "hospital") {
      return `
      <svg viewBox="0 0 800 450" style="width:100%;height:auto;border-radius:12px;display:block;box-shadow:0 8px 24px rgba(15,23,42,0.14);">
        <defs>
          <linearGradient id="skyHosp" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#38bdf8"/>
            <stop offset="60%" stop-color="#bae6fd"/>
            <stop offset="100%" stop-color="#f0f9ff"/>
          </linearGradient>
        </defs>
        <rect width="800" height="450" fill="url(#skyHosp)"/>
        <!-- 第一、第二住院大楼 (18F 双塔) -->
        <rect x="330" y="68" width="165" height="240" rx="4" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.5"/>
        <rect x="530" y="48" width="185" height="260" rx="4" fill="#ffffff" stroke="#64748b" stroke-width="1.5"/>
        <!-- 医疗红十字徽标 -->
        <rect x="690" y="60" width="12" height="4" fill="#ef4444"/><rect x="694" y="56" width="4" height="12" fill="#ef4444"/>
        <!-- 住院楼条窗 -->
        <g fill="#0284c7" opacity="0.68">
          <rect x="344" y="88" width="136" height="10"/><rect x="344" y="108" width="136" height="10"/>
          <rect x="344" y="128" width="136" height="10"/><rect x="344" y="148" width="136" height="10"/>
          <rect x="344" y="168" width="136" height="10"/><rect x="344" y="188" width="136" height="10"/>
          <rect x="546" y="74" width="152" height="11"/><rect x="546" y="96" width="152" height="11"/>
          <rect x="546" y="118" width="152" height="11"/><rect x="546" y="140" width="152" height="11"/>
          <rect x="546" y="162" width="152" height="11"/><rect x="546" y="184" width="152" height="11"/>
        </g>
        <!-- 6层流线型弧面玻璃门诊医技综合大厅 -->
        <rect x="68" y="165" width="245" height="195" rx="14" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>
        <rect x="84" y="182" width="212" height="162" rx="8" fill="#0ea5e9" fill-opacity="0.32" stroke="#0284c7"/>
        <!-- 空中医疗连廊与屋顶疗愈花园 -->
        <rect x="313" y="215" width="115" height="65" fill="#bae6fd" stroke="#0284c7"/>
        <rect x="415" y="225" width="325" height="135" rx="4" fill="#f8fafc" stroke="#94a3b8"/>
        <!-- 屋顶疗愈绿植 -->
        <circle cx="450" cy="220" r="12" fill="#10b981"/><circle cx="472" cy="218" r="14" fill="#059669"/>
        <circle cx="502" cy="221" r="11" fill="#10b981"/><circle cx="535" cy="219" r="13" fill="#059669"/>
        <!-- 绿色急救通道雨棚 -->
        <polygon points="405,315 565,315 550,332 395,332" fill="#059669"/>
        <text x="432" y="327" fill="#ffffff" font-size="10.5" font-weight="bold">EMERGENCY 急诊绿色生命通道</text>
        <!-- 园区绿化广场 -->
        <rect x="0" y="360" width="800" height="90" fill="#e2e8f0"/>
        <ellipse cx="220" cy="405" rx="145" ry="30" fill="#10b981" opacity="0.75"/>
        <!-- 建筑铭牌角标 -->
        <rect x="18" y="18" width="360" height="58" rx="8" fill="#0f172a" fill-opacity="0.82"/>
        <text x="32" y="41" fill="#ffffff" font-size="14" font-weight="bold">广州国际智慧医疗医学中心新建院区（外观效果图）</text>
        <text x="32" y="61" fill="#6ee7b7" font-size="11.5">96,000㎡ · 6F门诊医技楼 + 18F双住院楼(1200床) · WELL v2金级</text>
      </svg>`;
    } else {
      return `
      <svg viewBox="0 0 800 450" style="width:100%;height:auto;border-radius:12px;display:block;box-shadow:0 8px 24px rgba(15,23,42,0.16);">
        <defs>
          <linearGradient id="skyPark" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#fef3c7"/>
            <stop offset="45%" stop-color="#bae6fd"/>
            <stop offset="100%" stop-color="#38bdf8"/>
          </linearGradient>
        </defs>
        <rect width="800" height="450" fill="url(#skyPark)"/>
        <rect x="0" y="150" width="800" height="300" fill="#dcfce7"/>
        <!-- 中央生态绿谷湿地水系 -->
        <path d="M350 155 C310 230, 410 295, 320 450 L435 450 C485 310, 395 235, 425 155 Z" fill="#0284c7" opacity="0.65"/>
        <!-- 左侧研发总部群 (带屋顶BIPV光伏阵列) -->
        <g>
          <polygon points="75,260 225,245 245,355 85,375" fill="#9a3412"/>
          <polygon points="75,260 225,245 205,222 65,235" fill="#1e3a8a" stroke="#93c5fd"/>
          <polygon points="115,185 245,175 260,240 125,250" fill="#b45309"/>
          <polygon points="115,185 245,175 230,158 105,168" fill="#1e3a8a" stroke="#93c5fd"/>
        </g>
        <!-- 中央流线型 AI 智算中心大楼 -->
        <rect x="425" y="210" width="155" height="92" rx="16" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
        <rect x="442" y="198" width="120" height="18" rx="4" fill="#1d4ed8" stroke="#93c5fd"/>
        <text x="454" y="260" fill="#7dd3fc" font-size="12" font-weight="bold">AI 智算中心 &amp; 磁悬浮冷站</text>
        <!-- 右上 2栋专家人才公寓塔楼 -->
        <rect x="595" y="95" width="68" height="155" rx="4" fill="#fff7ed" stroke="#9a3412" stroke-width="1.5"/>
        <rect x="682" y="105" width="72" height="155" rx="4" fill="#fff7ed" stroke="#9a3412" stroke-width="1.5"/>
        <!-- 右下研发总部楼 (带屋顶光伏) -->
        <polygon points="545,305 725,288 745,395 560,415" fill="#9a3412"/>
        <polygon points="545,305 725,288 695,262 525,278" fill="#1e3a8a" stroke="#93c5fd"/>
        <!-- 建筑铭牌角标 -->
        <rect x="18" y="18" width="380" height="58" rx="8" fill="#0f172a" fill-opacity="0.84"/>
        <text x="32" y="41" fill="#ffffff" font-size="14" font-weight="bold">大湾区/天府近零碳AI科创总部产业园（鸟瞰外观图）</text>
        <text x="32" y="61" fill="#fcd34d" font-size="11.5">165,000㎡ · 8栋光伏研发楼 + AI智算中心 + 2栋人才公寓 · 近零碳示范</text>
      </svg>`;
    }
  },

  // 渲染三大项目带智能化设计点位与品牌标注的交互式 CAD/BIM 工程平面图
  renderSmartFloorPlanSVG: function (presetKey, activeLayer) {
    const layer = activeLayer || "ALL";
    const show = (code) => (layer === "ALL" || layer === code ? "1" : "0.14");

    if (presetKey === "commercial") {
      return `
      <svg viewBox="0 0 920 520" style="width:100%;height:auto;border-radius:12px;display:block;background:#071529;border:1px solid #1e3a5f;">
        <!-- CAD 工程轴网底格 -->
        <g stroke="#163052" stroke-width="0.8" stroke-dasharray="4,4">
          <line x1="70" y1="45" x2="70" y2="455"/><line x1="230" y1="45" x2="230" y2="455"/>
          <line x1="390" y1="45" x2="390" y2="455"/><line x1="530" y1="45" x2="530" y2="455"/>
          <line x1="690" y1="45" x2="690" y2="455"/><line x1="850" y1="45" x2="850" y2="455"/>
          <line x1="50" y1="75" x2="870" y2="75"/><line x1="50" y1="250" x2="870" y2="250"/><line x1="50" y1="425" x2="870" y2="425"/>
        </g>
        <!-- 建筑外幕墙与功能分区墙体 -->
        <rect x="70" y="65" width="780" height="370" fill="#0b1d36" stroke="#60a5fa" stroke-width="2.5"/>
        <!-- 北侧高管行政室与VIP会议区 -->
        <rect x="70" y="65" width="210" height="95" fill="none" stroke="#475569" stroke-width="1.5"/>
        <text x="95" y="95" fill="#cbd5e1" font-size="12" font-weight="bold">总裁与高管行政套间 A</text>
        <rect x="280" y="65" width="360" height="95" fill="none" stroke="#475569" stroke-width="1.5"/>
        <text x="385" y="95" fill="#cbd5e1" font-size="12" font-weight="bold">全景董事会 VIP 智真会议中心</text>
        <rect x="640" y="65" width="210" height="95" fill="none" stroke="#475569" stroke-width="1.5"/>
        <text x="675" y="95" fill="#cbd5e1" font-size="12" font-weight="bold">高管行政套间 B</text>

        <!-- 中央核心筒 (电梯厅 + 弱电间 IDF + 强电井) -->
        <rect x="315" y="185" width="290" height="150" fill="#0f2747" stroke="#93c5fd" stroke-width="2"/>
        <text x="405" y="255" fill="#e2e8f0" font-size="13" font-weight="bold">中央电梯厅与核心筒</text>
        <rect x="322" y="192" width="75" height="65" fill="#172554" stroke="#60a5fa"/>
        <text x="330" y="222" fill="#93c5fd" font-size="11" font-weight="bold">弱电间 IDF</text>
        <rect x="522" y="192" width="76" height="65" fill="#172554" stroke="#fbbf24"/>
        <text x="530" y="222" fill="#fde68a" font-size="11" font-weight="bold">强电配电间</text>

        <!-- 东西两侧超甲级开敞金融办公区 -->
        <text x="115" y="265" fill="#94a3b8" font-size="12.5" font-weight="bold">西区超甲级开敞办公区</text>
        <text x="668" y="265" fill="#94a3b8" font-size="12.5" font-weight="bold">东区金融交易开敞办公区</text>

        <!-- [图层1: BA 楼宇自控 - 霍尼韦尔 / 海尔] -->
        <g opacity="${show("BA")}">
          <path d="M360 257 L160 257 L160 125 M360 257 L755 257 L755 365" stroke="#22d3ee" stroke-width="2" stroke-dasharray="6,3" fill="none"/>
          <circle cx="160" cy="210" r="11" fill="#0891b2" stroke="#a5f3fc" stroke-width="2"/>
          <text x="151" y="214" fill="#fff" font-size="9" font-weight="bold">VAV</text>
          <text x="102" y="236" fill="#67e8f9" font-size="10.5">霍尼韦尔 VAV温湿度DDC</text>
          <circle cx="755" cy="210" r="11" fill="#0891b2" stroke="#a5f3fc" stroke-width="2"/>
          <text x="746" y="214" fill="#fff" font-size="9" font-weight="bold">VAV</text>
          <text x="688" y="236" fill="#67e8f9" font-size="10.5">海尔冷量联动末端阀组</text>
        </g>

        <!-- [图层2: PDS 万兆综合布线 - 康普 / 欢联] -->
        <g opacity="${show("PDS")}">
          <path d="M355 192 L355 130 L720 130 M355 257 L135 375 L765 375" stroke="#3b82f6" stroke-width="2" fill="none"/>
          <rect x="332" y="232" width="54" height="18" rx="3" fill="#1d4ed8"/>
          <text x="336" y="244" fill="#fff" font-size="9.5">康普光配</text>
          <polygon points="135,365 145,382 125,382" fill="#2563eb" stroke="#93c5fd"/>
          <text x="95" y="398" fill="#93c5fd" font-size="10.5">欢联超六类工位点×48</text>
          <polygon points="735,365 745,382 725,382" fill="#1d4ed8" stroke="#93c5fd"/>
          <text x="678" y="398" fill="#93c5fd" font-size="10.5">康普Cat6A万兆交易点×64</text>
        </g>

        <!-- [图层3: SEC 智慧安防 - 海康威视] -->
        <g opacity="${show("SEC")}">
          <circle cx="315" cy="335" r="9" fill="#e11d48" stroke="#fecdd3" stroke-width="1.5"/>
          <polygon points="315,335 280,380 345,380" fill="#f43f5e" opacity="0.24"/>
          <text x="255" y="396" fill="#fda4af" font-size="10.5">海康双目全彩AI球机</text>
          <circle cx="605" cy="335" r="9" fill="#e11d48" stroke="#fecdd3" stroke-width="1.5"/>
          <polygon points="605,335 570,380 635,380" fill="#f43f5e" opacity="0.24"/>
          <text x="562" y="396" fill="#fda4af" font-size="10.5">海康电梯厅结构化相机</text>
        </g>

        <!-- [图层4: ACS 门禁与派梯 - 深圳达实] -->
        <g opacity="${show("ACS")}">
          <rect x="430" y="324" width="62" height="20" rx="4" fill="#7c3aed" stroke="#ddd6fe" stroke-width="1.5"/>
          <text x="436" y="338" fill="#fff" font-size="9.5" font-weight="bold">达实派梯</text>
          <text x="405" y="360" fill="#c4b5fd" font-size="10.5">深圳达实C3人脸门禁&amp;目的层派梯</text>
        </g>

        <!-- [图层5: EMS 能源与碳计量 - 施耐德] -->
        <g opacity="${show("EMS")}">
          <rect x="532" y="230" width="56" height="20" rx="3" fill="#d97706" stroke="#fde68a"/>
          <text x="537" y="244" fill="#fff" font-size="9.5" font-weight="bold">PME电表</text>
          <text x="515" y="274" fill="#fcd34d" font-size="10">施耐德分项碳直测网关</text>
        </g>

        <!-- [图层6: LGT 智能照明 - HDL] -->
        <g opacity="${show("LGT")}">
          <rect x="95" y="175" width="195" height="135" rx="6" fill="none" stroke="#10b981" stroke-width="1.8" stroke-dasharray="5,4"/>
          <circle cx="192" cy="175" r="8" fill="#059669" stroke="#a7f3d0"/>
          <text x="115" y="194" fill="#6ee7b7" font-size="10.5">HDL KNX恒照度微波调光分区</text>
        </g>

        <!-- [图层7: SPC 智慧空间交互 - 视声 GVS] -->
        <g opacity="${show("SPC")}">
          <rect x="135" y="108" width="68" height="22" rx="4" fill="#ec4899" stroke="#fbcfe8"/>
          <text x="142" y="123" fill="#fff" font-size="9.5" font-weight="bold">GVS 10寸屏</text>
          <text x="98" y="146" fill="#f9a8d4" font-size="10.5">视声KNX高管场景中控屏</text>
          <rect x="426" y="108" width="72" height="22" rx="4" fill="#ec4899" stroke="#fbcfe8"/>
          <text x="432" y="123" fill="#fff" font-size="9.5" font-weight="bold">GVS 会议屏</text>
        </g>

        <!-- 底部 CAD 图签栏 -->
        <rect x="70" y="452" width="780" height="52" fill="#09192f" stroke="#3b82f6" stroke-width="1.2"/>
        <text x="86" y="473" fill="#f8fafc" font-size="12.5" font-weight="bold">工程图名：塔楼 28F 超甲级金融办公与行政层智能化设计平面图（图号：QJ-COMM-ELV-28F）</text>
        <text x="86" y="493" fill="#93c5fd" font-size="11">图例：●青:霍尼韦尔/海尔BA  ▲蓝:康普/欢联布线  ●红:海康AI安防  ■紫:深圳达实门禁  ■橙:施耐德EMS  ◌绿:HDL照明  ■粉:视声GVS中控</text>
      </svg>`;
    } else if (presetKey === "hospital") {
      return `
      <svg viewBox="0 0 920 520" style="width:100%;height:auto;border-radius:12px;display:block;background:#07192e;border:1px solid #1e3a5f;">
        <rect x="65" y="55" width="790" height="380" fill="#0b213d" stroke="#38bdf8" stroke-width="2.5"/>
        <!-- 左上百级/千级洁净手术室组团 -->
        <rect x="65" y="55" width="265" height="165" fill="#082f49" stroke="#22d3ee" stroke-width="1.8"/>
        <text x="95" y="85" fill="#67e8f9" font-size="12.5" font-weight="bold">百级洁净手术室 OR-01 ~ OR-04</text>
        <!-- 中央护士站与医技药房 -->
        <rect x="355" y="175" width="210" height="95" rx="8" fill="#0f294a" stroke="#93c5fd" stroke-width="2"/>
        <text x="395" y="220" fill="#f8fafc" font-size="13" font-weight="bold">中央智慧护士站 &amp; IDF机柜</text>
        <!-- 右上 ICU 重症监护大厅 -->
        <rect x="590" y="55" width="265" height="165" fill="#0f2747" stroke="#60a5fa" stroke-width="1.8"/>
        <text x="645" y="85" fill="#bfdbfe" font-size="12.5" font-weight="bold">ICU 重症监护与负压隔离病房</text>
        <!-- 南侧阳光标准住院病房排布 -->
        <rect x="65" y="305" width="790" height="130" fill="none" stroke="#475569" stroke-width="1.5"/>
        <line x1="220" y1="305" x2="220" y2="435" stroke="#475569"/><line x1="380" y1="305" x2="380" y2="435" stroke="#475569"/>
        <line x1="540" y1="305" x2="540" y2="435" stroke="#475569"/><line x1="700" y1="305" x2="700" y2="435" stroke="#475569"/>
        <text x="95" y="330" fill="#cbd5e1" font-size="11.5">智慧病房 301</text>
        <text x="255" y="330" fill="#cbd5e1" font-size="11.5">智慧病房 302</text>
        <text x="415" y="330" fill="#cbd5e1" font-size="11.5">智慧病房 303</text>
        <text x="575" y="330" fill="#cbd5e1" font-size="11.5">智慧病房 304</text>
        <text x="735" y="330" fill="#cbd5e1" font-size="11.5">影像PACS阅片室</text>

        <!-- [BA: 霍尼韦尔医疗压差温湿度 + 海尔净化冷源] -->
        <g opacity="${show("BA")}">
          <path d="M185 130 L420 130 L695 130" stroke="#22d3ee" stroke-width="2.2" stroke-dasharray="6,3"/>
          <circle cx="185" cy="130" r="12" fill="#0891b2" stroke="#a5f3fc" stroke-width="2"/>
          <text x="173" y="134" fill="#fff" font-size="9" font-weight="bold">±1Pa</text>
          <text x="92" y="162" fill="#67e8f9" font-size="10.5">霍尼韦尔洁净手术室微正压DDC + 海尔净化空调群控</text>
          <circle cx="695" cy="130" r="12" fill="#0891b2" stroke="#a5f3fc" stroke-width="2"/>
          <text x="683" y="134" fill="#fff" font-size="9" font-weight="bold">-15Pa</text>
          <text x="625" y="162" fill="#67e8f9" font-size="10.5">ICU负压病房温湿度压差闭环</text>
        </g>

        <!-- [PDS: 康普全屏蔽万兆 + 欢联抗菌低烟无卤] -->
        <g opacity="${show("PDS")}">
          <path d="M460 270 L775 270 L775 375 M460 270 L145 270 L145 375" stroke="#3b82f6" stroke-width="2" fill="none"/>
          <polygon points="775,365 786,384 764,384" fill="#1d4ed8" stroke="#93c5fd"/>
          <text x="712" y="405" fill="#93c5fd" font-size="10.5">康普Cat6A全屏蔽抗核磁信息点</text>
          <polygon points="295,365 306,384 284,384" fill="#2563eb" stroke="#93c5fd"/>
          <text x="232" y="405" fill="#93c5fd" font-size="10.5">欢联低烟无卤医疗病房网口</text>
        </g>

        <!-- [ACS: 深圳达实手术部洁净刷手门禁] -->
        <g opacity="${show("ACS")}">
          <rect x="292" y="208" width="66" height="22" rx="4" fill="#7c3aed" stroke="#ddd6fe"/>
          <text x="298" y="223" fill="#fff" font-size="9.5" font-weight="bold">达实洁净门</text>
          <text x="242" y="246" fill="#c4b5fd" font-size="10.5">深圳达实手术部无接触人脸/刷手门禁</text>
        </g>

        <!-- [SPC: 视声 GVS 智慧病房医护对讲] -->
        <g opacity="${show("SPC")}">
          <path d="M460 235 L460 355 L615 355 M460 355 L145 355" stroke="#ec4899" stroke-width="1.8" stroke-dasharray="4,3" fill="none"/>
          <rect x="415" y="236" width="90" height="20" rx="4" fill="#db2777"/>
          <text x="422" y="250" fill="#fff" font-size="9.5" font-weight="bold">GVS 医护主机</text>
          <rect x="115" y="346" width="62" height="19" rx="3" fill="#ec4899"/>
          <text x="121" y="359" fill="#fff" font-size="9">床旁交互屏</text>
          <rect x="435" y="346" width="62" height="19" rx="3" fill="#ec4899"/>
          <text x="441" y="359" fill="#fff" font-size="9">床旁交互屏</text>
          <text x="385" y="385" fill="#f9a8d4" font-size="10.5">视声GVS床旁交互+卫浴防跌倒雷达</text>
        </g>

        <!-- [SEC / EMS / LGT] -->
        <g opacity="${show("SEC")}">
          <circle cx="565" cy="285" r="9" fill="#e11d48" stroke="#fecdd3"/>
          <text x="515" y="301" fill="#fda4af" font-size="10">海康平安医院拾音监控</text>
        </g>
        <g opacity="${show("EMS")}">
          <rect x="598" y="190" width="76" height="20" rx="3" fill="#d97706"/>
          <text x="603" y="204" fill="#fff" font-size="9" font-weight="bold">施耐德IT监测</text>
        </g>
        <g opacity="${show("LGT")}">
          <rect x="85" y="276" width="320" height="20" rx="4" fill="none" stroke="#10b981" stroke-dasharray="5,3"/>
          <text x="95" y="290" fill="#6ee7b7" font-size="10">HDL 住院走廊昼夜节律无频闪护眼调光带</text>
        </g>

        <rect x="65" y="452" width="790" height="52" fill="#09192f" stroke="#38bdf8" stroke-width="1.2"/>
        <text x="82" y="473" fill="#f8fafc" font-size="12.5" font-weight="bold">工程图名：医技住院综合层（洁净手术部 + ICU + 智慧病房区）智能化设计平面图（图号：QJ-HOSP-ELV-03F）</text>
        <text x="82" y="493" fill="#93c5fd" font-size="11">图例：●青:霍尼韦尔/海尔医疗净化BA  ▲蓝:康普屏蔽/欢联布线  ■紫:深圳达实洁净门禁  ■粉:视声GVS医护对讲  ■橙:施耐德医疗能效  ◌绿:HDL节律光</text>
      </svg>`;
    } else {
      return `
      <svg viewBox="0 0 920 520" style="width:100%;height:auto;border-radius:12px;display:block;background:#07172b;border:1px solid #1e3a5f;">
        <rect x="60" y="55" width="800" height="380" fill="#0b1f38" stroke="#38bdf8" stroke-width="2.5"/>
        <!-- 区域1：高密 AI 智算机房 -->
        <rect x="60" y="55" width="245" height="250" fill="#0f2747" stroke="#60a5fa" stroke-width="1.8"/>
        <text x="92" y="82" fill="#93c5fd" font-size="12.5" font-weight="bold">园区 AI 智算中心高密机房</text>
        <g fill="#1e3a8a" stroke="#3b82f6">
          <rect x="85" y="105" width="36" height="145"/><rect x="138" y="105" width="36" height="145"/><rect x="192" y="105" width="36" height="145"/>
        </g>
        <!-- 区域2：集中磁悬浮高效冷站与屋顶光储微网室 -->
        <rect x="305" y="55" width="255" height="250" fill="#082f49" stroke="#22d3ee" stroke-width="1.8"/>
        <text x="338" y="82" fill="#67e8f9" font-size="12.5" font-weight="bold">集中磁悬浮冷站 &amp; 光储微网室</text>
        <!-- 区域3：研发总部楼 & 专家人才公寓标准单元 -->
        <rect x="560" y="55" width="300" height="250" fill="#0f2340" stroke="#94a3b8" stroke-width="1.5"/>
        <text x="615" y="82" fill="#fde68a" font-size="12.5" font-weight="bold">研发办公区 &amp; 专家人才公寓套间</text>
        <!-- 南侧园区主入口道闸与生态公共连廊 -->
        <text x="345" y="395" fill="#cbd5e1" font-size="12.5" font-weight="bold">园区南门无人值守车行/人行主出入口及景观绿轴</text>

        <!-- [BA: 海尔磁悬浮冷站 + 霍尼韦尔园区群控] -->
        <g opacity="${show("BA")}">
          <rect x="345" y="135" width="175" height="58" rx="6" fill="#0e7490" stroke="#a5f3fc" stroke-width="2"/>
          <text x="358" y="160" fill="#fff" font-size="11" font-weight="bold">海尔磁悬浮冷机 AI 群控柜</text>
          <text x="364" y="178" fill="#cffafe" font-size="9.5">+ 霍尼韦尔跨楼栋 DDC 环控</text>
        </g>

        <!-- [PDS: 欢联高密预端接MPO + 康普园区万兆光纤] -->
        <g opacity="${show("PDS")}">
          <path d="M248 165 L640 165" stroke="#3b82f6" stroke-width="2.2"/>
          <rect x="235" y="148" width="62" height="32" rx="4" fill="#1d4ed8" stroke="#93c5fd"/>
          <text x="241" y="168" fill="#fff" font-size="9.5" font-weight="bold">欢联MPO光配</text>
          <text x="86" y="275" fill="#93c5fd" font-size="10.5">欢联机房预端接光配 + 康普铠装主干光缆</text>
        </g>

        <!-- [EMS: 施耐德光储直柔与园区碳直测] -->
        <g opacity="${show("EMS")}">
          <rect x="345" y="220" width="180" height="38" rx="5" fill="#b45309" stroke="#fde68a" stroke-width="1.8"/>
          <text x="355" y="243" fill="#fff" font-size="10" font-weight="bold">施耐德 EcoStruxure 光储碳账本中枢</text>
        </g>

        <!-- [SPC: 视声 GVS 专家人才公寓全屋智能] -->
        <g opacity="${show("SPC")}">
          <rect x="615" y="128" width="185" height="62" rx="6" fill="#831843" stroke="#f9a8d4" stroke-width="1.5"/>
          <text x="628" y="152" fill="#fbcfe8" font-size="10.5" font-weight="bold">视声 GVS 人才公寓全屋客控</text>
          <text x="628" y="172" fill="#f9a8d4" font-size="9.5">门锁/空调/灯光/窗帘一键离家节能</text>
        </g>

        <!-- [LGT: HDL 园区公区与智慧景观照明] -->
        <g opacity="${show("LGT")}">
          <rect x="595" y="218" width="225" height="36" rx="5" fill="none" stroke="#10b981" stroke-width="1.8" stroke-dasharray="5,3"/>
          <text x="608" y="240" fill="#6ee7b7" font-size="10.5">HDL 园区经纬度天文时钟与公区照明网关</text>
        </g>

        <!-- [ACS & SEC: 深圳达实园区一码通 + 海康周界鹰眼] -->
        <g opacity="${show("ACS")}">
          <rect x="385" y="335" width="145" height="28" rx="5" fill="#7c3aed" stroke="#ddd6fe"/>
          <text x="396" y="353" fill="#fff" font-size="10" font-weight="bold">深圳达实无人道闸&amp;企业门禁</text>
        </g>
        <g opacity="${show("SEC")}">
          <circle cx="88" cy="405" r="10" fill="#e11d48" stroke="#fecdd3"/>
          <text x="108" y="409" fill="#fda4af" font-size="10.5">海康威视周界雷达视频融合报警鹰眼</text>
          <circle cx="825" cy="405" r="10" fill="#e11d48" stroke="#fecdd3"/>
        </g>

        <rect x="60" y="452" width="800" height="52" fill="#09192f" stroke="#38bdf8" stroke-width="1.2"/>
        <text x="78" y="473" fill="#f8fafc" font-size="12.5" font-weight="bold">工程图名：近零碳科创园（智算机房 + 磁悬浮冷站 + 专家公寓组团）智能化总平面图（图号：QJ-PARK-ELV-01）</text>
        <text x="78" y="493" fill="#93c5fd" font-size="11">图例：■青:海尔/霍尼韦尔能源站BA  ■蓝:欢联/康普光铜布线  ■橙:施耐德微网EMS  ■粉:视声公寓智控  ■紫:达实一码通  ●红:海康周界安防</text>
      </svg>`;
    }
  }
};
