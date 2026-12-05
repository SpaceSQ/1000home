// ============================================================================
// 千家智建 1000home.com — 核心交互状态机与全模块渲染引擎 (Application Layer v4.0)
// 含：1) 参照 taocross.world 的 10 国语言全量切换（UI + 正文 + 12份报价表 + CSV/合同导出附件）
//     2) 大模型与智能体 / MCP 专用调用接口、接入指南与实时在线演练台
//     3) 首页 1 分钟卡通形象“智建小Q”中英双语注释 + 中文讲解同步配音宣传片剧场
// ============================================================================

(function () {
  const DATA = window.QIANJIA_DATA;
  const QUOTES = window.QIANJIA_QUOTES;
  const BP = window.QIANJIA_BLUEPRINTS;
  const RETROFIT = window.QIANJIA_RETROFIT;
  const FUTURELAB = window.QIANJIA_FUTURELAB;
  const I18N = window.QIANJIA_I18N;
  const CONNECTOR = window.QIANJIA_CONNECTOR;
  const STORAGE_KEY = "qj_1000home_demo_v6";

  function t(str, langOverride) {
    const useLang = langOverride || (state && state.lang) || "zh-CN";
    if (!I18N || useLang === "zh-CN") return String(str == null ? "" : str);
    return I18N.tr(str, useLang);
  }

  function detectInitialLang() {
    try {
      const params = new URLSearchParams(window.location.search || "");
      const qLang = params.get("lang");
      if (qLang && I18N && I18N.LANGS.some((l) => l.code === qLang)) {
        return qLang;
      }
    } catch (e) {}
    return null;
  }

  function getDefaultState() {
    const preset = DATA.industryPresets.commercial;
    return {
      lang: detectInitialLang() || "zh-CN",
      role: "guest", // guest | vip | vendor | admin
      activeView: "home",
      canvasTab: "overview", // overview | blueprint | bom | partners | docs
      studioBomMode: "detailed", // detailed | summary
      blueprintLayer: "ALL", // ALL | BA | PDS | SEC | ACS | EMS | LGT | SPC
      activeQuoteId: "Q-COM-STD", // Q-COM-ECO..Q-PRK-FLG, Q-RSP-101..Q-RSP-103
      quoteSubFilter: "ALL",
      quoteOriginFilter: "ALL", // ALL | brand | domestic | imported
      quoteKeyword: "",
      retrofitPresetKey: "north_gov_12f",
      retrofitForm: RETROFIT ? JSON.parse(JSON.stringify(RETROFIT.PRESETS.north_gov_12f)) : null,
      mcpSelectedTool: "generate_smart_building_scheme",
      mcpArgsText: JSON.stringify(
        { industry: "commercial", city: "广州", area_sqm: 128000, tier: "standard", lang: "zh-CN" },
        null,
        2
      ),
      mcpLastOutput: "",
      userDashTab: "schemes", // schemes | brands | rfx | esg | billing
      adminDashTab: "overview", // overview | pricing | integrators | llm
      user: {
        loggedIn: false,
        name: "李建国（总工程师）",
        org: "广州越秀数智商业置业有限公司",
        phone: "020-8556-3422",
        email: "lijg@yuexiu-smart-demo.cn",
        isVip: false,
        vipPlanName: "未开通（免费探索用户）",
        vipOrderNo: ""
      },
      studioForm: {
        presetKey: "commercial",
        projectName: preset.projectName,
        ownerOrg: preset.ownerOrg,
        city: "广州",
        areaSqm: preset.areaSqm,
        floors: preset.floors,
        certTarget: preset.certTarget,
        tier: "standard",
        requirementDesc: preset.requirementDesc
      },
      isGenerating: false,
      savedSchemes: [
        buildSchemeSnapshot("commercial", "广州", 128000, "standard", preset.projectName, preset.ownerOrg),
        buildSchemeSnapshot("hospital", "广州", 96000, "standard", DATA.industryPresets.hospital.projectName, DATA.industryPresets.hospital.ownerOrg),
        buildSchemeSnapshot("park", "广州", 165000, "standard", DATA.industryPresets.park.projectName, DATA.industryPresets.park.ownerOrg)
      ],
      matchmakingList: JSON.parse(JSON.stringify(DATA.initialMatchmakingList)),
      expertTickets: [
        {
          ticketId: "EXP-20261204-01",
          project: "广州琶洲·粤港澳数智金融中心综合体",
          question: "42层超甲级塔楼采用霍尼韦尔VAV变风量与海尔磁悬浮冷站群控，BACnet跨品牌接口责任界面如何在招标书中锁定？",
          assignedExpert: "赵哲身教授（BAS节能智库泰斗） + 成都冯总方案专家组",
          status: "已出具专家复核意见",
          reply: "建议在《楼宇自控与高效冷站技术规格书》第4.3条明确：冷站群控柜向上提供标准 BACnet/IP 协议点表（遵循 ASHRAE Guideline 36 冷冻水供回水温度重置序列），由总集成商统一汇入 WEBs-N4 管理层，严禁收取私有协议网关解码费。"
        }
      ],
      orders: [
        {
          orderNo: "ORD-20261201-FD008",
          org: "万科华南商业资产运营中心（种子创始会员样本）",
          plan: "千家智建全球顾问年费会员 ($5,000 / 年)",
          amountText: "$5,000.00 USD (折合 ¥36,000.00)",
          payMethod: "企业对公电汇 / 跨境服务贸易结算",
          paidAt: "2026-12-01 14:20",
          status: "已生效"
        }
      ],
      chatHistory: [
        {
          sender: "ai",
          author: "千家智建 AI 空间智能体 (Gemini + Grok + 千家26年知识图谱)",
          text: "您好！我是千家智建垂类大模型空间智能体。我已连接千家智客 38.6 万+ 真实智能化方案报价库、12 份工程级详细子产品线与配件报价清单、10,000+ 监测品牌与全国 21 万家集成服务商数据库，并支持 10 国语言全量互通与 MCP 智能体实时调用。您可以直接询问子系统选型、品牌产品线对比、国产与进口配件选型建议，或一键呼叫人类方案设计专家介入！"
        }
      ]
    };
  }

  function buildSchemeSnapshot(presetKey, city, areaSqm, tier, customName, customOrg) {
    const base = DATA.industryPresets[presetKey] || DATA.industryPresets.commercial;
    const targetArea = Number(areaSqm) || base.areaSqm;
    const areaRatio = Math.max(0.25, targetArea / base.areaSqm);
    const quoteTemplate = QUOTES ? QUOTES.getByPresetAndTier(presetKey, tier) : null;
    const tierLabel =
      tier === "economic"
        ? "经济实用优选档"
        : tier === "flagship"
        ? "国际旗舰标杆档"
        : "绿色高效推荐档（帕累托最优）";

    let detailedItems = [];
    let equipTotal = 0;
    let groupedItems = [];

    if (quoteTemplate) {
      detailedItems = quoteTemplate.items.map((it) => {
        const isSinglePlatform = it.qty === 1 && (it.unit === "套" || it.unit === "项");
        const scaledQty =
          Math.abs(areaRatio - 1) < 0.001
            ? it.qty
            : isSinglePlatform
            ? 1
            : Math.max(1, Math.round(it.qty * areaRatio));
        const sub = scaledQty * it.unitPrice;
        equipTotal += sub;
        return Object.assign({}, it, {
          qty: scaledQty,
          subtotal: sub
        });
      });

      const subMap = new Map();
      detailedItems.forEach((it) => {
        if (!subMap.has(it.subsystemCode)) {
          subMap.set(it.subsystemCode, {
            subsystemCode: it.subsystemCode,
            subsystem: it.subsystemName,
            brandsSet: new Set(),
            linesList: [],
            itemCount: 0,
            subtotal: 0
          });
        }
        const g = subMap.get(it.subsystemCode);
        g.itemCount += 1;
        g.subtotal += it.subtotal;
        if (it.originTag === "brand") {
          g.brandsSet.add(it.brandTitle);
          g.linesList.push(it.itemName + "（" + it.productLine.replace("子品牌/产品线：", "") + "）");
        } else {
          g.brandsSet.add(it.brandTitle);
        }
      });

      groupedItems = Array.from(subMap.values()).map((g) => ({
        subsystem: g.subsystem,
        brands: Array.from(g.brandsSet),
        specModel: g.linesList.slice(0, 2).join("；"),
        qtyText: "含 " + g.itemCount + " 项设备及配件细目",
        unitPrice: Math.round(g.subtotal / Math.max(1, g.itemCount)),
        subtotal: g.subtotal,
        marginNote: "点击上方【完整逐项明细表】或跳转【12份详细报价库】可查看具体型号、国产/进口配件与国标参数"
      }));
    } else {
      const tierFactor = tier === "economic" ? 0.86 : tier === "flagship" ? 1.18 : 1.0;
      groupedItems = base.bomItems.map((item) => {
        const numMatch = String(item.qty).match(/([\d,]+)/);
        const rawQty = numMatch ? Number(numMatch[1].replace(/,/g, "")) : 100;
        const unitSuffix = String(item.qty).replace(/[\d,\s]+/, "");
        const scaledQty = Math.max(1, Math.round(rawQty * areaRatio));
        const scaledUnitPrice = Math.round(item.unitPrice * tierFactor);
        const subtotal = scaledQty * scaledUnitPrice;
        equipTotal += subtotal;
        return {
          subsystem: item.subsystem,
          brands: item.brands,
          specModel: item.specModel,
          qtyText: scaledQty.toLocaleString() + " " + unitSuffix,
          unitPrice: scaledUnitPrice,
          subtotal,
          marginNote: item.marginNote
        };
      });
    }

    const rMin = quoteTemplate ? quoteTemplate.integrationRateMin : base.integrationRateMin;
    const rMax = quoteTemplate ? quoteTemplate.integrationRateMax : base.integrationRateMax;
    const intMin = Math.round(equipTotal * rMin);
    const intMax = Math.round(equipTotal * rMax);
    const grandEstimate = equipTotal + Math.round((intMin + intMax) / 2);
    const integrators = DATA.integratorsByCity[city] || DATA.integratorsByCity["广州"];

    return {
      schemeId: "SCH-" + presetKey.slice(0, 3).toUpperCase() + "-" + Math.floor(1000 + Math.random() * 8999),
      linkedQuoteId: quoteTemplate ? quoteTemplate.quoteId : "Q-COM-STD",
      createdAt: new Date().toLocaleString("zh-CN", { hour12: false }),
      presetKey,
      industryName: base.industryName,
      projectName: customName || base.projectName,
      ownerOrg: customOrg || base.ownerOrg,
      city: city || "广州",
      areaSqm: targetArea,
      floors: base.floors,
      certTarget: base.certTarget,
      tier,
      tierLabel,
      aiSummary: base.aiSummary,
      standardsApplied: base.standardsApplied,
      bomItems: groupedItems,
      detailedItems,
      equipTotal,
      intMin,
      intMax,
      grandEstimate,
      recommendedIntegrators: integrators
    };
  }

  let state = loadState();

  function loadState() {
    const urlLang = detectInitialLang();
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.savedSchemes && parsed.savedSchemes.length > 0) {
          if (!parsed.activeQuoteId) parsed.activeQuoteId = "Q-COM-STD";
          if (!parsed.studioBomMode) parsed.studioBomMode = "detailed";
          if (!parsed.lang) parsed.lang = "zh-CN";
          if (urlLang) parsed.lang = urlLang;
          if (!parsed.mcpSelectedTool) parsed.mcpSelectedTool = "generate_smart_building_scheme";
          if (!parsed.mcpArgsText) {
            parsed.mcpArgsText = JSON.stringify(
              { industry: "commercial", city: "广州", area_sqm: 128000, tier: "standard", lang: parsed.lang },
              null,
              2
            );
          }
          return parsed;
        }
      }
    } catch (e) {}
    return getDefaultState();
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {}
  }

  if (CONNECTOR && typeof CONNECTOR.registerAppHooks === "function") {
    CONNECTOR.registerAppHooks({
      getLang: function () {
        return state.lang || "zh-CN";
      },
      onMcpWriteAction: function (args, receiptId) {
        if (args.action_type === "launch_rfx") {
          state.matchmakingList.unshift({
            rfxId: receiptId,
            linkedQuoteId: "Q-COM-STD",
            projectName: args.project_name || "智能体自动创建智慧建筑项目",
            industry: "MCP 智能体自动报建项目",
            city: args.city || "广州",
            ownerOrg: args.company_name || "企业采购AI智能体",
            createdAt: new Date().toLocaleString("zh-CN", { hour12: false }),
            deadline: "2026-12-30 18:00",
            budgetEstimate: args.quoted_amount || "按千家智建阳光估价核定",
            invitedBrands: DATA.brands.slice(0, 5).map((b) => b.name),
            invitedIntegrators: DATA.integratorsByCity["广州"].map((i) => i.name),
            specialNote: "通过千家智建 MCP 接口自动发起对接邀约",
            status: "MCP智能体征集中",
            responses: []
          });
        } else if (state.matchmakingList.length > 0) {
          state.matchmakingList[0].responses.unshift({
            respId: receiptId,
            linkedQuoteId: "Q-RSP-103",
            responderType: "MCP智能体响应",
            companyName: args.company_name || "智能体自动投标响应方",
            submittedAt: new Date().toLocaleString("zh-CN", { hour12: false }),
            quotedAmount: args.quoted_amount || "¥236.00 万元（含税及原厂质保）",
            deliveryCycle: "合同签订后 14 天进场，40 天完成联调",
            warrantyTerms: "3年原厂质保 + 本地驻点工程师2小时响应",
            techHighlight: "通过千家智建 MCP 接口实时校验 GB 55024 强条并自动递交分项清单承诺。",
            contactPerson: "AI 招投标智能体网关",
            verifiedBadge: "MCP 协议实时核验通过"
          });
        }
        saveState();
      }
    });
  }

  function formatMoneyWan(yuan) {
    return "¥" + (yuan / 10000).toFixed(2) + " 万";
  }

  function formatYuan(yuan) {
    return "¥" + Number(yuan).toLocaleString("zh-CN");
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatRemarkWithStandards(remarkText) {
    const safe = escapeHtml(remarkText);
    const stdRegex =
      /(GB\/T\s?\d+(?:\.\d+)?(?:-\d{4})?|GB\s?\d+(?:-\d{4})?|ISO\/IEC\s?\d+(?:-\d+)?|ISO\s?\d+(?:-\d+)?|IEC\s?\d+(?:-\d+)*(?:\s?Class\s?[A0-9.S]+)?|ASHRAE\s(?:Guideline\s36-2024|Standard\s170|TC\s9\.9|90\.\d)|TIA-[\d.A-Z-]+|EN\s?\d+(?:-\d+)?|LEED\s(?:v5|Healthcare)|WELL\sv2|财会〔2025〕34号|Brick\sSchema(?:\sv1\.5)?|Brick\sv1\.5|GA\/T\s?\d+|GA\s?\d+|CJ\/T\s?\d+|YD\/T\s?\d+|YD\s?\d+|GM\/T\s?\d+|IEEE\s?[\d.a-z]+|CJJ\s?\d+|JGJ\s?\d+|YY\s?\d+|QB\/T\s?\d+|DIN\s1946-4|ANSI\/FCI\s70-2|ITU-T\sG\.652\.D|UL\s?94\s?V-0|UL\s?916|BTL|CBAM|GDPR|CMIS\s5\.0)/g;
    return safe.replace(stdRegex, '<span class="std-chip">$1</span>');
  }

  function renderOriginCell(it) {
    if (it.originTag === "brand") {
      return `
        <span class="origin-pill-brand">🏷️ ${escapeHtml(it.brandTitle)}</span>
        <span class="origin-pill-line">${escapeHtml(it.productLine)}</span>
      `;
    }
    if (it.originTag === "imported") {
      return `
        <span class="origin-pill-imported">🌍 ${escapeHtml(it.brandTitle)}</span>
        <span class="origin-subdesc">${escapeHtml(it.productLine)}</span>
      `;
    }
    return `
      <span class="origin-pill-domestic">🇨🇳 ${escapeHtml(it.brandTitle)}</span>
      <span class="origin-subdesc">${escapeHtml(it.productLine)}</span>
    `;
  }

  function toast(msg) {
    const box = document.getElementById("toastContainer");
    if (!box) return;
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = t(msg);
    box.appendChild(el);
    setTimeout(() => {
      el.remove();
    }, 3600);
  }

  // ===================== Full-Volume 10-Language Application =====================
  function applyI18n() {
    if (!I18N) return;
    const lang = state.lang || "zh-CN";
    document.querySelectorAll(".lang-pill").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.lang === lang);
    });
    const root = document.getElementById("qjAppRoot");
    if (root) {
      I18N.localizeDOM(root, lang);
    }
    document.title = t("千家智建 1000home.com — 智慧建筑垂直大模型与空间智能体服务平台", lang);
  }

  window.switchLanguage = function (langCode) {
    if (!I18N) return;
    const meta = I18N.getLangMeta(langCode);
    state.lang = meta.code;
    try {
      const parsedArgs = JSON.parse(state.mcpArgsText || "{}");
      parsedArgs.lang = meta.code;
      state.mcpArgsText = JSON.stringify(parsedArgs, null, 2);
    } catch (e) {}
    saveState();
    renderAll();
    toast("全站界面、12份报价清单表与导出附件语言已切换为：" + meta.label);
  };

  // ===================== 1-Minute Promo Video + Synchronized Mandarin Voice =====================
  const PROMO_VO_SEGMENTS = [
    { start: 0, end: 8.8, text: "各位建筑业主和投资管理方朋友好！我是千家智建顾问小Q。做智能建筑，最怕方案慢、报价黑箱和恶意低价减配。" },
    { start: 9.0, end: 18.8, text: "依托千家智客二十六年行业积淀与三十八万套真实报价库，千家智建为您打造AI首席供应链顾问！" },
    { start: 19.0, end: 30.8, text: "第一步，在线输入需求，秒级免费生成建筑外观图、智能化平面图，以及十二份列明子产品线和国产进口配件的阳光报价单。" },
    { start: 31.0, end: 41.8, text: "第二步，一键发起项目需求对接，直连霍尼韦尔、康普、海康等九大品牌与本地三强集成商，综合降本百分之十五以上！" },
    { start: 42.0, end: 51.8, text: "第三步，AI智能体协同国标泰斗把关，支持十国语言与MCP接口，建成后持续巡检，助您节能降碳百分之二十四以上！" },
    { start: 52.0, end: 60.0, text: "每年仅需五千美元，上线即享十倍顾问回报。立即访问1000home点com，开启智慧建筑新未来！" }
  ];

  let promoVoiceActive = false;
  let lastSpokenIdx = -1;

  function pickChineseVoice() {
    if (!("speechSynthesis" in window)) return null;
    const voices = window.speechSynthesis.getVoices() || [];
    return (
      voices.find((v) => /zh[-_]CN/i.test(v.lang) && /Ting|Meijia|Xiaoxiao|Yunxi|Sin/i.test(v.name)) ||
      voices.find((v) => /zh[-_]CN/i.test(v.lang)) ||
      voices.find((v) => /^zh/i.test(v.lang)) ||
      null
    );
  }

  function speakPromoSegment(idx) {
    if (!("speechSynthesis" in window) || idx < 0 || idx >= PROMO_VO_SEGMENTS.length) return;
    window.speechSynthesis.cancel();
    const seg = PROMO_VO_SEGMENTS[idx];
    const utter = new SpeechSynthesisUtterance(seg.text);
    utter.lang = "zh-CN";
    utter.rate = 1.12;
    utter.pitch = 1.04;
    const zhVoice = pickChineseVoice();
    if (zhVoice) utter.voice = zhVoice;
    window.speechSynthesis.speak(utter);
    const statusEl = document.getElementById("promoVoiceStatus");
    if (statusEl) {
      statusEl.innerHTML = `<span style="color:#34d399;font-weight:700;">🔊 小Q中文语音同步播报中（第 ${idx + 1}/6 幕）：${escapeHtml(seg.text)}</span>`;
    }
  }

  function bindPromoVideoEvents() {
    const vid = document.getElementById("qjPromoVideo");
    if (!vid || vid.__qjBound) return;
    vid.__qjBound = true;

    vid.addEventListener("timeupdate", function () {
      const cur = vid.currentTime || 0;
      const idx = PROMO_VO_SEGMENTS.findIndex((s) => cur >= s.start && cur < s.end);
      document.querySelectorAll(".promo-chapter-item").forEach((el, i) => {
        el.classList.toggle("active", i === idx);
      });
      if (promoVoiceActive && !vid.paused && idx !== -1 && idx !== lastSpokenIdx) {
        lastSpokenIdx = idx;
        speakPromoSegment(idx);
      }
    });

    vid.addEventListener("ended", function () {
      promoVoiceActive = false;
      lastSpokenIdx = -1;
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    });
  }

  window.playPromoWithVoice = function () {
    const vid = document.getElementById("qjPromoVideo");
    if (!vid) return;
    bindPromoVideoEvents();
    promoVoiceActive = true;
    lastSpokenIdx = -1;
    vid.volume = 0.26;
    if (vid.currentTime >= 59) vid.currentTime = 0;
    vid.play().catch(() => {});
    const cur = vid.currentTime || 0;
    const idx = PROMO_VO_SEGMENTS.findIndex((s) => cur >= s.start && cur < s.end);
    if (idx !== -1) {
      lastSpokenIdx = idx;
      speakPromoSegment(idx);
    }
    toast("已开启“智建小Q”1分钟中文语音同步讲解 + 中英双语字幕播放！");
  };

  window.stopPromoVoice = function () {
    promoVoiceActive = false;
    lastSpokenIdx = -1;
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    const vid = document.getElementById("qjPromoVideo");
    if (vid) vid.pause();
    toast("已暂停宣传片与语音播报");
  };

  window.seekPromoChapter = function (sec) {
    const vid = document.getElementById("qjPromoVideo");
    if (!vid) return;
    bindPromoVideoEvents();
    lastSpokenIdx = -1;
    vid.currentTime = Number(sec) || 0;
    vid.play().catch(() => {});
  };

  // ===================== Global Navigation & Role Switching =====================
  window.appNav = function (viewId) {
    state.activeView = viewId;
    saveState();
    renderAll();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  window.openQuoteSheet = function (quoteId) {
    state.activeQuoteId = quoteId || "Q-COM-STD";
    state.quoteSubFilter = "ALL";
    state.quoteOriginFilter = "ALL";
    state.quoteKeyword = "";
    state.activeView = "quotes";
    saveState();
    renderAll();
    const detailEl = document.getElementById("activeQuoteDetailContainer");
    if (detailEl) {
      detailEl.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
    const q = QUOTES ? QUOTES.getById(state.activeQuoteId) : null;
    if (q) {
      toast("已打开详细产品清单：" + q.shortLabel + "（共 " + q.itemCount + " 项细目）");
    }
  };

  window.switchDemoRole = function (role) {
    state.role = role;
    if (role === "guest") {
      state.user.loggedIn = false;
      state.user.isVip = false;
      state.user.vipPlanName = "未开通（免费探索用户）";
      toast("已切换为【访客 / 新业主视角】：可体验在线注册、浏览 12 份详细报价单及购买 $5,000/年会员");
    } else if (role === "vip") {
      state.user.loggedIn = true;
      state.user.isVip = true;
      state.user.name = "李建国（总工程师）";
      state.user.org = "广州越秀数智商业置业有限公司";
      state.user.vipPlanName = "千家智建全球顾问年费会员 ($5,000/年 · 已激活)";
      state.user.vipOrderNo = state.user.vipOrderNo || "ORD-20261204-VIP88";
      toast("已切换为【VIP 年费会员视角】：已解锁全套五类招采合同、CSV明细清单导出与【项目需求对接】权限");
    } else if (role === "vendor") {
      state.user.loggedIn = true;
      state.activeView = "matchmaking";
      toast("已切换为【供应厂商 / 集成服务商视角】：可在项目需求对接大厅直接在线提交《响应书》及查看响应清单");
    } else if (role === "admin") {
      state.user.loggedIn = true;
      state.activeView = "sys-admin";
      toast("已切换为【平台创始人 / 超级管理员视角】：正在查看千家智建运营总控与防恶竞风控后台");
    }
    saveState();
    renderAll();
  };

  window.resetDemoData = function () {
    const keepLang = state.lang || "zh-CN";
    localStorage.removeItem(STORAGE_KEY);
    state = getDefaultState();
    state.lang = keepLang;
    saveState();
    renderAll();
    toast("演示数据已恢复至初始满血状态（含全部 12 份详细产品报价清单）！");
  };

  // ===================== Registration & Login Modal =====================
  window.openAuthModal = function () {
    document.getElementById("authModal").classList.add("open");
    applyI18n();
  };
  window.closeAuthModal = function () {
    document.getElementById("authModal").classList.remove("open");
  };
  window.submitRegistration = function (e) {
    if (e) e.preventDefault();
    const name = document.getElementById("regName").value.trim() || "张明远（基建总监）";
    const org = document.getElementById("regOrg").value.trim() || "广州珠江新城智慧投资建设有限公司";
    const phone = document.getElementById("regPhone").value.trim() || "020-8556-3422";
    const email = document.getElementById("regEmail").value.trim() || "zhangmy@zhujiang-demo.cn";

    state.user.loggedIn = true;
    state.user.name = name;
    state.user.org = org;
    state.user.phone = phone;
    state.user.email = email;
    saveState();
    window.closeAuthModal();
    renderAll();
    toast("欢迎您，" + name + "！企业业主账号注册登录成功，现可免费生成初步设计方案或升级会员。");
  };

  // ===================== Membership Payment ($5,000/yr) Modal =====================
  window.openPayModal = function (planType) {
    document.getElementById("payPlanSelect").value = planType || "pro_usd";
    window.updatePayAmountPreview();
    document.getElementById("payModal").classList.add("open");
    applyI18n();
  };
  window.closePayModal = function () {
    document.getElementById("payModal").classList.remove("open");
  };
  window.updatePayAmountPreview = function () {
    const val = document.getElementById("payPlanSelect").value;
    const labelEl = document.getElementById("payAmountDisplay");
    let txt = "";
    if (val === "pro_usd") txt = "$5,000.00 USD / 年（支持跨境电汇及在线企业结算，或折合 ¥36,000 人民币对公支付）";
    else if (val === "single_pass") txt = "$1,800.00 USD / 单项目通行证（折合 ¥12,800 人民币，含1年存量运维监测）";
    else txt = "$28,000.00 USD / 年（大型商业地产/医院/园区多项目集团旗舰版 Vault）";
    labelEl.textContent = t(txt);
    if (labelEl.firstChild) labelEl.firstChild.__zhOrig = txt;
  };
  window.confirmMembershipPayment = function (e) {
    if (e) e.preventDefault();
    const planVal = document.getElementById("payPlanSelect").value;
    const payChannel = document.getElementById("payChannelSelect").value;
    const invoiceOrg = document.getElementById("payInvoiceOrg").value.trim() || state.user.org;

    const orderNo = "ORD-20261204-" + Math.floor(1000 + Math.random() * 9000);
    const planTitle =
      planVal === "pro_usd"
        ? "千家智建全球顾问年费会员 ($5,000 / 年)"
        : planVal === "single_pass"
        ? "千家智建单项目深化招采通行证 ($1,800 / 次)"
        : "千家智建集团资产旗舰版 ($28,000 / 年)";
    const amountText =
      planVal === "pro_usd"
        ? "$5,000.00 USD (¥36,000.00)"
        : planVal === "single_pass"
        ? "$1,800.00 USD (¥12,800.00)"
        : "$28,000.00 USD (¥198,000.00)";

    state.user.loggedIn = true;
    state.user.org = invoiceOrg;
    state.user.isVip = true;
    state.user.vipPlanName = planTitle;
    state.user.vipOrderNo = orderNo;
    state.role = "vip";

    state.orders.unshift({
      orderNo,
      org: invoiceOrg,
      plan: planTitle,
      amountText,
      payMethod: payChannel,
      paidAt: new Date().toLocaleString("zh-CN", { hour12: false }),
      status: "已支付 · 电子发票与顾问合同已签发"
    });

    saveState();
    window.closePayModal();
    renderAll();
    toast("支付成功！会员订单 " + orderNo + " 已实时激活，您已解锁全套五类招采合同与CSV工程清单导出特权！");
  };

  // ===================== Studio: 3×3 Industry & Tier Presets =====================
  window.selectStudioPreset = function (presetKey, jumpToStudio, targetTab, customTier) {
    const p = DATA.industryPresets[presetKey];
    if (!p) return;
    const useTier = customTier || "standard";
    state.studioForm = {
      presetKey,
      projectName: p.projectName,
      ownerOrg: p.ownerOrg,
      city: p.city,
      areaSqm: p.areaSqm,
      floors: p.floors,
      certTarget: p.certTarget,
      tier: useTier,
      requirementDesc: p.requirementDesc
    };
    state.blueprintLayer = "ALL";
    if (jumpToStudio) {
      state.activeView = "studio";
    }
    const snap = buildSchemeSnapshot(presetKey, p.city, p.areaSqm, useTier, p.projectName, p.ownerOrg);
    state.savedSchemes = [snap, ...state.savedSchemes.filter((s) => !(s.presetKey === presetKey && s.tier === useTier))].slice(0, 10);
    state.canvasTab = targetTab || "overview";
    saveState();
    renderAll();
    if (jumpToStudio) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      toast("已载入【" + p.industryName + " · " + snap.tierLabel + "】外观图、智能化平面图与详细报价清单！");
    }
  };

  window.quickSwitchStudioTier = function (tierVal) {
    state.studioForm.tier = tierVal;
    const f = state.studioForm;
    const snap = buildSchemeSnapshot(f.presetKey, f.city, f.areaSqm, tierVal, f.projectName, f.ownerOrg);
    state.savedSchemes.unshift(snap);
    if (state.savedSchemes.length > 10) state.savedSchemes.pop();
    saveState();
    renderAll();
    toast("已切换为【" + snap.tierLabel + "】对应子品牌产品线与配件报价清单（" + snap.linkedQuoteId + "）！");
  };

  window.setStudioBomMode = function (mode) {
    state.studioBomMode = mode;
    saveState();
    renderStudioView();
    applyI18n();
  };

  window.setBlueprintLayer = function (layerCode) {
    state.blueprintLayer = layerCode;
    saveState();
    renderStudioView();
    applyI18n();
  };

  window.runAiSchemeGenerator = function (e) {
    if (e) e.preventDefault();
    const projectName = document.getElementById("inpProjectName").value.trim();
    const ownerOrg = document.getElementById("inpOwnerOrg").value.trim();
    const city = document.getElementById("inpCity").value;
    const areaSqm = Number(document.getElementById("inpArea").value) || 100000;
    const tier = document.getElementById("inpTier").value;
    const desc = document.getElementById("inpDesc").value.trim();

    state.studioForm.projectName = projectName;
    state.studioForm.ownerOrg = ownerOrg;
    state.studioForm.city = city;
    state.studioForm.areaSqm = areaSqm;
    state.studioForm.tier = tier;
    state.studioForm.requirementDesc = desc;

    state.isGenerating = true;
    renderStudioView();
    applyI18n();

    setTimeout(() => {
      state.isGenerating = false;
      const newScheme = buildSchemeSnapshot(state.studioForm.presetKey, city, areaSqm, tier, projectName, ownerOrg);
      state.savedSchemes.unshift(newScheme);
      if (state.savedSchemes.length > 10) state.savedSchemes.pop();
      state.canvasTab = "bom";
      state.studioBomMode = "detailed";
      saveState();
      renderAll();
      toast("AI 方案模拟、智能化平面图与逐项产品/配件详细报价单生成完毕！");
    }, 550);
  };

  window.setCanvasTab = function (tab) {
    state.canvasTab = tab;
    saveState();
    renderStudioView();
    applyI18n();
  };

  // ===================== 12-Quote Detailed BOM Library & Localized Attachments =====================
  window.setQuoteFilter = function (field, val) {
    if (field === "sub") state.quoteSubFilter = val;
    else if (field === "origin") state.quoteOriginFilter = val;
    saveState();
    renderQuotesView();
    applyI18n();
  };

  window.onQuoteKeywordInput = function (val) {
    state.quoteKeyword = val || "";
    saveState();
    renderActiveQuoteTableBodyOnly();
    applyI18n();
  };

  window.resetQuoteFilters = function () {
    state.quoteSubFilter = "ALL";
    state.quoteOriginFilter = "ALL";
    state.quoteKeyword = "";
    saveState();
    renderQuotesView();
    applyI18n();
  };

  function getFilteredQuoteItems(q) {
    if (!q || !q.items) return [];
    const kw = (state.quoteKeyword || "").trim().toLowerCase();
    return q.items.filter((it) => {
      if (state.quoteSubFilter !== "ALL" && it.subsystemCode !== state.quoteSubFilter) return false;
      if (state.quoteOriginFilter !== "ALL" && it.originTag !== state.quoteOriginFilter) return false;
      if (kw) {
        const rawHay = (
          it.itemName + " " + it.brandTitle + " " + it.productLine + " " + it.modelSpec + " " + it.subsystemName + " " + it.remark
        ).toLowerCase();
        const locHay = t(rawHay).toLowerCase();
        if (!rawHay.includes(kw) && !locHay.includes(kw)) return false;
      }
      return true;
    });
  }

  window.exportActiveQuoteCsv = function () {
    if (!QUOTES) return;
    const q = QUOTES.getById(state.activeQuoteId);
    if (!q) return;
    const lang = state.lang || "zh-CN";

    const header = [
      "报价单号",
      "报价单名称",
      "序号",
      "所属子系统",
      "产品或配件名称",
      "归属分类",
      "品牌或国产/进口宽泛标签",
      "系统解决方案子品牌/产品线或配件说明",
      "规格型号与配置参数",
      "单位",
      "数量",
      "综合单价(CNY)",
      "分项合价(CNY)",
      "备注(核心技术指标与国际/国家标准)"
    ].map((h) => t(h, lang));

    const csvEscape = (v) => '"' + String(v == null ? "" : v).replace(/"/g, '""') + '"';
    const lines = [header.map(csvEscape).join(",")];
    q.items.forEach((it) => {
      const originLabel = it.originTag === "brand" ? "指定品牌产品线" : it.originTag === "imported" ? "进口配件类" : "国产配件类";
      lines.push(
        [
          q.quoteId,
          t(q.title, lang),
          it.seq,
          t(it.subsystemName, lang),
          t(it.itemName, lang),
          t(originLabel, lang),
          t(it.brandTitle, lang),
          t(it.productLine, lang),
          t(it.modelSpec, lang),
          t(it.unit, lang),
          it.qty,
          it.unitPrice,
          it.subtotal,
          t(it.remark, lang)
        ]
          .map(csvEscape)
          .join(",")
      );
    });
    lines.push(
      [
        q.quoteId,
        t(q.title, lang),
        t("合计", lang),
        "",
        t("本单设备与系统/响应总计", lang),
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        q.equipSubtotal,
        t(q.pricingBasis, lang)
      ]
        .map(csvEscape)
        .join(",")
    );

    const blob = new Blob(["\uFEFF" + lines.join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = q.quoteId + "_" + lang + "_BOM_Quotation.csv";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    toast("已按当前语言 (" + lang + ") 导出 " + q.quoteId + " 详细产品报价清单 (.CSV)！");
  };

  window.exportAll12QuotesCsv = function () {
    if (!QUOTES) return;
    const lang = state.lang || "zh-CN";
    const csvEscape = (v) => '"' + String(v == null ? "" : v).replace(/"/g, '""') + '"';
    const header = [
      "单据序号",
      "报价单号",
      "类型",
      "报价单标题",
      "条目序号",
      "子系统模块",
      "产品/配件名称",
      "品牌或国产/进口标签",
      "子品牌/产品线或宽泛类别",
      "规格型号",
      "单位",
      "数量",
      "单价(CNY)",
      "合价(CNY)",
      "备注(技术指标与国际/国家标准)"
    ].map((h) => t(h, lang));

    const lines = [header.map(csvEscape).join(",")];
    QUOTES.allQuotes.forEach((q) => {
      q.items.forEach((it) => {
        lines.push(
          [
            q.orderIndex,
            q.quoteId,
            t(q.quoteGroup === "scheme" ? "行业分档方案报价" : "项目对接响应报价", lang),
            t(q.title, lang),
            it.seq,
            t(it.subsystemName, lang),
            t(it.itemName, lang),
            t(it.brandTitle, lang),
            t(it.productLine, lang),
            t(it.modelSpec, lang),
            t(it.unit, lang),
            it.qty,
            it.unitPrice,
            it.subtotal,
            t(it.remark, lang)
          ]
            .map(csvEscape)
            .join(",")
        );
      });
    });

    const blob = new Blob(["\uFEFF" + lines.join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "1000home_All_12_Quotations_220_Items_" + lang + ".csv";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    toast("全部 12 份报价单（220 项工程细目）已按当前语言 (" + lang + ") 合并导出为 CSV 附件！");
  };

  window.previewActiveQuoteDoc = function () {
    if (!QUOTES) return;
    const q = QUOTES.getById(state.activeQuoteId);
    if (!q) return;
    const lang = state.lang || "zh-CN";

    const itemLines = q.items
      .map(
        (it) =>
          `[${it.seq}] [${it.subsystemCode}] ${t(it.itemName, lang)}\n` +
          `     • ${t("品牌/产地：", lang)}${t(it.brandTitle, lang)} | ${t(it.productLine, lang)}\n` +
          `     • ${t("型号规格：", lang)}${t(it.modelSpec, lang)}\n` +
          `     • ${t("数量单价：", lang)}${it.qty.toLocaleString()} ${t(it.unit, lang)} × ¥${it.unitPrice.toLocaleString()} = ¥${it.subtotal.toLocaleString()} CNY\n` +
          `     • ${t("技术与标准备注：", lang)}${t(it.remark, lang)}`
      )
      .join("\n\n");

    const rawFooter =
      q.quoteGroup === "scheme"
        ? `【知名品牌及子产品线主设备合价】：${formatYuan(q.brandSubtotal)}（${formatMoneyWan(q.brandSubtotal)}）\n` +
          `【国产配件及大宗辅材合价】：${formatYuan(q.domesticAccSubtotal)}（${formatMoneyWan(q.domesticAccSubtotal)}）\n` +
          `【进口精密传感/光模块/存储配件合价】：${formatYuan(q.importedAccSubtotal)}（${formatMoneyWan(q.importedAccSubtotal)}）\n` +
          `【系统设备与软件采购总计】：${formatYuan(q.equipSubtotal)}（${formatMoneyWan(q.equipSubtotal)}）\n` +
          `【本地集成安装服务参考区间】：${formatMoneyWan(q.intMin)} ～ ${formatMoneyWan(q.intMax)}\n` +
          `【一体化交付总估价基准】：${formatMoneyWan(q.grandTotal)}`
        : `【原厂/集成商主体产品与技术服务合价】：${formatYuan(q.brandSubtotal)}（${formatMoneyWan(q.brandSubtotal)}）\n` +
          `【国产标准配件及管槽线缆辅材合价】：${formatYuan(q.domesticAccSubtotal)}（${formatMoneyWan(q.domesticAccSubtotal)}）\n` +
          `【进口精密传感/测试仪器配件合价】：${formatYuan(q.importedAccSubtotal)}（${formatMoneyWan(q.importedAccSubtotal)}）\n` +
          `【正式响应书含税总报价】：${formatYuan(q.equipSubtotal)}（${formatMoneyWan(q.equipSubtotal)}）`;

    const docBody = `========================================================================
${t(q.title, lang)}
${t("单据编号：", lang)}${q.quoteId}    ${t("项目规模：", lang)}${t(q.city, lang)} · ${q.areaSqm.toLocaleString()} m²    ${t("细目总数：", lang)}${q.itemCount}
${t("编制引擎：千家智建 1000home.com 垂直大模型（融合方快3/报价优选38.6万套工程真值库）", lang)}
========================================================================

${t("一、 报价编制基准与防恶性竞争声明", lang)}
${t(q.pricingBasis, lang)}

${t("二、 逐项产品、子产品线、国产/进口配件及技术标准核定明细表", lang)}
------------------------------------------------------------------------
${itemLines}

------------------------------------------------------------------------
${t("三、 报价结构分类汇总", lang)}
${t(rawFooter, lang)}
========================================================================`;

    const modalTitleEl = document.getElementById("docModalTitle");
    modalTitleEl.textContent = t(q.shortLabel + " — 标准工程报价单预览", lang);
    if (modalTitleEl.firstChild) modalTitleEl.firstChild.__zhOrig = q.shortLabel + " — 标准工程报价单预览";

    document.getElementById("docModalContent").textContent = docBody;
    document.getElementById("docModalDownloadBtn").onclick = function () {
      const blob = new Blob([docBody], { type: "text/plain;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = q.quoteId + "_" + lang + "_Formal_Quotation.txt";
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      toast("已下载当前语言 (" + lang + ") 签章版报价单附件！");
    };
    document.getElementById("docModal").classList.add("open");
    applyI18n();
  };

  window.previewOrDownloadDoc = function (docType, doDownload) {
    const current = state.savedSchemes[0];
    if (!current) return;
    const lang = state.lang || "zh-CN";

    if (doDownload && !state.user.isVip) {
      toast("提示：完整可编辑招采合同文档导出为 $5,000/年会员专属权益，请先完成会员订阅开通！");
      window.openPayModal("pro_usd");
      return;
    }

    const docTitles = {
      bidding: "《智能化系统工程公开招标技术规格书（国标强审版）》",
      bom: "《智能建筑详细产品配置清单（含子品牌产品线与国产/进口配件估价表）》",
      rfq: "《品牌供应商标准成本拆解采购询价表（防低价恶竞版）》",
      supply_contract: "《智能建筑系统设备及软件授权采购合同（示范文本）》",
      integrator_contract: "《本地智能化系统集成安装、联调与维保服务购买合同》"
    };
    const rawTitle = docTitles[docType] || docTitles.bidding;
    const integratorsNames = current.recommendedIntegrators.map((i) => t(i.name, lang)).join(" / ");
    const detailLines = (current.detailedItems || [])
      .map(
        (it) =>
          `${it.seq}. [${it.subsystemCode}] ${t(it.itemName, lang)} | ${t(it.brandTitle, lang)} (${t(it.productLine, lang)}) | ${t("型号：", lang)}${t(it.modelSpec, lang)} | ${it.qty} ${t(it.unit, lang)} × ¥${it.unitPrice} = ¥${it.subtotal.toLocaleString()}\n    ${t("备注：", lang)}${t(it.remark, lang)}`
      )
      .join("\n");

    const rawHeaderAndFooter = `====================================================================
${t(rawTitle, lang)}
${t("生成引擎：千家智建 1000home.com 垂直大模型", lang)} (${current.linkedQuoteId})
DOC-${current.schemeId}    ${current.createdAt}    Language: ${lang}
====================================================================

${t("一、 项目概况与合规设计基准", lang)}
1. ${t("项目名称：", lang)}${t(current.projectName, lang)}
2. ${t("建设单位（业主方）：", lang)}${t(current.ownerOrg, lang)}
3. ${t("项目所在地：", lang)}${t(current.city, lang)}    ${t("总建筑面积：", lang)}${current.areaSqm.toLocaleString()} m²
4. ${t("方案档次定位：", lang)}${t(current.tierLabel, lang)}
5. ${t("强制执行规范：GB 55024-2022《建筑电气与智能化通用规范》、GB 50314-2015《智能建筑设计标准》、Brick Schema v1.5 数字孪生拓扑标准", lang)}

${t("二、 详细产品、子产品线及国产/进口配件报价明细", lang)} (${(current.detailedItems || []).length})
${detailLines}

--------------------------------------------------------------------
${t("【设备与软件系统市场采购估价合计】：", lang)}${t(formatMoneyWan(current.equipTotal), lang)} (${formatYuan(current.equipTotal)})
${t("【本地集成安装、深化出图与联调服务参考区间】：", lang)}${t(formatMoneyWan(current.intMin), lang)} ~ ${t(formatMoneyWan(current.intMax), lang)}
${t("【项目智能化一体化交付总估价基准】：", lang)}${t(formatMoneyWan(current.grandEstimate), lang)}
--------------------------------------------------------------------

${t("三、 平台匹配推荐的本地优选集成服务商名单", lang)} (${t(current.city, lang)} TOP 3)
${integratorsNames}

${t("四、 阳光招采与反恶性竞争特别条款", lang)}
1. ${t("投标人须按千家智建统一成本拆解表（知名品牌子产品线主材 / 国产或进口配件辅材 / 软件授权 / 合理工程毛利 / 备品维保）分项报价；", lang)}
2. ${t("任何偏离平台动态市场成本底线 -15% 以上的异常低价方案，将触发千家智建清标熔断并交由专家组重点质询。", lang)}
`;

    if (!doDownload) {
      const modalTitleEl = document.getElementById("docModalTitle");
      modalTitleEl.textContent = t(rawTitle, lang);
      if (modalTitleEl.firstChild) modalTitleEl.firstChild.__zhOrig = rawTitle;
      document.getElementById("docModalContent").textContent = rawHeaderAndFooter;
      document.getElementById("docModalDownloadBtn").onclick = function () {
        window.previewOrDownloadDoc(docType, true);
      };
      document.getElementById("docModal").classList.add("open");
      applyI18n();
    } else {
      const blob = new Blob([rawHeaderAndFooter], { type: "text/plain;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "1000home_" + docType + "_" + lang + ".txt";
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      toast("已成功生成并下载当前语言 (" + lang + ") 工程招采文档附件！");
    }
  };

  window.closeDocModal = function () {
    document.getElementById("docModal").classList.remove("open");
  };

  // ===================== Project Demand Matchmaking & Vendor Online Response =====================
  window.openLaunchRfxModal = function () {
    const current = state.savedSchemes[0];
    if (!current) return;
    document.getElementById("rfxProjName").value = t(current.projectName);
    document.getElementById("rfxOwnerOrg").value = t(state.user.loggedIn ? state.user.org : current.ownerOrg);
    document.getElementById("rfxCity").value = t(current.city);
    document.getElementById("rfxBudget").value = t(formatMoneyWan(current.grandEstimate) + "（关联报价单 " + current.linkedQuoteId + "）");
    document.getElementById("launchRfxModal").classList.add("open");
    applyI18n();
  };

  window.closeLaunchRfxModal = function () {
    document.getElementById("launchRfxModal").classList.remove("open");
  };

  window.submitNewRfxOrder = function (e) {
    if (e) e.preventDefault();
    const current = state.savedSchemes[0];
    const projName = document.getElementById("rfxProjName").value.trim();
    const ownerOrg = document.getElementById("rfxOwnerOrg").value.trim();
    const city = document.getElementById("rfxCity").value.trim();
    const budget = document.getElementById("rfxBudget").value.trim();
    const note = document.getElementById("rfxNote").value.trim() || "请关联品牌厂商与推荐集成服务商按千家智建详细清单在线提交正式响应书。";

    const checkedBrands = Array.from(document.querySelectorAll(".rfx-brand-chk:checked")).map((el) => el.value);
    const checkedInts = Array.from(document.querySelectorAll(".rfx-int-chk:checked")).map((el) => el.value);

    const newRfx = {
      rfxId: "RFX-20261204-" + Math.floor(100 + Math.random() * 899),
      linkedQuoteId: current ? current.linkedQuoteId : "Q-COM-STD",
      projectName: projName,
      industry: current ? current.industryName + " (" + current.areaSqm.toLocaleString() + "㎡)" : "智能建筑新建项目",
      city,
      ownerOrg,
      createdAt: new Date().toLocaleString("zh-CN", { hour12: false }),
      deadline: "2026-12-25 18:00",
      budgetEstimate: budget,
      invitedBrands: checkedBrands.length ? checkedBrands : DATA.brands.map((b) => b.name),
      invitedIntegrators: checkedInts.length ? checkedInts : (DATA.integratorsByCity["广州"]).map((i) => i.name),
      specialNote: note,
      status: "响应征集中（等待厂商与集成商提交响应书）",
      responses: []
    };

    state.matchmakingList.unshift(newRfx);
    state.activeView = "matchmaking";
    saveState();
    window.closeLaunchRfxModal();
    renderAll();
    toast("【项目需求对接】发布成功！已向选定的品牌厂商及本地集成服务商发送智能体即时邀约通知。");
  };

  window.openVendorResponseModal = function (rfxId) {
    document.getElementById("respTargetRfxId").value = rfxId;
    const rfx = state.matchmakingList.find((r) => r.rfxId === rfxId);
    document.getElementById("respTargetTitle").textContent = rfx ? t(rfx.projectName) + " (" + rfx.rfxId + ")" : rfxId;
    document.getElementById("vendorRespModal").classList.add("open");
    applyI18n();
  };

  window.closeVendorResponseModal = function () {
    document.getElementById("vendorRespModal").classList.remove("open");
  };

  function resolveQuoteIdForResponder(responderType, companyName) {
    if (companyName.includes("霍尼韦尔") || companyName.includes("海尔")) return "Q-RSP-101";
    if (companyName.includes("达实")) return "Q-RSP-102";
    if (responderType === "本地集成服务商" || companyName.includes("佳都") || companyName.includes("高新兴") || companyName.includes("宏景")) {
      return "Q-RSP-103";
    }
    return "Q-COM-STD";
  }

  window.submitVendorResponse = function (e) {
    if (e) e.preventDefault();
    const rfxId = document.getElementById("respTargetRfxId").value;
    const rfx = state.matchmakingList.find((r) => r.rfxId === rfxId);
    if (!rfx) return;

    const responderSelect = document.getElementById("respCompanySelect").value;
    const [responderType, companyName] = responderSelect.split("|");
    const quotedAmount = document.getElementById("respQuote").value.trim() || "¥228.50 万元（含税及原厂三年质保服务）";
    const deliveryCycle = document.getElementById("respCycle").value.trim() || "合同签订后 15 个自然日内现货交付";
    const warrantyTerms = document.getElementById("respWarranty").value.trim() || "3 年原厂标准质保 + 本地工程师驻场联调";
    const techHighlight = document.getElementById("respHighlight").value.trim() || "100% 响应千家智建清单技术参数，提供原厂授权函及 Brick Schema 标准协议开放接口。";
    const contactPerson = document.getElementById("respContact").value.trim() || "刘总监（华南重点工程部）";

    rfx.responses.unshift({
      respId: "RSP-" + Math.floor(200 + Math.random() * 799),
      linkedQuoteId: resolveQuoteIdForResponder(responderType, companyName),
      responderType,
      companyName,
      submittedAt: new Date().toLocaleString("zh-CN", { hour12: false }),
      quotedAmount,
      deliveryCycle,
      warrantyTerms,
      techHighlight,
      contactPerson,
      verifiedBadge: responderType === "本地集成服务商" ? "千家532认证AAA级集成商" : "千家严选原厂授权 · 阳光合规报价"
    });
    rfx.status = "响应活跃（已收到 " + rfx.responses.length + " 份正式响应书）";

    saveState();
    window.closeVendorResponseModal();
    renderAll();
    toast("《项目响应书》在线提交成功！业主方可在【项目需求对接】及【详细报价清单库】实时查看审阅。");
  };

  // ===================== AI Space Agent & Expert HITL Chat =====================
  window.sendAgentQuestion = function (presetText) {
    const inp = document.getElementById("agentChatInput");
    const q = presetText || (inp ? inp.value.trim() : "");
    if (!q) return;
    if (inp && !presetText) inp.value = "";

    state.chatHistory.push({ sender: "user", author: state.user.loggedIn ? state.user.name : "项目业主访客", text: q });

    const ql = q.toLowerCase();
    let reply = "";
    if (q.includes("霍尼韦尔") || q.includes("海尔") || q.includes("楼控") || ql.includes("honeywell") || ql.includes("haier")) {
      reply =
        "【千家垂类大模型子产品线配单推理】：在 12.8万㎡ 超高层综合体推荐档（报价单 Q-COM-STD）中，霍尼韦尔采用 WEBs-N4™ 管理平台 + WEB-8000 网络控制器 + Spyder® Model 7 全IP变风量控制器（遵循 ASHRAE Guideline 36-2024），海尔采用 MetaBuilding 磁悬浮冷站 AI 群控柜，关键冷量超声波换能器与动态压差阀芯采用欧美【进口】精密配件，标准层传感器与 DDC 箱采用国标【国产】配件。若预算受限可切换至经济档（Q-COM-ECO，改用 Spyder Model 5 MS/TP 系列），节省约 16.5% 投资！";
    } else if (q.includes("广州") || q.includes("佳都") || q.includes("高新兴") || q.includes("宏景") || q.includes("集成商") || ql.includes("integrator")) {
      reply =
        "【千家 532 集成商评估模型分析】：针对广州地区项目，系统优选三家 A 股上市龙头：\n1）佳都科技集团股份有限公司（492分，可在报价库查看其 ¥236.00万 RSP-103 详细响应清单，含热镀锌防火桥架、JDG管、B1级阻燃线缆等国产国标辅材与进口 Fluke DSX-8000 认证测试）；\n2）高新兴科技集团股份有限公司（486分，CMMI5，擅长智算科创园与立体安防）；\n3）广东宏景科技股份有限公司（483分，深耕三甲医院洁净院区与绿色建筑集成）。";
    } else if (q.includes("布线") || q.includes("康普") || q.includes("欢联") || ql.includes("commscope") || ql.includes("cabling")) {
      reply =
        "【千家品牌实验室子产品线对比】：依据 GB 50311-2016 规范，在三甲医院（Q-HOS-STD）与金融中心（Q-COM-STD）中，CT/MR 影像科及金融交易层采用康普旗舰子品牌 SYSTIMAX® GigaSPEED X10D® (Cat6A) 与 LazrSPEED® 550 (OM4) 享 25 年质保；智算机房采用欢联 ENJOYLink DataCenter 系列超低损 MPO 预端接光配箱，普通办公与病区采用欢联超六类/六类抗菌低烟无卤系列，若升至旗舰档（Q-COM-FLG/Q-HOS-FLG）则启用康普 SYSTIMAX 360™ imVision® AIM 电子配线架。";
    } else if (q.includes("ESG") || q.includes("节能") || q.includes("碳") || q.includes("施耐德") || q.includes("HDL") || ql.includes("carbon")) {
      reply =
        "【存量与新建 ESG 碳核算建议】：依据财政部财会〔2025〕34号气候准则，推荐档配置施耐德 EcoStruxure™ PME 碳资产平台 + PowerLogic™ PM5560（IEC 62053-22 0.2S级精度），旗舰档升级 PM8000 电能质量录波表 + Acti9 PowerTag® 无线微断传感器；照明联动河东科技 HDL KNX 系列 MDL64-KT.53（IEC 62386 DALI-2 数字调光与 DT8 节律色温），综合节电降碳达 24%–35%。";
    } else {
      reply =
        "【千家智建大模型深度解答】：已检索千家 12 份工程级详细报价清单库（220 项产品与配件细目）及 GB 55024-2022 强条库。针对您的咨询：“" +
        q +
        "”，您可以点击顶部导航栏【详细报价清单库 (12份)】，按子系统或按【指定品牌子产品线 / 国产配件 / 进口配件】筛选核对具体型号、单价与国标参数备注，或通过【智能体/MCP接口】直接进行结构化程序调用！";
    }

    state.chatHistory.push({
      sender: "ai",
      author: "千家智建 AI 空间智能体",
      text: reply
    });
    saveState();
    renderAgentView();
    applyI18n();
  };

  window.escalateToHumanExpert = function () {
    const expertPick = document.getElementById("expertSelect").value;
    const issueText = document.getElementById("expertIssueInput").value.trim() || "请求专家团队对当前项目的跨品牌协议联动界面与配件国产/进口选型定额进行人工把关复核。";
    const current = state.savedSchemes[0];

    const newTicket = {
      ticketId: "EXP-20261204-0" + (state.expertTickets.length + 1),
      project: current ? current.projectName : "新建智能建筑咨询项目",
      question: issueText,
      assignedExpert: expertPick,
      status: "专家已接单并出具初步指导意见（SLA < 4小时）",
      reply:
        "【" +
        expertPick +
        " 人工复核意见】：已审阅关联详细报价单（" +
        (current ? current.linkedQuoteId : "Q-COM-STD") +
        "）及智能化平面图点位。主设备子产品线与国产/进口关键配件比例合理，全部满足 GB 55024-2022 强条；建议在招标文件中锁死“进口微压差/超声波传感芯体精度指标”与“原厂配合广州本地集成商完成 Brick 点表联调后支付验收款”条款。"
    };

    state.expertTickets.unshift(newTicket);
    state.chatHistory.push({
      sender: "expert",
      author: "👨‍🏫 专家人工介入响应 · " + expertPick,
      text: "【HITL 专家工单 " + newTicket.ticketId + "】" + newTicket.reply
    });
    document.getElementById("expertIssueInput").value = "";
    saveState();
    renderAgentView();
    applyI18n();
    toast("已成功触发 HITL 专家在环支持！" + expertPick + " 复核意见已同步至对话流与工单列表。");
  };

  // ===================== MCP & AI Agent Dedicated Interface Actions =====================
  window.selectMcpTool = function (toolName) {
    if (!CONNECTOR) return;
    const def = CONNECTOR.toolDefs.find((d) => d.name === toolName) || CONNECTOR.toolDefs[0];
    state.mcpSelectedTool = def.name;
    const sample = Object.assign({}, def.sampleArgs, { lang: state.lang || "zh-CN" });
    state.mcpArgsText = JSON.stringify(sample, null, 2);
    const rpcResp = CONNECTOR.handleJsonRpc({
      jsonrpc: "2.0",
      id: 1,
      method: "tools/call",
      params: { name: def.name, arguments: sample }
    });
    state.mcpLastOutput = JSON.stringify(rpcResp, null, 2);
    saveState();
    renderConnectorView();
    applyI18n();
    const playEl = document.getElementById("mcpPlaygroundAnchor");
    if (playEl) playEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
  };

  window.runMcpPlayground = function () {
    if (!CONNECTOR) return;
    const toolEl = document.getElementById("mcpToolSelect");
    const argsEl = document.getElementById("mcpArgsTextarea");
    const toolName = toolEl ? toolEl.value : state.mcpSelectedTool;
    const rawText = argsEl ? argsEl.value : state.mcpArgsText;

    let parsedArgs = {};
    try {
      parsedArgs = JSON.parse(rawText || "{}");
    } catch (err) {
      toast("JSON 参数格式有误，请检查括号与引号！");
      return;
    }

    state.mcpSelectedTool = toolName;
    state.mcpArgsText = JSON.stringify(parsedArgs, null, 2);

    const rpcReq = {
      jsonrpc: "2.0",
      id: Math.floor(100 + Math.random() * 900),
      method: "tools/call",
      params: { name: toolName, arguments: parsedArgs }
    };
    const rpcResp = CONNECTOR.handleJsonRpc(rpcReq);
    state.mcpLastOutput = JSON.stringify(rpcResp, null, 2);
    saveState();
    renderConnectorView();
    renderMatchmakingView();
    renderHeaderAndNav();
    applyI18n();
    toast("MCP 实时工具调用成功（协议版本 MCP/" + CONNECTOR.protocolVersion + "）！");
  };

  window.copySnippetById = function (elId) {
    const el = document.getElementById(elId);
    if (!el) return;
    const txt = el.textContent || el.value || "";
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(() => toast("代码与配置已复制到剪贴板！"));
    } else {
      toast("已选中配置内容，请按 Cmd+C / Ctrl+C 复制");
    }
  };

  window.setUserDashTab = function (tab) {
    state.userDashTab = tab;
    saveState();
    renderUserDashboard();
    applyI18n();
  };

  window.setAdminDashTab = function (tab) {
    state.adminDashTab = tab;
    saveState();
    renderAdminDashboard();
    applyI18n();
  };

  // ===================== Master Renderers =====================
  function renderHeaderAndNav() {
    document.querySelectorAll(".role-pill").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.role === state.role);
    });
    document.querySelectorAll(".nav-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.view === state.activeView);
    });
    document.querySelectorAll(".view-section").forEach((sec) => {
      sec.classList.toggle("active", sec.id === "view-" + state.activeView);
    });

    const rfxCountEl = document.getElementById("navRfxBadge");
    if (rfxCountEl) {
      const totalResps = state.matchmakingList.reduce((acc, r) => acc + r.responses.length, 0);
      rfxCountEl.textContent = state.matchmakingList.length + "单/" + totalResps + "响应";
    }

    const authArea = document.getElementById("headerAuthArea");
    if (authArea) {
      if (state.user.loggedIn) {
        authArea.innerHTML = `
          <span class="tag ${state.user.isVip ? "tag-gold" : "tag-blue"}" style="padding:5px 10px;">
            ${state.user.isVip ? "💎 VIP会员" : "👤 已注册业主"} · ${escapeHtml(state.user.name)}
          </span>
          <button class="btn btn-outline btn-sm" onclick="appNav('user-admin')">用户后台</button>
        `;
      } else {
        authArea.innerHTML = `
          <button class="btn btn-outline btn-sm" onclick="openAuthModal()">登录 / 注册</button>
          <button class="btn btn-gold btn-sm" onclick="openPayModal('pro_usd')">开通会员 ($5,000/年)</button>
        `;
      }
    }
  }

  function renderHomeView() {
    bindPromoVideoEvents();

    const homeQuoteGrid = document.getElementById("homeQuotesQuickGrid");
    if (homeQuoteGrid && QUOTES) {
      const groups = [
        { title: "🏢 商业写字楼综合体 (3档)", ids: ["Q-COM-ECO", "Q-COM-STD", "Q-COM-FLG"], badgeCls: "tag-blue" },
        { title: "🏥 大型三甲智慧医院 (3档)", ids: ["Q-HOS-ECO", "Q-HOS-STD", "Q-HOS-FLG"], badgeCls: "tag-green" },
        { title: "🌱 近零碳AI科创园 (3档)", ids: ["Q-PRK-ECO", "Q-PRK-STD", "Q-PRK-FLG"], badgeCls: "tag-gold" },
        { title: "📨 供应商与集成商响应报价 (3份)", ids: ["Q-RSP-101", "Q-RSP-102", "Q-RSP-103"], badgeCls: "tag-purple" }
      ];
      homeQuoteGrid.innerHTML = `
        <div class="grid-4">
          ${groups
            .map(
              (g) => `
            <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;padding:12px;">
              <div style="font-weight:700;font-size:13px;color:#0a192f;margin-bottom:8px;">${g.title}</div>
              <div style="display:grid;gap:7px;">
                ${g.ids
                  .map((id) => {
                    const q = QUOTES.getById(id);
                    return `
                    <div class="quote-selector-card" onclick="openQuoteSheet('${q.quoteId}')">
                      <div style="display:flex;justify-content:space-between;align-items:center;">
                        <strong style="font-size:12px;color:#0f172a;">${escapeHtml(q.shortLabel)}</strong>
                        <span class="tag ${g.badgeCls}" style="font-size:10.5px;">${q.itemCount}项</span>
                      </div>
                      <div style="display:flex;justify-content:space-between;font-size:11.5px;color:#475569;">
                        <span>${q.quoteGroup === "scheme" ? "设备合价" : "响应总价"}</span>
                        <strong style="color:#1d4ed8;">${formatMoneyWan(q.equipSubtotal)} →</strong>
                      </div>
                    </div>
                  `;
                  })
                  .join("")}
              </div>
            </div>
          `
            )
            .join("")}
        </div>
      `;
    }

    const projBox = document.getElementById("homeProjectVisuals");
    if (projBox && BP) {
      const keys = ["commercial", "hospital", "park"];
      projBox.innerHTML = keys
        .map((k) => {
          const p = DATA.industryPresets[k];
          const stdQ = QUOTES ? QUOTES.getByPresetAndTier(k, "standard") : null;
          return `
          <div class="entity-card" style="padding:14px;">
            <div>
              <div style="margin-bottom:10px;">${BP.renderExteriorSVG(k)}</div>
              <span class="tag tag-blue" style="margin-bottom:6px;">${p.badge}</span>
              <h4 style="font-size:16px;color:#0a192f;margin-bottom:4px;">${p.projectName}</h4>
              <p style="font-size:12px;color:#64748b;margin-bottom:10px;">${p.floors} · ${p.certTarget}</p>
            </div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              <button class="btn btn-primary btn-sm" onclick="selectStudioPreset('${k}', true, 'blueprint')">🗺️ 外观与平面图</button>
              <button class="btn btn-gold btn-sm" onclick="openQuoteSheet('${stdQ ? stdQ.quoteId : "Q-COM-STD"}')">📋 3档详细产品清单</button>
            </div>
          </div>
        `;
        })
        .join("");
    }

    const container = document.getElementById("homeBrandShowcase");
    if (container) {
      container.innerHTML = DATA.brands
        .map(
          (b) => `
        <div class="entity-card">
          <div>
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
              <span class="tag tag-blue">${b.category}</span>
              <span class="tag tag-gold">品牌指数 ${b.brandIndex}</span>
            </div>
            <h4 style="font-size:15.5px;color:#0a192f;margin-bottom:6px;">${b.name}</h4>
            <p style="font-size:12.5px;color:#475569;margin-bottom:8px;"><strong>核心产品线：</strong>${b.repProducts}</p>
            <p style="font-size:12px;color:#047857;background:#ecfdf5;padding:6px 9px;border-radius:6px;">
              <strong>阳光估价基准：</strong>${b.unitBenchmark}
            </p>
          </div>
          <div style="margin-top:12px;padding-top:10px;border-top:1px solid #f1f5f9;display:flex;justify-content:space-between;align-items:center;font-size:12px;color:#64748b;">
            <span>货期：${b.leadTime}</span>
            <button class="btn btn-outline btn-sm" onclick="appNav('quotes')">查明细报价 →</button>
          </div>
        </div>
      `
        )
        .join("");
    }

    const gzIntBox = document.getElementById("homeGzIntegrators");
    if (gzIntBox) {
      gzIntBox.innerHTML = DATA.integratorsByCity["广州"]
        .map(
          (i, idx) => `
        <div class="entity-card" style="border-top:3px solid #1d4ed8;">
          <div>
            <div style="display:flex;justify-content:space-between;align-items:start;gap:8px;margin-bottom:10px;">
              <div>
                <span class="tag tag-purple">广州推荐 TOP ${idx + 1}</span>
                <h4 style="font-size:16px;margin-top:6px;color:#0a192f;">${i.name}</h4>
                <div style="font-size:12px;color:#64748b;">${i.stock} · ${i.city}</div>
              </div>
              <div class="score-ring">${i.score532}<div style="font-size:10px;font-weight:600;">532评分</div></div>
            </div>
            <p style="font-size:12.5px;color:#334155;margin-bottom:6px;"><strong>资质壁垒：</strong>${i.qualifications}</p>
            <p style="font-size:12.5px;color:#475569;margin-bottom:8px;"><strong>代表案例：</strong>${i.cases}</p>
          </div>
          <div style="background:#f8fafc;padding:8px 10px;border-radius:8px;font-size:12px;color:#1e40af;font-weight:600;display:flex;justify-content:space-between;align-items:center;gap:6px;">
            <span>集成服务参考：${i.serviceFeeRange.split("（")[0]}</span>
            ${idx === 0 ? `<button class="btn btn-emerald btn-sm" onclick="openQuoteSheet('Q-RSP-103')">看236万响应单</button>` : ""}
          </div>
        </div>
      `
        )
        .join("");
    }
  }

  function renderActiveQuoteTableBodyOnly() {
    const tbodyWrap = document.getElementById("quoteTableBodyWrap");
    if (!tbodyWrap || !QUOTES) return;
    const q = QUOTES.getById(state.activeQuoteId);
    const filtered = getFilteredQuoteItems(q);
    const filteredSum = filtered.reduce((acc, it) => acc + it.subtotal, 0);

    const countEl = document.getElementById("quoteFilterStatText");
    if (countEl) {
      countEl.innerHTML = `当前筛选命中 <strong>${filtered.length} / ${q.itemCount}</strong> 项工程细目，筛选小计：<strong style="color:#1d4ed8;">${formatMoneyWan(filteredSum)}（${formatYuan(filteredSum)}）</strong>`;
    }

    if (filtered.length === 0) {
      tbodyWrap.innerHTML = `<tr><td colspan="10" style="text-align:center;padding:32px;color:#64748b;">未找到符合当前筛选条件的条目，请点击右侧【重置筛选】查看全表。</td></tr>`;
      return;
    }

    tbodyWrap.innerHTML = filtered
      .map(
        (it) => `
        <tr>
          <td style="font-weight:700;color:#64748b;text-align:center;">${it.seq}</td>
          <td style="min-width:135px;">
            <span class="tag tag-blue no-i18n" style="margin-bottom:3px;">${escapeHtml(it.subsystemCode)}</span>
            <div style="font-size:12px;font-weight:600;color:#0f172a;">${escapeHtml(it.subsystemName)}</div>
          </td>
          <td style="min-width:175px;font-weight:700;color:#0a192f;">${escapeHtml(it.itemName)}</td>
          <td style="min-width:240px;">${renderOriginCell(it)}</td>
          <td style="min-width:210px;font-size:12px;color:#334155;">${escapeHtml(it.modelSpec)}</td>
          <td style="white-space:nowrap;text-align:center;">${escapeHtml(it.unit)}</td>
          <td style="white-space:nowrap;font-weight:700;text-align:right;">${it.qty.toLocaleString("zh-CN")}</td>
          <td style="white-space:nowrap;text-align:right;">${
            it.unitPrice === 0 ? `<span class="tag tag-green">¥0 免费开放承诺</span>` : formatYuan(it.unitPrice)
          }</td>
          <td style="white-space:nowrap;text-align:right;">
            <div style="font-weight:800;color:#1d4ed8;">${it.subtotal === 0 ? "¥0（赠送）" : formatYuan(it.subtotal)}</div>
            ${it.subtotal > 0 ? `<div style="font-size:11px;color:#64748b;">${formatMoneyWan(it.subtotal)}</div>` : ""}
          </td>
          <td style="min-width:290px;max-width:370px;font-size:12px;color:#334155;line-height:1.6;">
            ${formatRemarkWithStandards(it.remark)}
          </td>
        </tr>
      `
      )
      .join("");
  }

  function renderQuotesView() {
    if (!QUOTES) return;
    const matrixBox = document.getElementById("quotesMatrixContainer");
    const detailBox = document.getElementById("activeQuoteDetailContainer");
    if (!matrixBox || !detailBox) return;

    const q = QUOTES.getById(state.activeQuoteId);

    const industryCols = [
      {
        title: "🏢 场景一：超高层写字楼与商业综合体（12.8万㎡）",
        sub: "广州琶洲·粤港澳数智金融中心 | 3档产品线梯度比选",
        ids: ["Q-COM-ECO", "Q-COM-STD", "Q-COM-FLG"]
      },
      {
        title: "🏥 场景二：大型三甲综合智慧医院（9.6万㎡）",
        sub: "广州国际智慧医疗医学中心 | 24间洁净手术室+1200床病房",
        ids: ["Q-HOS-ECO", "Q-HOS-STD", "Q-HOS-FLG"]
      },
      {
        title: "🌱 场景三：近零碳AI智算与科创产业园（16.5万㎡）",
        sub: "大湾区/天府近零碳科创园 | 智算机房+8栋研发+400套公寓",
        ids: ["Q-PRK-ECO", "Q-PRK-STD", "Q-PRK-FLG"]
      }
    ];
    const respIds = ["Q-RSP-101", "Q-RSP-102", "Q-RSP-103"];

    matrixBox.innerHTML = `
      <div class="card" style="margin-bottom:16px;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;flex-wrap:wrap;gap:8px;">
          <h3 class="card-title" style="font-size:16px;">A区：三大行业典型需求模板 × 经济/推荐/旗舰三档详细报价清单（3×3 = 9 份）</h3>
          <span style="font-size:12px;color:#64748b;">点击任意档次卡片即刻在下方展开完整逐项产品清单</span>
        </div>
        <div class="grid-3">
          ${industryCols
            .map(
              (col) => `
            <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;padding:14px;">
              <div style="font-weight:800;color:#0a192f;font-size:13.5px;">${col.title}</div>
              <div style="font-size:11.5px;color:#64748b;margin-bottom:10px;">${col.sub}</div>
              <div style="display:grid;gap:8px;">
                ${col.ids
                  .map((id) => {
                    const item = QUOTES.getById(id);
                    const isAct = item.quoteId === q.quoteId;
                    const tierColor =
                      item.tier === "economic" ? "tag-green" : item.tier === "flagship" ? "tag-purple" : "tag-blue";
                    return `
                    <div class="quote-selector-card ${isAct ? "active" : ""}" onclick="openQuoteSheet('${item.quoteId}')">
                      <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
                        <strong style="font-size:13px;color:#0a192f;">[${String(item.orderIndex).padStart(2, "0")}] ${escapeHtml(item.tierBadge)}</strong>
                        <span class="tag ${tierColor}">${item.itemCount}项细目</span>
                      </div>
                      <div style="display:flex;justify-content:space-between;align-items:center;font-size:12px;margin-top:2px;">
                        <span style="color:#475569;">设备采购：<strong>${formatMoneyWan(item.equipSubtotal)}</strong></span>
                        <span style="color:#b45309;font-weight:700;">总估价 ${formatMoneyWan(item.grandTotal)}</span>
                      </div>
                    </div>
                  `;
                  })
                  .join("")}
              </div>
            </div>
          `
            )
            .join("")}
        </div>

        <div style="margin-top:18px;padding-top:16px;border-top:1px dashed #cbd5e1;">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;flex-wrap:wrap;gap:8px;">
            <h3 class="card-title" style="font-size:16px;">B区：【项目需求对接】供应厂商与本地总集成商正式《响应书》分项报价清单（3 份）</h3>
            <span class="tag tag-green">对应对接单号：RFX-20261204-GZ01（广州琶洲数智金融中心）</span>
          </div>
          <div class="grid-3">
            ${respIds
              .map((id) => {
                const item = QUOTES.getById(id);
                const isAct = item.quoteId === q.quoteId;
                return `
                <div class="quote-selector-card resp-card ${isAct ? "active" : ""}" onclick="openQuoteSheet('${item.quoteId}')">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
                    <span class="tag ${item.respId === "RSP-103" ? "tag-purple" : "tag-blue"}">${escapeHtml(item.responderType)} · ${item.respId}</span>
                    <span class="tag tag-gold">${item.itemCount}项明细</span>
                  </div>
                  <strong style="font-size:13.5px;color:#0a192f;margin-top:3px;">[${item.orderIndex}] ${escapeHtml(item.responderName)}</strong>
                  <div style="display:flex;justify-content:space-between;align-items:center;font-size:12.5px;margin-top:2px;">
                    <span style="color:#64748b;">含税正式响应总价：</span>
                    <strong style="color:#047857;font-size:14px;">${formatMoneyWan(item.equipSubtotal)}（${formatYuan(item.equipSubtotal)}）</strong>
                  </div>
                </div>
              `;
              })
              .join("")}
          </div>
        </div>
      </div>
    `;

    const subSummaryMap = new Map();
    q.items.forEach((it) => {
      if (!subSummaryMap.has(it.subsystemCode)) {
        subSummaryMap.set(it.subsystemCode, {
          code: it.subsystemCode,
          name: it.subsystemName,
          count: 0,
          brandSum: 0,
          accSum: 0,
          total: 0
        });
      }
      const s = subSummaryMap.get(it.subsystemCode);
      s.count += 1;
      s.total += it.subtotal;
      if (it.originTag === "brand") s.brandSum += it.subtotal;
      else s.accSum += it.subtotal;
    });
    const subRows = Array.from(subSummaryMap.values());

    const brandPct = q.equipSubtotal > 0 ? ((q.brandSubtotal / q.equipSubtotal) * 100).toFixed(1) : "0.0";
    const domPct = q.equipSubtotal > 0 ? ((q.domesticAccSubtotal / q.equipSubtotal) * 100).toFixed(1) : "0.0";
    const impPct = q.equipSubtotal > 0 ? ((q.importedAccSubtotal / q.equipSubtotal) * 100).toFixed(1) : "0.0";

    detailBox.innerHTML = `
      <div class="card">
        <div class="card-header" style="border-bottom:1px solid #e2e8f0;padding-bottom:16px;">
          <div>
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px;">
              <span class="tag tag-blue">单据编号：${q.quoteId}（第 ${q.orderIndex} / 12 份）</span>
              <span class="tag tag-gold">${escapeHtml(q.tierBadge)}</span>
              <span class="tag tag-green">${escapeHtml(q.city)} · ${q.areaSqm.toLocaleString()}㎡ · 共 ${q.itemCount} 项工程细目</span>
            </div>
            <h3 style="font-size:20px;color:#0a192f;">${escapeHtml(q.title)}</h3>
            <p style="font-size:12.5px;color:#475569;margin-top:6px;background:#f8fafc;padding:8px 12px;border-radius:8px;border-left:3px solid #1d4ed8;">
              <strong>编制基准与合理性说明：</strong>${escapeHtml(q.pricingBasis)}
            </p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button class="btn btn-outline btn-sm" onclick="previewActiveQuoteDoc()">🖨️ 签章报价单预览/下载</button>
            <button class="btn btn-primary btn-sm" onclick="exportActiveQuoteCsv()">⬇ 导出本单 CSV 附件</button>
            ${
              q.quoteGroup === "scheme"
                ? `<button class="btn btn-emerald btn-sm" onclick="selectStudioPreset('${q.presetKey}', true, 'blueprint', '${q.tier}')">🗺️ 联动查看本项目平面图</button>`
                : `<button class="btn btn-emerald btn-sm" onclick="appNav('matchmaking')">🤝 返回项目需求对接单</button>`
            }
          </div>
        </div>

        <div class="grid-4" style="margin-bottom:18px;">
          <div class="kpi-card" style="background:#eff6ff;border-color:#bfdbfe;padding:14px;">
            <div class="kpi-label">🏷️ 指定品牌及子产品线合价</div>
            <div class="kpi-val" style="color:#1d4ed8;font-size:21px;">${formatMoneyWan(q.brandSubtotal)}</div>
            <div class="kpi-sub" style="color:#1e40af;">占本单总额 ${brandPct}% · 明确子品牌系列</div>
          </div>
          <div class="kpi-card" style="background:#ecfdf5;border-color:#a7f3d0;padding:14px;">
            <div class="kpi-label">🇨🇳 【国产】配件及工程辅材合价</div>
            <div class="kpi-val" style="color:#047857;font-size:21px;">${formatMoneyWan(q.domesticAccSubtotal)}</div>
            <div class="kpi-sub">占本单总额 ${domPct}% · 国标CCC严选标签</div>
          </div>
          <div class="kpi-card" style="background:#f5f3ff;border-color:#ddd6fe;padding:14px;">
            <div class="kpi-label">🌍 【进口】精密配件及仪器合价</div>
            <div class="kpi-val" style="color:#6d28d9;font-size:21px;">${formatMoneyWan(q.importedAccSubtotal)}</div>
            <div class="kpi-sub" style="color:#5b21b6;">占本单总额 ${impPct}% · 精密传感/光模块/测试</div>
          </div>
          <div class="kpi-card" style="background:#fffbeb;border-color:#fde68a;padding:14px;">
            <div class="kpi-label">${q.quoteGroup === "scheme" ? "💰 设备采购合价 / 含集成总估价" : "💰 正式《响应书》含税总报价"}</div>
            <div class="kpi-val" style="color:#b45309;font-size:21px;">${formatMoneyWan(q.equipSubtotal)}</div>
            <div class="kpi-sub" style="color:#92400e;">
              ${
                q.quoteGroup === "scheme"
                  ? `另加集成费 ${formatMoneyWan(q.intMin)}~${(q.intMax / 10000).toFixed(0)}万 → 总估 ${formatMoneyWan(q.grandTotal)}`
                  : `精确人民币：${formatYuan(q.equipSubtotal)} 元`
              }
            </div>
          </div>
        </div>

        <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:12px 14px;margin-bottom:14px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
          <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center;">
            <select class="form-control" style="width:195px;padding:6px 10px;font-size:12.5px;" onchange="setQuoteFilter('sub', this.value)">
              <option value="ALL" ${state.quoteSubFilter === "ALL" ? "selected" : ""}>全部子系统 / 分部模块</option>
              ${subRows
                .map(
                  (s) =>
                    `<option value="${s.code}" ${state.quoteSubFilter === s.code ? "selected" : ""}>[${s.code}] ${escapeHtml(s.name)} (${s.count}项)</option>`
                )
                .join("")}
            </select>

            <select class="form-control" style="width:220px;padding:6px 10px;font-size:12.5px;" onchange="setQuoteFilter('origin', this.value)">
              <option value="ALL" ${state.quoteOriginFilter === "ALL" ? "selected" : ""}>全部品牌与国产/进口配件类</option>
              <option value="brand" ${state.quoteOriginFilter === "brand" ? "selected" : ""}>🏷️ 仅看：指定品牌及子品牌产品线</option>
              <option value="domestic" ${state.quoteOriginFilter === "domestic" ? "selected" : ""}>🇨🇳 仅看：国产（配件/未指明品牌类）</option>
              <option value="imported" ${state.quoteOriginFilter === "imported" ? "selected" : ""}>🌍 仅看：进口（配件/未指明品牌类）</option>
            </select>

            <input
              id="quoteSearchInput"
              class="form-control"
              style="width:260px;padding:6px 10px;font-size:12.5px;"
              placeholder="搜索子品牌(如SYSTIMAX/Spyder)或国标号..."
              value="${escapeHtml(state.quoteKeyword)}"
              oninput="onQuoteKeywordInput(this.value)"
            />
            <button class="btn btn-outline btn-sm" onclick="resetQuoteFilters()">重置筛选</button>
          </div>
          <div id="quoteFilterStatText" style="font-size:12.5px;color:#334155;"></div>
        </div>

        <div class="table-wrap" style="margin-bottom:20px;">
          <table class="data-table">
            <thead>
              <tr>
                <th style="text-align:center;">序号</th>
                <th>所属子系统 / 分部</th>
                <th>产品 / 设备 / 配件名称</th>
                <th>品牌及子品牌/产品线（配件标明国产/进口）</th>
                <th>参考规格型号与关键参数</th>
                <th style="text-align:center;">单位</th>
                <th style="text-align:right;">数量</th>
                <th style="text-align:right;">综合单价</th>
                <th style="text-align:right;">分项合价</th>
                <th>备注（重点技术指标与特定国际/国家标准说明）</th>
              </tr>
            </thead>
            <tbody id="quoteTableBodyWrap"></tbody>
          </table>
        </div>

        <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;padding:16px;">
          <h4 style="font-size:14.5px;color:#0a192f;margin-bottom:10px;">📐 本报价单分部工程算术闭合复核表（${q.quoteId}）</h4>
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>分部代码</th>
                  <th>子系统 / 分部工程名称</th>
                  <th>包含细目条数</th>
                  <th style="text-align:right;">知名品牌产品线合价</th>
                  <th style="text-align:right;">国产/进口配件辅材合价</th>
                  <th style="text-align:right;">分部小计金额</th>
                </tr>
              </thead>
              <tbody>
                ${subRows
                  .map(
                    (s) => `
                  <tr>
                    <td><span class="tag tag-blue no-i18n">${s.code}</span></td>
                    <td style="font-weight:700;">${escapeHtml(s.name)}</td>
                    <td>${s.count} 项</td>
                    <td style="text-align:right;">${formatYuan(s.brandSum)}</td>
                    <td style="text-align:right;">${formatYuan(s.accSum)}</td>
                    <td style="text-align:right;font-weight:800;color:#1d4ed8;">${formatYuan(s.total)}（${formatMoneyWan(s.total)}）</td>
                  </tr>
                `
                  )
                  .join("")}
                <tr style="background:#eff6ff;font-weight:800;">
                  <td colspan="5" style="text-align:right;color:#0a192f;">本单全部 ${q.itemCount} 项产品及配件报价总计：</td>
                  <td style="text-align:right;color:#1d4ed8;font-size:15px;">${formatYuan(q.equipSubtotal)}（${formatMoneyWan(q.equipSubtotal)}）</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;

    renderActiveQuoteTableBodyOnly();
  }

  function renderStudioView() {
    const f = state.studioForm;
    document.querySelectorAll(".scenario-tab").forEach((el) => {
      el.classList.toggle("active", el.dataset.preset === f.presetKey);
    });

    const setVal = (id, v, translateVal) => {
      const el = document.getElementById(id);
      if (el && document.activeElement !== el) {
        el.value = translateVal ? t(v) : v;
      }
    };
    setVal("inpProjectName", f.projectName, true);
    setVal("inpOwnerOrg", f.ownerOrg, true);
    setVal("inpCity", f.city, false);
    setVal("inpArea", f.areaSqm, false);
    setVal("inpTier", f.tier, false);
    setVal("inpDesc", f.requirementDesc, true);

    const current = state.savedSchemes[0];
    const canvasEl = document.getElementById("studioArtifactsCanvas");
    if (!canvasEl || !current) return;

    if (state.isGenerating) {
      canvasEl.innerHTML = `
        <div class="card" style="padding:48px;text-align:center;">
          <div style="font-size:20px;font-weight:800;color:#1d4ed8;margin-bottom:12px;">⚡ 千家智建垂直大模型正在生成智能化平面图与细化产品清单...</div>
          <p style="color:#475569;margin-bottom:18px;">正在调用 Gemini 多模态空间引擎 + Grok 实时品牌动态库 + 方快3/报价优选 38.6 万套工程真值库校验 GB 55024-2022 强条...</p>
          <div class="ai-trace-box" style="text-align:left;max-width:620px;margin:0 auto;">
            <div class="trace-step"><span class="ok">[✓]</span> 建筑空间面积 (${f.areaSqm.toLocaleString()}㎡) 与标准层智能化 CAD 点位排布完成</div>
            <div class="trace-step"><span class="ok">[✓]</span> 国标强条 GB 55024-2022 及 GB 50314-2015 六大子系统必配项核验通过</div>
            <div class="trace-step"><span class="ok">[…]</span> 正在匹配知名品牌子产品线、国产/进口配件清单及 ${f.city} 本地TOP3集成商...</div>
          </div>
        </div>
      `;
      return;
    }

    let tabBodyHtml = "";
    if (state.canvasTab === "overview") {
      tabBodyHtml = `
        <div class="ai-trace-box">
          <div class="trace-step"><span class="ok">[✓ Gemini 架构推理]</span> 已完成 <strong>${escapeHtml(current.projectName)}</strong>（${current.areaSqm.toLocaleString()}㎡ · ${escapeHtml(current.tierLabel)}）子产品线选型与平面布点</div>
          <div class="trace-step"><span class="ok">[✓ 国标泰斗规则库]</span> 程大章/张文才/张宜/赵哲身国标审查知识图谱校验通过，零强条违规</div>
          <div class="trace-step"><span class="ok">[✓ 关联详细报价单]</span> 已绑定工程级细化产品清单 <strong>${current.linkedQuoteId}</strong>（含 ${(current.detailedItems || []).length} 项品牌产品线与国产/进口配件明细）</div>
        </div>

        <div class="grid-2" style="margin-bottom:18px;">
          <div>
            <div style="font-weight:700;color:#0a192f;margin-bottom:6px;display:flex;justify-content:space-between;">
              <span>🏢 项目建筑外观效果图</span>
              <span class="tag tag-blue">${current.industryName}</span>
            </div>
            ${BP ? BP.renderExteriorSVG(current.presetKey) : ""}
          </div>
          <div>
            <div style="font-weight:700;color:#0a192f;margin-bottom:6px;display:flex;justify-content:space-between;align-items:center;">
              <span>🗺️ 带智能化设计内容的工程平面图</span>
              <button class="btn btn-primary btn-sm" onclick="setCanvasTab('blueprint')">🔍 进入分层交互审图 →</button>
            </div>
            ${BP ? BP.renderSmartFloorPlanSVG(current.presetKey, "ALL") : ""}
          </div>
        </div>

        <div class="grid-3" style="margin-bottom:18px;">
          <div class="kpi-card" style="background:#eff6ff;border-color:#bfdbfe;">
            <div class="kpi-label">系统设备及配件采购估价 (${current.linkedQuoteId})</div>
            <div class="kpi-val" style="color:#1d4ed8;">${formatMoneyWan(current.equipTotal)}</div>
            <div class="kpi-sub" style="color:#1e40af;">含 ${(current.detailedItems || []).length} 项品牌子产品线与国产/进口配件</div>
          </div>
          <div class="kpi-card" style="background:#ecfdf5;border-color:#a7f3d0;">
            <div class="kpi-label">${current.city}本地集成安装服务参考区间</div>
            <div class="kpi-val" style="color:#047857;">${formatMoneyWan(current.intMin)}~${(current.intMax / 10000).toFixed(0)}万</div>
            <div class="kpi-sub">由集成商、品牌商与业主阳光商定</div>
          </div>
          <div class="kpi-card" style="background:#fffbeb;border-color:#fde68a;">
            <div class="kpi-label">项目智能化一体化交付总估价</div>
            <div class="kpi-val" style="color:#b45309;">${formatMoneyWan(current.grandEstimate)}</div>
            <div class="kpi-sub" style="color:#92400e;">单方造价约 ¥${Math.round(current.grandEstimate / current.areaSqm)} / ㎡</div>
          </div>
        </div>

        <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;padding:16px;margin-bottom:16px;">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;flex-wrap:wrap;gap:8px;">
            <h4 style="color:#0a192f;">🧠 千家智建垂类大模型总体方案设计综述</h4>
            <button class="btn btn-gold btn-sm" onclick="openQuoteSheet('${current.linkedQuoteId}')">📋 全屏打开 ${current.linkedQuoteId} 详细产品清单页 →</button>
          </div>
          <p style="color:#334155;font-size:13.5px;line-height:1.7;">${current.aiSummary}</p>
        </div>

        <div style="background:#fff;border:1px solid #e2e8f0;border-radius:12px;padding:16px;">
          <h4 style="color:#0a192f;margin-bottom:10px;">📐 本方案严格遵循的国家与国际规范标准链</h4>
          ${current.standardsApplied
            .map((s) => `<div style="font-size:13px;color:#475569;margin-bottom:6px;">• ${s}</div>`)
            .join("")}
        </div>
      `;
    } else if (state.canvasTab === "blueprint") {
      const layers = [
        { code: "ALL", label: "全部智能化图层" },
        { code: "BA", label: "BA楼宇自控 (霍尼韦尔/海尔)" },
        { code: "PDS", label: "综合布线 (康普/欢联)" },
        { code: "SEC", label: "AI安防 (海康威视)" },
        { code: "ACS", label: "门禁通行 (深圳达实)" },
        { code: "EMS", label: "能源碳管理 (施耐德)" },
        { code: "LGT", label: "智能照明 (HDL)" },
        { code: "SPC", label: "智慧空间交互 (视声GVS)" }
      ];
      tabBodyHtml = `
        <div style="margin-bottom:20px;">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;flex-wrap:wrap;gap:8px;">
            <h4 style="font-size:15.5px;color:#0a192f;">一、 项目建筑整体外观效果图（${escapeHtml(current.projectName)}）</h4>
            <span class="tag tag-gold">${current.floors} · ${current.certTarget}</span>
          </div>
          ${BP ? BP.renderExteriorSVG(current.presetKey) : ""}
        </div>

        <div>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;flex-wrap:wrap;gap:8px;">
            <h4 style="font-size:15.5px;color:#0a192f;">二、 带智能化设计内容的交互式 CAD/BIM 工程平面图（点击下方按钮可单独高亮各子系统点位与路由）</h4>
            <span class="tag tag-green">已自动生成 Brick Schema v1.5 数字孪生点表</span>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px;">
            ${layers
              .map(
                (l) => `
              <button class="btn ${state.blueprintLayer === l.code ? "btn-primary" : "btn-outline"} btn-sm" onclick="setBlueprintLayer('${l.code}')">
                ${l.label}
              </button>
            `
              )
              .join("")}
          </div>
          ${BP ? BP.renderSmartFloorPlanSVG(current.presetKey, state.blueprintLayer) : ""}
        </div>
      `;
    } else if (state.canvasTab === "bom") {
      const tiersBar = [
        { k: "economic", name: "① 经济实用优选档" },
        { k: "standard", name: "② 绿色高效推荐档" },
        { k: "flagship", name: "③ 国际旗舰标杆档" }
      ];
      tabBodyHtml = `
        <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:12px 14px;margin-bottom:14px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
            <span style="font-size:12.5px;font-weight:700;color:#0a192f;">本行业 3 档报价快速比选：</span>
            ${tiersBar
              .map(
                (tItem) => `
              <button class="btn ${current.tier === tItem.k ? "btn-primary" : "btn-outline"} btn-sm" onclick="quickSwitchStudioTier('${tItem.k}')">
                ${tItem.name}
              </button>
            `
              )
              .join("")}
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button class="btn ${state.studioBomMode === "detailed" ? "btn-emerald" : "btn-outline"} btn-sm" onclick="setStudioBomMode('detailed')">
              逐项产品+配件明细视图 (${(current.detailedItems || []).length}项)
            </button>
            <button class="btn ${state.studioBomMode === "summary" ? "btn-emerald" : "btn-outline"} btn-sm" onclick="setStudioBomMode('summary')">
              子系统汇总视图
            </button>
            <button class="btn btn-gold btn-sm" onclick="openQuoteSheet('${current.linkedQuoteId}')">
              📊 在【12份报价清单库】全屏筛选/导出 →
            </button>
          </div>
        </div>

        ${
          state.studioBomMode === "detailed" && current.detailedItems && current.detailedItems.length > 0
            ? `
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>序号</th>
                  <th>子系统</th>
                  <th>产品 / 配件名称</th>
                  <th>品牌及子品牌/产品线（配件标明国产/进口）</th>
                  <th>规格型号</th>
                  <th>数量</th>
                  <th style="text-align:right;">单价</th>
                  <th style="text-align:right;">分项合价</th>
                  <th>备注（技术指标与国际/国家标准）</th>
                </tr>
              </thead>
              <tbody>
                ${current.detailedItems
                  .map(
                    (it) => `
                  <tr>
                    <td style="font-weight:700;color:#64748b;">${it.seq}</td>
                    <td><span class="tag tag-blue no-i18n">${escapeHtml(it.subsystemCode)}</span></td>
                    <td style="font-weight:700;color:#0a192f;min-width:155px;">${escapeHtml(it.itemName)}</td>
                    <td style="min-width:225px;">${renderOriginCell(it)}</td>
                    <td style="font-size:12px;color:#334155;min-width:180px;">${escapeHtml(it.modelSpec)}</td>
                    <td style="white-space:nowrap;font-weight:600;">${it.qty.toLocaleString()} ${escapeHtml(it.unit)}</td>
                    <td style="white-space:nowrap;text-align:right;">${formatYuan(it.unitPrice)}</td>
                    <td style="white-space:nowrap;text-align:right;font-weight:800;color:#1d4ed8;">${formatMoneyWan(it.subtotal)}</td>
                    <td style="min-width:250px;font-size:11.8px;color:#334155;">${formatRemarkWithStandards(it.remark)}</td>
                  </tr>
                `
                  )
                  .join("")}
                <tr style="background:#eff6ff;font-weight:800;">
                  <td colspan="7" style="text-align:right;color:#0a192f;">智能建筑产品、子产品线及国产/进口配件采购小计：</td>
                  <td colspan="2" style="color:#1d4ed8;font-size:15px;">${formatMoneyWan(current.equipTotal)}（${formatYuan(current.equipTotal)}）</td>
                </tr>
                <tr style="background:#ecfdf5;font-weight:700;">
                  <td colspan="7" style="text-align:right;color:#065f46;">${current.city}本地集成安装、深化施工与联调服务参考区间：</td>
                  <td colspan="2" style="color:#047857;">${formatMoneyWan(current.intMin)} ～ ${formatMoneyWan(current.intMax)}</td>
                </tr>
              </tbody>
            </table>
          </div>
        `
            : `
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>智能化子系统模块</th>
                  <th>包含品牌与国产/进口配件构成</th>
                  <th>核心子产品线配置摘要</th>
                  <th>细目规模</th>
                  <th>分项市场合价</th>
                </tr>
              </thead>
              <tbody>
                ${current.bomItems
                  .map(
                    (item) => `
                  <tr>
                    <td style="font-weight:700;color:#0a192f;min-width:170px;">${item.subsystem}</td>
                    <td style="min-width:185px;">
                      ${item.brands
                        .map((b) => {
                          const cls = b.startsWith("进口") ? "tag-purple" : b.startsWith("国产") ? "tag-green" : "tag-blue";
                          return `<span class="tag ${cls}" style="margin:2px;">${escapeHtml(b)}</span>`;
                        })
                        .join("")}
                    </td>
                    <td style="max-width:340px;font-size:12.5px;color:#334155;">${escapeHtml(item.specModel)}</td>
                    <td style="white-space:nowrap;font-weight:600;">${item.qtyText}</td>
                    <td style="white-space:nowrap;font-weight:800;color:#1d4ed8;">${formatMoneyWan(item.subtotal)}</td>
                  </tr>
                `
                  )
                  .join("")}
                <tr style="background:#eff6ff;font-weight:800;">
                  <td colspan="4" style="text-align:right;color:#0a192f;">设备与系统采购估价小计：</td>
                  <td style="color:#1d4ed8;font-size:15px;">${formatMoneyWan(current.equipTotal)}</td>
                </tr>
              </tbody>
            </table>
          </div>
        `
        }
      `;
    } else if (state.canvasTab === "partners") {
      tabBodyHtml = `
        <h4 style="font-size:15.5px;color:#0a192f;margin-bottom:12px;">🏆 推荐本地系统集成服务商名单（${current.city} TOP 3 一体化交付优选）</h4>
        <div class="grid-3" style="margin-bottom:22px;">
          ${current.recommendedIntegrators
            .map(
              (intg, idx) => `
            <div class="entity-card" style="border-top:3px solid #059669;">
              <div>
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
                  <span class="tag tag-green">${current.city}优选第 ${idx + 1} 名</span>
                  <span style="font-weight:800;color:#1d4ed8;">532评分：${intg.score532}/500</span>
                </div>
                <h4 style="font-size:15.5px;color:#0a192f;margin-bottom:4px;">${intg.name}</h4>
                <div style="font-size:12px;color:#64748b;margin-bottom:8px;">${intg.stock}</div>
                <p style="font-size:12px;color:#334155;margin-bottom:6px;"><strong>核心资质：</strong>${intg.qualifications}</p>
                <p style="font-size:12px;color:#475569;margin-bottom:8px;"><strong>同类案例：</strong>${intg.cases}</p>
              </div>
              <div style="background:#ecfdf5;padding:8px 10px;border-radius:8px;font-size:12px;color:#065f46;font-weight:600;">
                参考服务报价：${intg.serviceFeeRange}
              </div>
            </div>
          `
            )
            .join("")}
        </div>

        <div style="display:flex;justify-content:space-between;align-items:center;background:linear-gradient(90deg,#eff6ff,#ecfdf5);padding:16px 20px;border-radius:12px;border:1px solid #bfdbfe;">
          <div>
            <h4 style="color:#0a192f;font-size:15px;">🤝 对当前方案与估价满意？立即在线发起【项目需求对接】</h4>
            <p style="font-size:12.5px;color:#475569;">一键向关联品牌厂商及 ${current.city} 三家推荐集成商发送需求，在线收取正式《响应书》与分项响应清单！</p>
          </div>
          <button class="btn btn-primary" onclick="openLaunchRfxModal()">🚀 发起项目需求对接</button>
        </div>
      `;
    } else if (state.canvasTab === "docs") {
      const docCards = [
        { key: "bidding", icon: "📘", name: "项目智能化工程招标书", desc: "融合张宜主编《建筑智能化技术招标书范本》与GB 55024强条评分标准" },
        { key: "bom", icon: "📊", name: "详细产品与配件采购清单 (BOM)", desc: "含子品牌产品线、国产/进口配件标签、估算工程量与国际/国标参数备注" },
        { key: "rfq", icon: "📋", name: "标准采购询价表 (RFx)", desc: "强制统一成本拆解结构（主材/配件/软件/毛利/维保），杜绝漏项倾销" },
        { key: "supply_contract", icon: "📑", name: "智能建筑产品采购合同", desc: "锁定原厂质保年限、供货周期、正版软件与标准协议开放责任条款" },
        { key: "integrator_contract", icon: "🛠️", name: "本地集成服务购买合同", desc: "明确深化设计、管槽辅材国标要求、Brick语义台账交付与验收付款节点" }
      ];
      tabBodyHtml = `
        <div style="background:#fffbeb;border:1px solid #fde68a;padding:12px 16px;border-radius:10px;margin-bottom:16px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
          <div style="font-size:13px;color:#92400e;">
            <strong>💡 十语种会员附件交付特权：</strong>所有注册用户均可按当前所选语言在线预览全文；开通 <strong>$5,000/年顾问会员</strong> 即可无限次一键下载 10 国语言专属招采法务文档附件。
          </div>
          ${
            state.user.isVip
              ? `<span class="tag tag-green">✓ 您已是 VIP 年费会员，全部附件下载已解锁</span>`
              : `<button class="btn btn-gold btn-sm" onclick="openPayModal('pro_usd')">立即开通会员解锁下载</button>`
          }
        </div>
        <div class="grid-2">
          ${docCards
            .map(
              (d) => `
            <div class="entity-card">
              <div>
                <h4 style="font-size:15px;color:#0a192f;margin-bottom:6px;">${d.icon} ${d.name}</h4>
                <p style="font-size:12.5px;color:#475569;margin-bottom:14px;">${d.desc}</p>
              </div>
              <div style="display:flex;gap:8px;">
                <button class="btn btn-outline btn-sm" onclick="previewOrDownloadDoc('${d.key}', false)">在线预览当前语言全文</button>
                <button class="btn btn-primary btn-sm" onclick="previewOrDownloadDoc('${d.key}', true)">⬇ 导出下载附件</button>
              </div>
            </div>
          `
            )
            .join("")}
        </div>
      `;
    }

    canvasEl.innerHTML = `
      <div class="card">
        <div class="card-header" style="border-bottom:1px solid #e2e8f0;padding-bottom:14px;">
          <div>
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <span class="tag tag-blue">${current.industryName}</span>
              <span class="tag tag-gold">${current.city} · ${current.areaSqm.toLocaleString()}㎡ · ${escapeHtml(current.tierLabel)}</span>
              <span style="font-size:12px;color:#64748b;">关联报价单：<strong>${current.linkedQuoteId}</strong></span>
            </div>
            <h3 style="font-size:20px;color:#0a192f;margin-top:6px;">${escapeHtml(current.projectName)} — 智慧建筑免费设计方案与细化估价</h3>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button class="btn btn-gold btn-sm" onclick="openQuoteSheet('${current.linkedQuoteId}')">📋 打开本单全屏详细报价表</button>
            <button class="btn btn-emerald btn-sm" onclick="openLaunchRfxModal()">🤝 发起【项目需求对接】</button>
          </div>
        </div>

        <div class="canvas-tabs">
          <button class="canvas-tab ${state.canvasTab === "overview" ? "active" : ""}" onclick="setCanvasTab('overview')">① 方案总览与双图预览</button>
          <button class="canvas-tab ${state.canvasTab === "blueprint" ? "active" : ""}" onclick="setCanvasTab('blueprint')">② 建筑外观与智能化平面图</button>
          <button class="canvas-tab ${state.canvasTab === "bom" ? "active" : ""}" onclick="setCanvasTab('bom')">③ 详细产品与配件清单 (${(current.detailedItems || []).length}项)</button>
          <button class="canvas-tab ${state.canvasTab === "partners" ? "active" : ""}" onclick="setCanvasTab('partners')">④ 推荐集成商 (${current.city}3强)</button>
          <button class="canvas-tab ${state.canvasTab === "docs" ? "active" : ""}" onclick="setCanvasTab('docs')">⑤ 招标书与合同导出 (5类)</button>
        </div>

        ${tabBodyHtml}
      </div>
    `;
  }

  function renderEcosystemView() {
    const filterEl = document.getElementById("ecoSubsystemFilter");
    const subVal = filterEl ? filterEl.value : "ALL";
    const filteredBrands = subVal === "ALL" ? DATA.brands : DATA.brands.filter((b) => b.subsystemCode === subVal);

    const brandGrid = document.getElementById("ecoBrandGrid");
    if (brandGrid) {
      brandGrid.innerHTML = filteredBrands
        .map(
          (b) => `
        <div class="entity-card">
          <div>
            <div style="display:flex;justify-content:space-between;margin-bottom:8px;">
              <span class="tag tag-blue">${b.category}</span>
              <span class="tag tag-gold">千家品牌指数 ${b.brandIndex}</span>
            </div>
            <h4 style="font-size:16px;color:#0a192f;margin-bottom:4px;">${b.name}</h4>
            <div style="font-size:12px;color:#64748b;margin-bottom:10px;">${b.origin}</div>
            <p style="font-size:12.5px;color:#334155;margin-bottom:8px;"><strong>入库主力产品线：</strong>${b.repProducts}</p>
            <p style="font-size:12px;color:#475569;margin-bottom:8px;"><strong>支持开放协议：</strong>${b.protocols.join(" · ")}</p>
            <div style="background:#fffbeb;border:1px solid #fde68a;padding:8px 10px;border-radius:8px;font-size:12px;color:#92400e;margin-bottom:8px;">
              <strong>防恶竞定价策略：</strong>${b.pricePolicy}
            </div>
          </div>
          <div style="font-size:12.5px;font-weight:700;color:#047857;padding-top:8px;border-top:1px solid #f1f5f9;display:flex;justify-content:space-between;align-items:center;">
            <span>${b.unitBenchmark}</span>
            <button class="btn btn-outline btn-sm" onclick="appNav('quotes')">看报价明细</button>
          </div>
        </div>
      `
        )
        .join("");
    }

    const cityEl = document.getElementById("ecoCityFilter");
    const cityVal = cityEl ? cityEl.value : "广州";
    const intGrid = document.getElementById("ecoIntegratorGrid");
    if (intGrid) {
      const list = DATA.integratorsByCity[cityVal] || DATA.integratorsByCity["广州"];
      intGrid.innerHTML = list
        .map(
          (i, idx) => `
        <div class="entity-card" style="border-left:4px solid #1d4ed8;">
          <div>
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
              <span class="tag tag-purple">${cityVal}严选推荐 NO.${idx + 1}</span>
              <span class="tag tag-green">${i.level}</span>
            </div>
            <h4 style="font-size:16px;color:#0a192f;margin-bottom:4px;">${i.name}</h4>
            <div style="font-size:12px;color:#64748b;margin-bottom:8px;">${i.stock} | 所在地：${i.city}</div>
            <p style="font-size:12.5px;color:#334155;margin-bottom:6px;"><strong>资质等级：</strong>${i.qualifications}</p>
            <p style="font-size:12.5px;color:#334155;margin-bottom:6px;"><strong>专业专长：</strong>${i.strengths}</p>
            <p style="font-size:12.5px;color:#475569;margin-bottom:10px;"><strong>标杆业绩：</strong>${i.cases}</p>
          </div>
          <div style="background:#eff6ff;padding:9px 12px;border-radius:8px;font-size:12px;color:#1e40af;font-weight:600;">
            平台核定集成服务价范围：${i.serviceFeeRange}
          </div>
        </div>
      `
        )
        .join("");
    }
  }

  window.filterEcoView = function () {
    renderEcosystemView();
    applyI18n();
  };

  function resolveRespQuoteId(rsp) {
    if (rsp.linkedQuoteId) return rsp.linkedQuoteId;
    if (QUOTES) {
      const matched = QUOTES.getByRespId(rsp.respId);
      if (matched) return matched.quoteId;
    }
    return resolveQuoteIdForResponder(rsp.responderType || "", rsp.companyName || "");
  }

  function renderMatchmakingView() {
    const box = document.getElementById("matchmakingListContainer");
    if (!box) return;

    box.innerHTML = state.matchmakingList
      .map(
        (rfx) => `
      <div class="card" style="margin-bottom:20px;border-left:5px solid #1d4ed8;">
        <div class="card-header" style="border-bottom:1px solid #f1f5f9;padding-bottom:14px;">
          <div>
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px;">
              <span class="tag tag-blue no-i18n">${rfx.rfxId}</span>
              <span class="tag tag-gold">${rfx.city}</span>
              <span class="tag tag-green">${rfx.status}</span>
            </div>
            <h3 style="font-size:18px;color:#0a192f;">${escapeHtml(rfx.projectName)}</h3>
            <div style="font-size:12.5px;color:#64748b;margin-top:4px;">
              需求业主：<strong>${escapeHtml(rfx.ownerOrg)}</strong> · 业态规模：${escapeHtml(rfx.industry)} · 估价基准：<strong>${escapeHtml(rfx.budgetEstimate)}</strong> · 截止：${rfx.deadline}
            </div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button class="btn btn-outline btn-sm" onclick="openQuoteSheet('${rfx.linkedQuoteId || "Q-COM-STD"}')">📋 查看业主基准清单</button>
            <button class="btn btn-primary" onclick="openVendorResponseModal('${rfx.rfxId}')">
              ✍️ 厂商 / 集成商在线提交《响应书》
            </button>
          </div>
        </div>

        <div style="font-size:13px;color:#334155;margin-bottom:12px;">
          <div style="margin-bottom:6px;"><strong>定向邀约供应商品牌：</strong>${rfx.invitedBrands.map((b) => `<span class="tag" style="margin:2px;">${escapeHtml(b)}</span>`).join("")}</div>
          <div style="margin-bottom:6px;"><strong>定向邀约本地集成商：</strong>${rfx.invitedIntegrators.map((i) => `<span class="tag tag-purple" style="margin:2px;">${escapeHtml(i)}</span>`).join("")}</div>
          <div style="background:#f8fafc;padding:8px 12px;border-radius:8px;color:#475569;margin-top:6px;"><strong>商务与技术特别要求：</strong>${escapeHtml(rfx.specialNote)}</div>
        </div>

        <div style="margin-top:14px;">
          <h4 style="font-size:14px;color:#0a192f;margin-bottom:10px;">📥 已在线收到的厂商及集成服务商《项目响应书》（${rfx.responses.length} 份 · 点击下方按钮可逐项审阅分项产品/辅材报价表）</h4>
          ${
            rfx.responses.length === 0
              ? `<div style="padding:18px;background:#f8fafc;border-radius:8px;color:#64748b;text-align:center;">暂未收到响应书，请点击右上角【厂商/集成商在线提交《响应书》】体验供应商端实时投递闭环！</div>`
              : `<div class="grid-3">
                  ${rfx.responses
                    .map((rsp) => {
                      const qid = resolveRespQuoteId(rsp);
                      const qObj = QUOTES ? QUOTES.getById(qid) : null;
                      return `
                    <div class="entity-card" style="background:#f8fafc;">
                      <div>
                        <div style="display:flex;justify-content:space-between;margin-bottom:6px;">
                          <span class="tag ${rsp.responderType === "本地集成服务商" ? "tag-purple" : "tag-blue"}">${escapeHtml(rsp.responderType)} · ${rsp.respId}</span>
                          <span style="font-size:11px;color:#64748b;">${rsp.submittedAt}</span>
                        </div>
                        <h5 style="font-size:14.5px;color:#0a192f;margin-bottom:6px;">${escapeHtml(rsp.companyName)}</h5>
                        <div style="font-size:12.5px;color:#1d4ed8;font-weight:700;margin-bottom:6px;">响应报价：${escapeHtml(rsp.quotedAmount)}</div>
                        <p style="font-size:12px;color:#334155;margin-bottom:5px;"><strong>交付周期：</strong>${escapeHtml(rsp.deliveryCycle)}</p>
                        <p style="font-size:12px;color:#334155;margin-bottom:5px;"><strong>质保承诺：</strong>${escapeHtml(rsp.warrantyTerms)}</p>
                        <p style="font-size:12px;color:#475569;margin-bottom:10px;"><strong>方案亮点：</strong>${escapeHtml(rsp.techHighlight)}</p>
                      </div>
                      <div>
                        <button class="btn btn-gold btn-sm" style="width:100%;margin-bottom:8px;" onclick="openQuoteSheet('${qid}')">
                          📊 查看《响应书》详细产品与工程量清单 (${qObj ? qObj.itemCount + "项明细" : "明细表"}) →
                        </button>
                        <div style="padding-top:8px;border-top:1px solid #e2e8f0;display:flex;justify-content:space-between;align-items:center;font-size:11.5px;">
                          <span style="color:#047857;font-weight:600;">✓ ${escapeHtml(rsp.verifiedBadge)}</span>
                          <span style="color:#475569;">${escapeHtml(rsp.contactPerson)}</span>
                        </div>
                      </div>
                    </div>
                  `;
                    })
                    .join("")}
                </div>`
          }
        </div>
      </div>
    `
      )
      .join("");
  }

  function renderAgentView() {
    const msgBox = document.getElementById("agentMessagesBox");
    if (msgBox) {
      msgBox.innerHTML = state.chatHistory
        .map(
          (m) => `
        <div class="msg ${m.sender === "user" ? "msg-user" : m.sender === "expert" ? "msg-expert" : "msg-ai"}">
          <div style="font-size:11.5px;font-weight:700;opacity:0.82;margin-bottom:4px;">${escapeHtml(m.author)}</div>
          <div style="white-space:pre-line;">${escapeHtml(m.text)}</div>
        </div>
      `
        )
        .join("");
      msgBox.scrollTop = msgBox.scrollHeight;
    }

    const ticketBox = document.getElementById("expertTicketList");
    if (ticketBox) {
      ticketBox.innerHTML = state.expertTickets
        .map(
          (tItem) => `
        <div style="border:1px solid #fde68a;background:#fffbeb;border-radius:10px;padding:12px;margin-bottom:10px;font-size:12px;">
          <div style="display:flex;justify-content:space-between;font-weight:700;color:#92400e;margin-bottom:4px;">
            <span class="no-i18n">${tItem.ticketId}</span>
            <span>${tItem.status}</span>
          </div>
          <div style="color:#0f172a;font-weight:600;margin-bottom:4px;">指派专家：${escapeHtml(tItem.assignedExpert)}</div>
          <div style="color:#475569;margin-bottom:6px;">咨询问题：${escapeHtml(tItem.question)}</div>
          <div style="color:#78350f;background:#fef3c7;padding:7px 9px;border-radius:6px;">${escapeHtml(tItem.reply)}</div>
        </div>
      `
        )
        .join("");
    }
  }

  // ===================== Render New Channel: Dedicated LLM / Agent / MCP Hub =====================
  function renderConnectorView() {
    const root = document.getElementById("connectorHubRoot");
    if (!root || !CONNECTOR) return;

    if (!state.mcpLastOutput) {
      const initRpc = CONNECTOR.handleJsonRpc({
        jsonrpc: "2.0",
        id: 1,
        method: "tools/call",
        params: {
          name: state.mcpSelectedTool,
          arguments: { industry: "commercial", city: "广州", area_sqm: 128000, tier: "standard", lang: state.lang || "zh-CN" }
        }
      });
      state.mcpLastOutput = JSON.stringify(initRpc, null, 2);
    }

    const mcpClientConfig = `{
  "mcpServers": {
    "qianjia-1000home": {
      "transport": "streamable-http",
      "endpoint": "/data-feeds/service-schema.json",
      "defaultLanguage": "${state.lang || "zh-CN"}"
    }
  }
}`;

    const feedStructureSample = `{
  "serviceSchema": "./data-feeds/service-schema.json",
  "quotes12Bom": "./data-feeds/quotes-12-bom.json (12 sheets · 220 items)",
  "brandsAndIntegrators": "./data-feeds/brands-integrators.json (9 OEMs · 532 Top3)",
  "supportedLangs": ["zh-CN","zh-TW","en","ja","ko","fr","de","es","ru","ar"]
}`;

    const rpcCallSample = `{
  "jsonrpc": "2.0",
  "id": 101,
  "method": "tools/call",
  "params": {
    "name": "query_bom_items",
    "arguments": {
      "quote_id": "Q-COM-STD",
      "origin_tag": "brand",
      "limit": 5,
      "lang": "${state.lang || "zh-CN"}"
    }
  }
}`;

    root.innerHTML = `
      <div class="card" style="margin-bottom:20px;background:linear-gradient(95deg,#071936 0%,#0f294a 55%,#065f46 100%);color:#fff;">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:16px;">
          <div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
              <span class="tag tag-gold no-i18n">MCP Protocol 2025-11-25 · JSON-RPC 2.0</span>
              <span class="tag tag-green">响应延迟 &lt; 2ms · 支持 10 语种结构化输出</span>
            </div>
            <h2 style="font-size:23px;margin-bottom:6px;">🔌 千家智建大模型与 AI 智能体 / MCP 专用连接与引导中心</h2>
            <p style="color:#d1fae5;font-size:13.5px;max-width:980px;line-height:1.65;">
              专为 ChatGPT、Gemini、Claude、Cursor、Grok、DeepSeek 及各类企业招采/设计 AI 智能体打造的标准化高速接口。外部智能体既可通过<strong>结构化静态 JSON 数据源</strong>秒级读取全站 12 份 220 项产品报价与 9 大品牌/集成商底库，也可通过<strong>MCP JSON-RPC 2.0 工具集</strong>实时执行方案估价、选商匹配与在线投递《响应书》。
            </p>
          </div>
          <div style="display:flex;flex-direction:column;gap:8px;">
            <a class="btn btn-gold btn-sm" href="./data-feeds/service-schema.json" target="_blank">📄 查看服务协议定义 (.JSON)</a>
            <a class="btn btn-outline btn-sm" style="background:rgba(255,255,255,0.12);color:#fff;border-color:rgba(255,255,255,0.35);" href="./data-feeds/quotes-12-bom.json" target="_blank">📦 读取 12 份报价全量源 (200KB)</a>
          </div>
        </div>
      </div>

      <div class="grid-4" style="margin-bottom:20px;">
        <div class="kpi-card">
          <div class="kpi-label">标准智能体工具数量</div>
          <div class="kpi-val" style="color:#1d4ed8;">8 大核心工具</div>
          <div class="kpi-sub">覆盖算价 / BOM / 节能降碳 / R2B机器人 / 光储V2G</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">结构化静态高速数据源</div>
          <div class="kpi-val" style="color:#059669;">3 组零鉴权源</div>
          <div class="kpi-sub">全球边缘缓存 · 首字节响应 &lt; 15ms</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">页内 JSON-RPC 实时响应</div>
          <div class="kpi-val" style="color:#b45309;">&lt; 2.0 ms</div>
          <div class="kpi-sub">支持 QianjiaMCP.invoke 与跨窗口总线</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">多语言智能体参数互通</div>
          <div class="kpi-val" style="color:#7c3aed;">10 国语言</div>
          <div class="kpi-sub">传入 lang 参数即返回对应语言结构化结果</div>
        </div>
      </div>

      <div class="grid-3" style="margin-bottom:20px;">
        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
            <span class="tag tag-blue">方式一：MCP 客户端配置</span>
            <button class="btn btn-outline btn-sm" onclick="copySnippetById('snipMcpCfg')">复制配置</button>
          </div>
          <h3 style="font-size:15.5px;color:#0a192f;margin-bottom:6px;">Claude / Cursor / Windsurf 接入</h3>
          <p style="font-size:12.5px;color:#475569;margin-bottom:10px;">将以下配置加入客户端 MCP 配置文件，智能体即可自动发现千家智建智慧建筑算价与供应链工具：</p>
          <pre id="snipMcpCfg" class="code-snippet-box no-i18n">${escapeHtml(mcpClientConfig)}</pre>
        </div>

        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
            <span class="tag tag-green">方式二：大模型直连高速数据源</span>
            <button class="btn btn-outline btn-sm" onclick="copySnippetById('snipFeedIdx')">复制清单</button>
          </div>
          <h3 style="font-size:15.5px;color:#0a192f;margin-bottom:6px;">免鉴权结构化 JSON 数据源索引</h3>
          <p style="font-size:12.5px;color:#475569;margin-bottom:10px;">大模型与检索智能体可直接读取以下静态 JSON 源并注入上下文完成精准算价：</p>
          <pre id="snipFeedIdx" class="code-snippet-box no-i18n">${escapeHtml(feedStructureSample)}</pre>
          <div style="margin-top:10px;display:flex;gap:6px;flex-wrap:wrap;">
            <a class="btn btn-outline btn-sm no-i18n" href="./data-feeds/service-schema.json" target="_blank">service-schema.json</a>
            <a class="btn btn-outline btn-sm no-i18n" href="./data-feeds/brands-integrators.json" target="_blank">brands-integrators.json</a>
          </div>
        </div>

        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
            <span class="tag tag-purple">方式三：JSON-RPC 2.0 实时报文</span>
            <button class="btn btn-outline btn-sm" onclick="copySnippetById('snipRpcReq')">复制报文</button>
          </div>
          <h3 style="font-size:15.5px;color:#0a192f;margin-bottom:6px;">标准 tools/call 调用格式</h3>
          <p style="font-size:12.5px;color:#475569;margin-bottom:10px;">调用 QianjiaMCP.handleJsonRpc(payload) 或发送跨窗口消息获取亚毫秒级响应：</p>
          <pre id="snipRpcReq" class="code-snippet-box no-i18n">${escapeHtml(rpcCallSample)}</pre>
        </div>
      </div>

      <div class="card" style="margin-bottom:20px;">
        <div class="card-header">
          <div>
            <h3 class="card-title">🛠️ 千家智建开放给外部大模型与智能体的 8 大核心 MCP 工具矩阵</h3>
            <p class="section-subtitle">点击任意工具右侧【载入演练】即可在下方沙箱发起真实毫秒级调用</p>
          </div>
          <span class="tag tag-green">全部工具已就绪 · 实时在线</span>
        </div>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>MCP 工具函数名</th>
                <th>功能定位</th>
                <th>输入参数说明</th>
                <th>详细功能与返回结构</th>
                <th>操作</th>
              </tr>
            </thead>
            <tbody>
              ${CONNECTOR.toolDefs
                .map(
                  (td) => `
                <tr>
                  <td><code class="std-chip no-i18n" style="font-size:12px;">${td.name}</code></td>
                  <td style="font-weight:700;color:#0a192f;min-width:165px;">${escapeHtml(td.title)}</td>
                  <td class="no-i18n" style="font-family:monospace;font-size:11.5px;color:#1e40af;min-width:170px;">
                    ${Object.keys(td.inputSchema.properties || {}).join(", ")}
                  </td>
                  <td style="font-size:12.5px;color:#334155;">${escapeHtml(td.description)}</td>
                  <td style="white-space:nowrap;">
                    <button class="btn btn-primary btn-sm" onclick="selectMcpTool('${td.name}')">⚡ 载入演练</button>
                  </td>
                </tr>
              `
                )
                .join("")}
            </tbody>
          </table>
        </div>
      </div>

      <div class="card" id="mcpPlaygroundAnchor">
        <div class="card-header">
          <div>
            <h3 class="card-title">🧪 在线 MCP 智能体实时调用演练台（Live JSON-RPC 2.0 Sandbox）</h3>
            <p class="section-subtitle">选择工具并编辑 JSON 参数（修改 lang 可测试 10 国语言实时结构化返回），点击执行即可验证毫秒级响应</p>
          </div>
          <button class="btn btn-outline btn-sm" onclick="copySnippetById('mcpOutputPre')">复制返回 JSON</button>
        </div>

        <div class="connector-playground-grid">
          <div>
            <div class="form-group">
              <label class="form-label">选择调用的 MCP 工具 (tools/call)</label>
              <select id="mcpToolSelect" class="form-control no-i18n" onchange="selectMcpTool(this.value)">
                ${CONNECTOR.toolDefs
                  .map(
                    (td) =>
                      `<option value="${td.name}" ${state.mcpSelectedTool === td.name ? "selected" : ""}>${td.name}</option>`
                  )
                  .join("")}
              </select>
            </div>
            <div class="form-group">
              <label class="form-label">JSON 调用参数 (arguments)</label>
              <textarea id="mcpArgsTextarea" rows="9" class="form-control no-i18n" style="font-family:SFMono-Regular,Consolas,monospace;font-size:12px;background:#f8fafc;">${escapeHtml(state.mcpArgsText)}</textarea>
            </div>
            <button class="btn btn-emerald btn-lg" style="width:100%;" onclick="runMcpPlayground()">
              🚀 发送 JSON-RPC 2.0 实时调用请求
            </button>
          </div>

          <div>
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
              <span class="form-label" style="margin-bottom:0;">智能体收到的实时 JSON-RPC 2.0 结构化响应：</span>
              <span class="tag tag-green no-i18n">HTTP 200 · MCP/${CONNECTOR.protocolVersion}</span>
            </div>
            <pre id="mcpOutputPre" class="code-snippet-box no-i18n" style="max-height:360px;overflow-y:auto;">${escapeHtml(state.mcpLastOutput)}</pre>
          </div>
        </div>
      </div>
    `;
  }

  function renderUserDashboard() {
    document.querySelectorAll("#userDashMenu .dash-menu-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.utab === state.userDashTab);
    });
    const panel = document.getElementById("userDashContent");
    if (!panel) return;

    if (state.userDashTab === "schemes") {
      panel.innerHTML = `
        <div class="card">
          <div class="card-header">
            <div>
              <h3 class="card-title">📁 我获取的智慧建筑设计方案、平面图与关联详细报价单（${state.savedSchemes.length} 套）</h3>
              <p class="section-subtitle">支持一键跳转查看全套 3×3 九份行业分档产品清单及平面图纸</p>
            </div>
            <div style="display:flex;gap:8px;">
              <button class="btn btn-gold btn-sm" onclick="appNav('quotes')">浏览全部12份详细报价库</button>
              <button class="btn btn-primary btn-sm" onclick="appNav('studio')">+ 新建项目需求模拟</button>
            </div>
          </div>
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>方案编号</th>
                  <th>项目名称 / 行业与档次</th>
                  <th>城市与规模</th>
                  <th>设备及配件估价</th>
                  <th>一体化总估价</th>
                  <th>推荐本地集成商</th>
                  <th>图纸与详细清单操作</th>
                </tr>
              </thead>
              <tbody>
                ${state.savedSchemes
                  .map(
                    (s) => `
                  <tr>
                    <td style="font-weight:700;"><span class="no-i18n">${s.schemeId}</span><div style="font-size:11px;color:#64748b;">报价单：${s.linkedQuoteId || "Q-COM-STD"}</div></td>
                    <td><strong>${escapeHtml(s.projectName)}</strong><div style="font-size:12px;color:#475569;">${s.industryName} · ${s.tierLabel}</div></td>
                    <td>${s.city} · ${s.areaSqm.toLocaleString()}㎡</td>
                    <td style="color:#1d4ed8;font-weight:700;">${formatMoneyWan(s.equipTotal)}</td>
                    <td style="color:#b45309;font-weight:800;">${formatMoneyWan(s.grandEstimate)}</td>
                    <td style="font-size:12px;">${s.recommendedIntegrators.map((i) => i.name).join("、")}</td>
                    <td style="white-space:nowrap;">
                      <button class="btn btn-primary btn-sm" onclick="selectStudioPreset('${s.presetKey}', true, 'blueprint', '${s.tier}')">🗺️ 图纸</button>
                      <button class="btn btn-gold btn-sm" onclick="openQuoteSheet('${s.linkedQuoteId || "Q-COM-STD"}')">📋 详细清单</button>
                    </td>
                  </tr>
                `
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
        </div>
      `;
    } else if (state.userDashTab === "brands") {
      const cur = state.savedSchemes[0];
      panel.innerHTML = `
        <div class="card">
          <div class="card-header">
            <div>
              <h3 class="card-title">🏷️ 当前项目关联品牌厂商（9家）与推荐集成服务商（3家）备选池</h3>
              <p class="section-subtitle">基于项目：${cur ? escapeHtml(cur.projectName) : ""} 自动聚合匹配</p>
            </div>
            <button class="btn btn-emerald btn-sm" onclick="openLaunchRfxModal()">一键向备选名单发起需求对接</button>
          </div>
          <h4 style="margin-bottom:10px;color:#0a192f;">一、 已匹配关联的九大智能建筑系统供应商品牌及主力产品线</h4>
          <div class="grid-3" style="margin-bottom:20px;">
            ${DATA.brands
              .map(
                (b) => `
              <div style="border:1px solid #e2e8f0;border-radius:10px;padding:12px;">
                <div style="display:flex;justify-content:space-between;margin-bottom:4px;">
                  <strong style="color:#0a192f;">${b.name}</strong>
                  <span class="tag tag-blue no-i18n">${b.subsystemCode}</span>
                </div>
                <div style="font-size:12px;color:#475569;margin-bottom:4px;">${b.repProducts}</div>
                <div style="font-size:12px;color:#047857;font-weight:600;">${b.unitBenchmark}</div>
              </div>
            `
              )
              .join("")}
          </div>
          <h4 style="margin-bottom:10px;color:#0a192f;">二、 已匹配推荐的广州三家系统集成服务商名单</h4>
          <div class="grid-3">
            ${DATA.integratorsByCity["广州"]
              .map(
                (i) => `
              <div style="border:1px solid #bfdbfe;background:#eff6ff;border-radius:10px;padding:14px;">
                <strong style="font-size:15px;color:#1e3a8a;">${i.name}</strong>
                <div style="font-size:12px;color:#475569;margin:4px 0;">${i.stock} · 千家评分 ${i.score532}</div>
                <div style="font-size:12px;color:#1d4ed8;font-weight:600;">参考报价：${i.serviceFeeRange}</div>
              </div>
            `
              )
              .join("")}
          </div>
        </div>
      `;
    } else if (state.userDashTab === "rfx") {
      panel.innerHTML = `
        <div class="card">
          <div class="card-header">
            <div>
              <h3 class="card-title">📨 我的【项目需求对接】与收到的在线《响应书》及详细响应清单</h3>
              <p class="section-subtitle">在线审阅品牌厂商与本地集成商提交的报价承诺、交期及分项工程量响应明细表</p>
            </div>
            <button class="btn btn-primary btn-sm" onclick="appNav('matchmaking')">前往对接响应大厅</button>
          </div>
          ${state.matchmakingList
            .map(
              (r) => `
            <div style="border:1px solid #e2e8f0;border-radius:12px;padding:16px;margin-bottom:14px;">
              <div style="display:flex;justify-content:space-between;margin-bottom:8px;">
                <strong>${escapeHtml(r.projectName)} (${r.rfxId})</strong>
                <span class="tag tag-green">已收到 ${r.responses.length} 份响应书</span>
              </div>
              <div class="table-wrap">
                <table class="data-table">
                  <thead><tr><th>响应单位名称</th><th>角色类型</th><th>承诺报价</th><th>交付周期</th><th>质保与技术亮点</th><th>详细清单</th></tr></thead>
                  <tbody>
                    ${
                      r.responses.length === 0
                        ? `<tr><td colspan="6" style="text-align:center;color:#64748b;">等待供应商响应中...</td></tr>`
                        : r.responses
                            .map((rsp) => {
                              const qid = resolveRespQuoteId(rsp);
                              return `
                          <tr>
                            <td style="font-weight:700;">${escapeHtml(rsp.companyName)}</td>
                            <td><span class="tag tag-blue">${escapeHtml(rsp.responderType)}</span></td>
                            <td style="color:#1d4ed8;font-weight:700;">${escapeHtml(rsp.quotedAmount)}</td>
                            <td>${escapeHtml(rsp.deliveryCycle)}</td>
                            <td style="font-size:12px;">${escapeHtml(rsp.techHighlight)}</td>
                            <td style="white-space:nowrap;">
                              <button class="btn btn-gold btn-sm" onclick="openQuoteSheet('${qid}')">📋 审阅明细表</button>
                            </td>
                          </tr>
                        `;
                            })
                            .join("")
                    }
                  </tbody>
                </table>
              </div>
            </div>
          `
            )
            .join("")}
        </div>
      `;
    } else if (state.userDashTab === "esg") {
      panel.innerHTML = `
        <div class="card">
          <div class="card-header">
            <div>
              <h3 class="card-title">🌱 既有项目运营维护检测评估与节能降碳 / ESG 诊断中心</h3>
              <p class="section-subtitle">千家空间智能体定期巡检建成楼宇 BA/EMS 运行状态，输出符合财会〔2025〕34号与 LEED v5 O+M 合理化建议</p>
            </div>
            <span class="tag tag-green">空间智能体自动巡检已启用</span>
          </div>
          <div class="grid-3" style="margin-bottom:18px;">
            <div class="kpi-card"><div class="kpi-label">本季检测综合能效健康分</div><div class="kpi-val" style="color:#059669;">91.4 / 100</div><div class="kpi-sub">优于同城同类公建基准 18.6%</div></div>
            <div class="kpi-card"><div class="kpi-label">识别年度可挖掘节电空间</div><div class="kpi-val" style="color:#1d4ed8;">42.8 万 kWh</div><div class="kpi-sub">折合年节约电费约 ¥36.4 万元</div></div>
            <div class="kpi-card"><div class="kpi-label">范围二温室气体减排潜力</div><div class="kpi-val" style="color:#047857;">-244.1 tCO₂e</div><div class="kpi-sub">施耐德 PME 直接计量级可审计数据</div></div>
          </div>
          <div style="background:#ecfdf5;border:1px solid #a7f3d0;border-radius:12px;padding:16px;">
            <h4 style="color:#065f46;margin-bottom:8px;">📋 本期 AI 智能体 + 赵哲身教授节能模型输出的 3 条合理化改造建议：</h4>
            <p style="font-size:13px;color:#064e3b;margin-bottom:6px;">1. <strong>冷站过渡季供水温度动态重置（ASHRAE 36 序列优化）</strong>：检测到裙楼 B2 冷机在 40% 负载下冷冻水出水温度固定 7℃，建议通过霍尼韦尔/海尔群控自动上调至 10.5℃，零硬件投入即可降低主机功耗 9.2%。</p>
            <p style="font-size:13px;color:#064e3b;margin-bottom:6px;">2. <strong>地下车库夜间分时调光改造（HDL 微波存在感应）</strong>：22:00 后车库维持 100% 照度存在空载浪费，加装 HDL DALI/微波感应模块将无人区降至 15% 值班照度，预计静态投资回收期仅 1.1 年。</p>
            <p style="font-size:13px;color:#064e3b;">3. <strong>一键预约专家上门深诊（¥10,000/天）</strong>：如需出具用于银行绿色信贷或上市公司 ESG 披露的正式签章报告，可在线预约千家智库专家及本地金牌运维团队上门实测。</p>
          </div>
        </div>
      `;
    } else {
      panel.innerHTML = `
        <div class="card">
          <div class="card-header">
            <div>
              <h3 class="card-title">💳 会员订阅状态与订单发票管理</h3>
              <p class="section-subtitle">当前身份：<strong>${escapeHtml(state.user.vipPlanName)}</strong> | 归属机构：${escapeHtml(state.user.org)}</p>
            </div>
            ${!state.user.isVip ? `<button class="btn btn-gold btn-sm" onclick="openPayModal('pro_usd')">立即购买 $5,000/年会员</button>` : ""}
          </div>
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>订单号</th><th>购买企业主体</th><th>订阅服务套餐</th><th>实付金额</th><th>支付渠道</th><th>状态</th></tr></thead>
              <tbody>
                ${state.orders
                  .map(
                    (o) => `
                  <tr>
                    <td style="font-weight:700;"><span class="no-i18n">${o.orderNo}</span><div style="font-size:11px;color:#64748b;">${o.paidAt}</div></td>
                    <td>${escapeHtml(o.org)}</td>
                    <td>${escapeHtml(o.plan)}</td>
                    <td style="font-weight:800;color:#b45309;">${escapeHtml(o.amountText)}</td>
                    <td>${escapeHtml(o.payMethod)}</td>
                    <td><span class="tag tag-green">${escapeHtml(o.status)}</span></td>
                  </tr>
                `
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
        </div>
      `;
    }
  }

  function renderAdminDashboard() {
    document.querySelectorAll("#adminDashMenu .dash-menu-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.atab === state.adminDashTab);
    });
    const panel = document.getElementById("adminDashContent");
    if (!panel) return;

    if (state.adminDashTab === "overview") {
      panel.innerHTML = `
        <div class="grid-4" style="margin-bottom:20px;">
          <div class="kpi-card"><div class="kpi-label">上线首季已锁单付费会员 (Founding 100)</div><div class="kpi-val" style="color:#1d4ed8;">${68 + state.orders.length} 家</div><div class="kpi-sub">贡献订阅 ARR $34.5万 USD (零VC烧钱正向造血)</div></div>
          <div class="kpi-card"><div class="kpi-label">标准细化报价模板与产品细目</div><div class="kpi-val" style="color:#0a192f;">12 套 / 220 项</div><div class="kpi-sub">10国语言全量切换 + 国产/进口配件标签</div></div>
          <div class="kpi-card"><div class="kpi-label">在线【项目需求对接】总估价流水</div><div class="kpi-val" style="color:#059669;">¥3.82 亿</div><div class="kpi-sub">活跃对接单 ${state.matchmakingList.length + 24} 宗 · 响应率 94.2%</div></div>
          <div class="kpi-card"><div class="kpi-label">全球 AI 大模型与 MCP 主动调用量</div><div class="kpi-val" style="color:#7c3aed;">48,920 次/月</div><div class="kpi-sub">来自 ChatGPT/Gemini/Claude/Cursor/Grok 引流</div></div>
        </div>
        <div class="card">
          <h3 class="card-title" style="margin-bottom:12px;">🏛️ 成都全球运营总部与“铁三角”共创节点实时运转监控</h3>
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>共创运营中心</th><th>负责人 / 核心团队</th><th>核心管控指标</th><th>当前运行状态</th></tr></thead>
              <tbody>
                <tr><td><strong>平台母体与 AI 大模型研发中心</strong></td><td>向忠宏总架构师团队</td><td>38.6万+方案语料库、1000home.com十语种全球站、MCP开放接口</td><td><span class="tag tag-green">正常在线 · SLA 99.98%</span></td></tr>
                <tr><td><strong>智慧建筑方案与严选供应链研究院（成都）</strong></td><td>冯总共创专家团队</td><td>黄金方案精标 1,240 套、12套标杆细化子产品线库核价、L2专家值守</td><td><span class="tag tag-green">成都高新基地协同运行中</span></td></tr>
                <tr><td><strong>标准化集成交付与低碳运维实证基地（成都）</strong></td><td>鞠总共创工程团队</td><td>本地集成工时与国产/进口辅材定额标尺、成都1号实证楼、上门改造交付</td><td><span class="tag tag-green">样板工程闭环运行中</span></td></tr>
              </tbody>
            </table>
          </div>
        </div>
      `;
    } else if (state.adminDashTab === "pricing") {
      panel.innerHTML = `
        <div class="card">
          <div class="card-header">
            <div>
              <h3 class="card-title">🛡️ 动态品牌价格矩阵与“防低价恶意竞争”风控审计台</h3>
              <p class="section-subtitle">监控各品牌子产品线按【地区 × 行业 × 项目档次】填报的市场销售价格，自动拦截低于合理成本底线 -15% 的恶意倾销报价</p>
            </div>
            <span class="tag tag-red">今日自动拦截异常低价扰市 2 次</span>
          </div>
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>入库品牌</th><th>所属系统</th><th>华南/西南市场销售基准价</th><th>合理毛利与溢价保护带</th><th>Grok 动态行情核验状态</th></tr></thead>
              <tbody>
                ${DATA.brands
                  .map(
                    (b) => `
                  <tr>
                    <td style="font-weight:700;">${b.name}</td>
                    <td>${b.category}</td>
                    <td style="color:#1d4ed8;font-weight:700;">${b.unitBenchmark}</td>
                    <td>允许浮动 -10% ～ +12%（低于 -15% 触发熔断转专家复核）</td>
                    <td><span class="tag tag-green">✓ 合规正常（原厂直报）</span></td>
                  </tr>
                `
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
        </div>
      `;
    } else if (state.adminDashTab === "integrators") {
      panel.innerHTML = `
        <div class="card">
          <h3 class="card-title" style="margin-bottom:12px;">🏢 全国 21 万系统集成商 532 能力评级管理（重点展示广州与成都核心池）</h3>
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>城市</th><th>集成服务商名称</th><th>532综合得分</th><th>核定集成服务报价范围</th><th>在线响应书权限</th></tr></thead>
              <tbody>
                ${[...DATA.integratorsByCity["广州"], ...DATA.integratorsByCity["成都"]]
                  .map(
                    (i) => `
                  <tr>
                    <td><span class="tag tag-blue">${i.city.split("·")[0]}</span></td>
                    <td style="font-weight:700;">${i.name}<div style="font-size:11px;color:#64748b;">${i.qualifications}</div></td>
                    <td style="font-weight:800;color:#059669;">${i.score532} 分 (${i.level.slice(0, 4)})</td>
                    <td>${i.serviceFeeRange}</td>
                    <td><span class="tag tag-green">已认证 · 优先推荐席位</span></td>
                  </tr>
                `
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
        </div>
      `;
    } else {
      panel.innerHTML = `
        <div class="card">
          <h3 class="card-title" style="margin-bottom:12px;">🤖 Gemini + Grok 异构路由与受控离线 RSI（递归自我改进）调校日志</h3>
          <div class="ai-trace-box" style="margin-bottom:16px;">
            <div class="trace-step"><span class="ok">[2026-12-04 04:00 RSI Batch #28]</span> 自动合成 1,000 组复杂商业/医院/园区极端需求完成红蓝对抗评测</div>
            <div class="trace-step"><span class="ok">[Normative Validator]</span> GB 55024-2022 强制规范一次生成合规率由 96.4% 提升至 <strong>99.3%</strong></div>
            <div class="trace-step"><span class="ok">[Grok Dynamic Bot]</span> 近24小时同步更新霍尼韦尔、海康威视、深圳达实、施耐德、视声等 42 条子产品线固件与中标动态</div>
            <div class="trace-step"><span class="ok">[Expert DPO Distillation]</span> 已吸收智库泰斗与成都冯总/鞠总团队最新批注样本 68 组并更新线上推理权重</div>
          </div>
          <p style="font-size:13px;color:#475569;"><strong>架构成本安全边界：</strong>依托入库期离线结构化解析（借鉴 Trunk Tools Cortex 机制），单个 $5,000/年会员全年高频模拟算价的底层 Token 消耗控制在 $42 以内，软件订阅综合毛利率高达 <strong>86.5%</strong>。</p>
        </div>
      `;
    }
  }

  const sharedHooks = {
    getState: function () {
      return state;
    },
    saveState: saveState,
    applyI18n: applyI18n,
    toast: toast,
    t: t,
    getLang: function () {
      return state.lang || "zh-CN";
    }
  };
  if (RETROFIT && typeof RETROFIT.mountModule === "function") {
    RETROFIT.mountModule(sharedHooks);
  }
  if (FUTURELAB && typeof FUTURELAB.mountModule === "function") {
    FUTURELAB.mountModule(sharedHooks);
  }

  function renderAll() {
    renderHeaderAndNav();
    renderHomeView();
    renderQuotesView();
    renderStudioView();
    renderEcosystemView();
    renderMatchmakingView();
    renderAgentView();
    renderConnectorView();
    if (RETROFIT && typeof RETROFIT.renderView === "function") {
      RETROFIT.renderView();
    }
    if (FUTURELAB && typeof FUTURELAB.renderView === "function") {
      FUTURELAB.renderView();
    }
    renderUserDashboard();
    renderAdminDashboard();
    applyI18n();
  }

  window.addEventListener("DOMContentLoaded", function () {
    renderAll();
  });
})();
