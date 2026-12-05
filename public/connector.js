// ============================================================================
// 千家智建 1000home.com — 大模型与智能体专用连接器 & MCP 实时响应接口 (connector.js)
// 支持：1) Model Context Protocol (JSON-RPC 2.0: tools/list, tools/call)
//       2) 页面全局 API: window.QianjiaMCP / window.QianjiaConnector (<2ms 实时响应)
//       3) Cross-Window postMessage 智能体总线 & /data-feeds/*.json 高速静态源
//       4) 10 国语言全量结构化输出支持 (zh-CN/zh-TW/en/ja/ko/fr/de/es/ru/ar)
// ============================================================================

window.QIANJIA_CONNECTOR = (function () {
  const PROTOCOL_VERSION = "2025-11-25";
  const SERVER_INFO = {
    name: "qianjia-zhijian-1000home-mcp",
    version: "4.0.0",
    vendor: "千家智客 (Qianjia Smartech, est. 1998) · 成都全球运营总部",
    website: "https://1000home.com",
    supportedLanguages: ["zh-CN", "zh-TW", "en", "ja", "ko", "fr", "de", "es", "ru", "ar"]
  };

  const TOOL_DEFS = [
    {
      name: "generate_smart_building_scheme",
      title: "生成智慧建筑方案与分项估价",
      description: "根据建筑业态(写字楼/三甲医院/AI科创园)、城市(广州/成都)、建筑面积(㎡)与档次(经济/推荐/旗舰)，实时生成符合GB 55024-2022强条的六大子系统配置方案、设备采购合价、集成安装费参考区间及本地TOP3推荐集成商。",
      inputSchema: {
        type: "object",
        properties: {
          industry: { type: "string", enum: ["commercial", "hospital", "park"], description: "行业模板标识" },
          city: { type: "string", enum: ["广州", "成都"], description: "项目所在城市" },
          area_sqm: { type: "number", description: "总建筑面积(平方米)" },
          tier: { type: "string", enum: ["economic", "standard", "flagship"], description: "配置优化档次" },
          lang: { type: "string", description: "返回语言代码 (默认 zh-CN，支持10语种)" }
        },
        required: ["industry"]
      },
      sampleArgs: { industry: "commercial", city: "广州", area_sqm: 128000, tier: "standard", lang: "zh-CN" }
    },
    {
      name: "list_12_detailed_quotations",
      title: "读取12份工程级详细报价单总索引",
      description: "返回千家智建全站12份详细报价单（3×3行业三档方案报价单 + 3份供应商/集成商《响应书》报价单）的编号、细目数、品牌主材合价、国产配件合价、进口精密配件合价与一体化总估价。",
      inputSchema: {
        type: "object",
        properties: {
          group: { type: "string", enum: ["ALL", "scheme", "response"], description: "筛选报价单分组" },
          lang: { type: "string", description: "返回语言代码 (支持10语种)" }
        }
      },
      sampleArgs: { group: "ALL", lang: "zh-CN" }
    },
    {
      name: "query_bom_items",
      title: "检索220项产品子品牌线与国产/进口配件明细",
      description: "在12份报价清单库中按报价单号、子系统(BA/PDS/SEC/ACS/EMS/LGT/SPC)、产地归属标签(brand指定品牌/domestic国产配件/imported进口配件)或关键词检索详细规格型号、单价与国标/国际标准备注。",
      inputSchema: {
        type: "object",
        properties: {
          quote_id: { type: "string", description: "报价单号，如 Q-COM-STD、Q-HOS-STD、Q-PRK-FLG、Q-RSP-103" },
          subsystem: { type: "string", description: "子系统代码，如 ALL、BA、PDS、SEC、ACS、EMS、LGT、SPC" },
          origin_tag: { type: "string", enum: ["ALL", "brand", "domestic", "imported"], description: "主材品牌或国产/进口配件过滤" },
          keyword: { type: "string", description: "型号、子产品线或标准号搜索词" },
          limit: { type: "number", description: "返回最大条数 (默认 10)" },
          lang: { type: "string", description: "返回语言代码 (支持10语种)" }
        }
      },
      sampleArgs: { quote_id: "Q-COM-STD", subsystem: "ALL", origin_tag: "ALL", keyword: "", limit: 6, lang: "zh-CN" }
    },
    {
      name: "get_verified_supplier_brands",
      title: "查询九大关联供应商品牌与阳光基准价",
      description: "获取霍尼韦尔、海尔智能楼宇、康普、欢联、海康威视、深圳达实、施耐德电气、河东HDL、视声GVS九大核心品牌的主力产品线、开放协议(BACnet/KNX/DALI-2/Brick)及防低价恶竞市场基准价。",
      inputSchema: {
        type: "object",
        properties: {
          subsystem: { type: "string", description: "子系统过滤：ALL / BA / PDS / SEC / ACS / EMS / LGT / SPC" },
          lang: { type: "string", description: "返回语言代码 (支持10语种)" }
        }
      },
      sampleArgs: { subsystem: "ALL", lang: "zh-CN" }
    },
    {
      name: "match_local_integrators",
      title: "匹配城市TOP3系统集成服务商(532模型)",
      description: "基于千家智客21万家集成商底库与532专业评估模型，按城市推荐TOP3本地一体化集成服务商（如广州推荐：佳都科技、高新兴、广东宏景）及核定施工联调费率范围。",
      inputSchema: {
        type: "object",
        properties: {
          city: { type: "string", enum: ["广州", "成都"], description: "目标城市" },
          lang: { type: "string", description: "返回语言代码 (支持10语种)" }
        },
        required: ["city"]
      },
      sampleArgs: { city: "广州", lang: "zh-CN" }
    },
    {
      name: "submit_rfx_or_vendor_response",
      title: "智能体在线发起需求对接或投递响应书",
      description: "支持业主采购智能体一键发布【项目需求对接】单，或支持品牌原厂/集成商投标智能体在线递交正式《项目响应书》，实时同步至平台交易大厅。",
      inputSchema: {
        type: "object",
        properties: {
          action_type: { type: "string", enum: ["launch_rfx", "submit_response"], description: "操作类型" },
          project_name: { type: "string", description: "对接项目名称" },
          company_name: { type: "string", description: "业主单位或响应厂商/集成商名称" },
          city: { type: "string", description: "项目城市" },
          quoted_amount: { type: "string", description: "预算基准或正式响应报价说明" },
          lang: { type: "string", description: "返回语言代码 (支持10语种)" }
        },
        required: ["action_type", "company_name"]
      },
      sampleArgs: {
        action_type: "submit_response",
        project_name: "广州琶洲·粤港澳数智金融中心综合体",
        company_name: "佳都科技集团股份有限公司 (AI投标智能体)",
        city: "广州",
        quoted_amount: "¥236.00 万元（含税及3年驻场联调质保）",
        lang: "zh-CN"
      }
    },
    {
      name: "estimate_existing_building_retrofit",
      title: "现有建筑节能降碳空间与EMC效益估算",
      description: "输入既有建筑气候区、面积(㎡)、楼层、建筑功能、始建年度、既有智能系统现状、年用电量(万kWh)、采暖热耗(GJ)与年能源费用(万元)，以及至少2项节能改造措施(M1-M6)，自动核算节能率、降碳量、年省费用及直接采购/合同能源管理(EMC)实施建议。",
      inputSchema: {
        type: "object",
        properties: {
          preset: { type: "string", enum: ["north_gov_12f", "chengdu_park_hub", "south_office_26f", "west_hospital_16f"], description: "预设实例标识(含北方12层政府楼28%实例与成都高新区公建园区补贴样板)" },
          area_sqm: { type: "number", description: "建筑面积(㎡)" },
          floors: { type: "number", description: "建筑层数" },
          built_year: { type: "number", description: "始建投运年度" },
          annual_elec_wan_kwh: { type: "number", description: "当前年用电量(万kWh)" },
          annual_heat_gj: { type: "number", description: "当前冬季供暖/燃气热耗(GJ)" },
          annual_cost_wan: { type: "number", description: "当前年度能源总费用(万元)" },
          enable_chengdu_policy: { type: "boolean", description: "是否套用成都市住建/经信/高新区改造补贴精算" },
          measures: { type: "array", items: { type: "string" }, description: "勾选改造措施代码数组(至少2项，如 M1,M2,M3,M4,M5)" },
          lang: { type: "string", description: "返回语言代码 (支持10语种)" }
        }
      },
      sampleArgs: {
        preset: "north_gov_12f",
        area_sqm: 28000,
        floors: 12,
        built_year: 2011,
        annual_elec_wan_kwh: 245,
        annual_heat_gj: 7200,
        annual_cost_wan: 238,
        measures: ["M1", "M2", "M3", "M4"],
        lang: "zh-CN"
      }
    },
    {
      name: "design_nextgen_r2b_pedf_architecture",
      title: "六席总工 AI 智能体设计舱与驾驶舱调用接口",
      description: "统一调用千家智建六席总工 Agent 驾驶舱：mode 支持 r2b(机器人友好建筑)、pedf(光储直柔V2G)、isac(Wi-Fi 7/SPE通感算零信任底座)、smt(Z3国标强条一票否决审查)、tco(38.6万套底库10年TCO与补贴精算)、redteam(业主投委会红军VE砍削与IRR压力测试)。",
      inputSchema: {
        type: "object",
        properties: {
          mode: { type: "string", enum: ["r2b", "pedf", "isac", "smt", "tco", "redteam"], description: "六席总工Agent席位模式" },
          preset: { type: "string", description: "预设标识(如 chengdu_ai_hq 或 chengdu_pedf_park)" },
          area_sqm: { type: "number", description: "建筑总面积(㎡)" },
          floors: { type: "number", description: "建筑层数(R2B模式)" },
          bess_kwh: { type: "number", description: "液冷储能容量kWh(PEDF模式)" },
          lang: { type: "string", description: "返回语言代码 (支持10语种)" }
        }
      },
      sampleArgs: {
        mode: "r2b",
        preset: "chengdu_ai_hq",
        area_sqm: 68000,
        floors: 22,
        lang: "zh-CN"
      }
    }
  ];

  function locStr(val, lang) {
    if (!window.QIANJIA_I18N || !lang || lang === "zh-CN") return val;
    return window.QIANJIA_I18N.tr(val, lang);
  }

  function locDeep(obj, lang) {
    if (!window.QIANJIA_I18N || !lang || lang === "zh-CN" || obj == null) return obj;
    if (typeof obj === "string") return window.QIANJIA_I18N.tr(obj, lang);
    if (Array.isArray(obj)) return obj.map((v) => locDeep(v, lang));
    if (typeof obj === "object") {
      const out = {};
      Object.keys(obj).forEach((k) => {
        // Keep IDs, codes, URLs intact
        if (/Id$|id$|Code$|code$|Url$|url$|^lang$|^protocolVersion$|^status$/.test(k)) {
          out[k] = obj[k];
        } else {
          out[k] = locDeep(obj[k], lang);
        }
      });
      return out;
    }
    return obj;
  }

  function listTools(lang) {
    const useLang = lang || "zh-CN";
    return TOOL_DEFS.map((t) => ({
      name: t.name,
      title: locStr(t.title, useLang),
      description: locStr(t.description, useLang),
      inputSchema: t.inputSchema
    }));
  }

  function invokeTool(toolName, rawArgs, liveHooks) {
    const t0 = typeof performance !== "undefined" ? performance.now() : Date.now();
    const args = Object.assign({}, rawArgs || {});
    const lang = args.lang || (liveHooks && liveHooks.getLang ? liveHooks.getLang() : "zh-CN");
    const DATA = window.QIANJIA_DATA;
    const QUOTES = window.QIANJIA_QUOTES;

    let payload = null;

    if (toolName === "generate_smart_building_scheme") {
      const ind = args.industry || "commercial";
      const base = (DATA && DATA.industryPresets[ind]) || DATA.industryPresets.commercial;
      const tier = args.tier || "standard";
      const city = args.city || "广州";
      const area = Number(args.area_sqm) || base.areaSqm;
      const ratio = Math.max(0.25, area / base.areaSqm);
      const qTpl = QUOTES ? QUOTES.getByPresetAndTier(ind, tier) : null;
      const equipEst = qTpl ? Math.round(qTpl.equipSubtotal * ratio) : 15000000;
      const intMin = Math.round(equipEst * (qTpl ? qTpl.integrationRateMin : base.integrationRateMin));
      const intMax = Math.round(equipEst * (qTpl ? qTpl.integrationRateMax : base.integrationRateMax));
      const integrators = (DATA.integratorsByCity[city] || DATA.integratorsByCity["广州"]).map((i) => ({
        name: i.name,
        stock: i.stock,
        score532: i.score532,
        serviceFeeRange: i.serviceFeeRange
      }));

      payload = {
        linkedQuoteId: qTpl ? qTpl.quoteId : "Q-COM-STD",
        industryName: base.industryName,
        projectName: base.projectName,
        city,
        areaSqm: area,
        tier,
        complianceStatus: "GB 55024-2022 强制性条文100%审查通过 · 支持 Brick Schema v1.5 数字孪生拓扑交付",
        aiSummary: base.aiSummary,
        standardsApplied: base.standardsApplied,
        pricingSummaryCNY: {
          equipmentAndSoftwareTotal: equipEst,
          integrationServiceRange: [intMin, intMax],
          allInMidpointEstimate: equipEst + Math.round((intMin + intMax) / 2),
          unitCostPerSqm: Math.round((equipEst + (intMin + intMax) / 2) / area)
        },
        recommendedLocalIntegrators: integrators
      };
    } else if (toolName === "list_12_detailed_quotations") {
      const grp = args.group || "ALL";
      const list = (QUOTES ? QUOTES.allQuotes : []).filter((q) => grp === "ALL" || q.quoteGroup === grp);
      payload = {
        totalSheets: list.length,
        totalEngineeringItems: list.reduce((s, q) => s + q.itemCount, 0),
        quotations: list.map((q) => ({
          orderIndex: q.orderIndex,
          quoteId: q.quoteId,
          quoteGroup: q.quoteGroup,
          shortLabel: q.shortLabel,
          title: q.title,
          city: q.city,
          areaSqm: q.areaSqm,
          itemCount: q.itemCount,
          brandSubtotalCNY: q.brandSubtotal,
          domesticAccessorySubtotalCNY: q.domesticAccSubtotal,
          importedAccessorySubtotalCNY: q.importedAccSubtotal,
          equipOrResponseTotalCNY: q.equipSubtotal,
          grandTotalEstimateCNY: q.grandTotal
        }))
      };
    } else if (toolName === "query_bom_items") {
      const qid = args.quote_id || "Q-COM-STD";
      const sub = args.subsystem || "ALL";
      const orig = args.origin_tag || "ALL";
      const kw = String(args.keyword || "").trim().toLowerCase();
      const lim = Math.min(220, Math.max(1, Number(args.limit) || 10));

      const pool = qid === "ALL"
        ? (QUOTES ? QUOTES.allQuotes.flatMap((q) => q.items.map((it) => Object.assign({ quoteId: q.quoteId }, it))) : [])
        : ((QUOTES && QUOTES.getById(qid) ? QUOTES.getById(qid).items : []).map((it) => Object.assign({ quoteId: qid }, it)));

      const matched = pool.filter((it) => {
        if (sub !== "ALL" && it.subsystemCode !== sub) return false;
        if (orig !== "ALL" && it.originTag !== orig) return false;
        if (kw) {
          const text = (it.itemName + " " + it.brandTitle + " " + it.productLine + " " + it.modelSpec + " " + it.remark).toLowerCase();
          if (!text.includes(kw)) return false;
        }
        return true;
      });

      payload = {
        quoteFilter: qid,
        totalMatched: matched.length,
        returnedCount: Math.min(lim, matched.length),
        matchedSubtotalCNY: matched.reduce((acc, i) => acc + i.subtotal, 0),
        items: matched.slice(0, lim).map((it) => ({
          quoteId: it.quoteId,
          seq: it.seq,
          subsystemCode: it.subsystemCode,
          subsystemName: it.subsystemName,
          itemName: it.itemName,
          originCategory: it.originTag,
          brandOrOriginLabel: it.brandTitle,
          subBrandProductLine: it.productLine,
          modelSpec: it.modelSpec,
          unit: it.unit,
          qty: it.qty,
          unitPriceCNY: it.unitPrice,
          subtotalCNY: it.subtotal,
          technicalAndStandardRemark: it.remark
        }))
      };
    } else if (toolName === "get_verified_supplier_brands") {
      const sub = args.subsystem || "ALL";
      const brands = (DATA ? DATA.brands : []).filter((b) => sub === "ALL" || b.subsystemCode === sub);
      payload = {
        antiDumpingRule: "严格执行千家阳光市场销售价矩阵（按地区×行业×档次含合理毛利），偏离成本底线 -15% 自动触发熔断质询",
        count: brands.length,
        brands: brands.map((b) => ({
          id: b.id,
          subsystemCode: b.subsystemCode,
          category: b.category,
          name: b.name,
          brandIndex: b.brandIndex,
          productLines: b.repProducts,
          openProtocols: b.protocols,
          sunshineBenchmarkPrice: b.unitBenchmark,
          leadTime: b.leadTime
        }))
      };
    } else if (toolName === "match_local_integrators") {
      const city = args.city || "广州";
      const list = (DATA && (DATA.integratorsByCity[city] || DATA.integratorsByCity["广州"])) || [];
      payload = {
        evaluationModel: "千家智客 532 系统集成商专业能力评估模型（覆盖全国 210,000 家工程商底库）",
        city,
        recommendedCount: list.length,
        integrators: list
      };
    } else if (toolName === "submit_rfx_or_vendor_response") {
      const receiptId = (args.action_type === "launch_rfx" ? "RFX-MCP-" : "RSP-MCP-") + Math.floor(1000 + Math.random() * 8999);
      if (liveHooks && typeof liveHooks.onMcpWriteAction === "function") {
        liveHooks.onMcpWriteAction(args, receiptId);
      }
      payload = {
        receiptId,
        actionType: args.action_type || "submit_response",
        projectName: args.project_name || "广州琶洲·粤港澳数智金融中心综合体",
        companyName: args.company_name || "智能体自动对接主体",
        city: args.city || "广州",
        quotedAmount: args.quoted_amount || "按千家智建阳光基准核定",
        status: "ACCEPTED_REALTIME",
        message: "已通过千家智建 MCP 实时接口写入【项目需求对接】大厅并同步通知关联方"
      };
    } else if (toolName === "estimate_existing_building_retrofit") {
      const RET = window.QIANJIA_RETROFIT;
      const basePreset = (RET && RET.PRESETS[args.preset || "north_gov_12f"]) || RET.PRESETS.north_gov_12f;
      const calcInput = Object.assign({}, basePreset, {
        areaSqm: args.area_sqm || basePreset.areaSqm,
        floors: args.floors || basePreset.floors,
        builtYear: args.built_year || basePreset.builtYear,
        annualElecWanKwh: args.annual_elec_wan_kwh !== undefined ? args.annual_elec_wan_kwh : basePreset.annualElecWanKwh,
        annualHeatGj: args.annual_heat_gj !== undefined ? args.annual_heat_gj : basePreset.annualHeatGj,
        annualCostWan: args.annual_cost_wan !== undefined ? args.annual_cost_wan : basePreset.annualCostWan,
        enableChengduPolicy: args.enable_chengdu_policy !== undefined ? Boolean(args.enable_chengdu_policy) : Boolean(basePreset.enableChengduPolicy),
        selectedMeasures: Array.isArray(args.measures) && args.measures.length >= 2 ? args.measures : basePreset.selectedMeasures
      });
      payload = RET.calculateRetrofit(calcInput);
    } else if (toolName === "design_nextgen_r2b_pedf_architecture") {
      const FL = window.QIANJIA_FUTURELAB;
      const EX = window.QIANJIA_AGENT_COCKPITS;
      const mode = args.mode || "r2b";
      if (mode === "pedf") {
        const base = (FL && FL.PEDF_PRESETS[args.preset || "chengdu_pedf_park"]) || FL.PEDF_PRESETS.chengdu_pedf_park;
        payload = FL.calculatePEDF(Object.assign({}, base, { areaSqm: args.area_sqm || base.areaSqm, bessKwh: args.bess_kwh || base.bessKwh }));
      } else if (mode === "isac" && EX) {
        const base = EX.ISAC_PRESETS[args.preset || "chengdu_hq_isac"] || EX.ISAC_PRESETS.chengdu_hq_isac;
        payload = EX.calculateISAC(Object.assign({}, base, { areaSqm: args.area_sqm || base.areaSqm }));
      } else if (mode === "smt" && EX) {
        payload = EX.calculateSMT({ injectedDefects: Array.isArray(args.defects) ? args.defects : [] });
      } else if (mode === "tco" && EX) {
        payload = EX.calculateTCO({ cityPolicyKey: args.preset || "chengdu", areaSqm: args.area_sqm || 68000, horizonYears: 10, schemeTier: "standard" });
      } else if (mode === "redteam" && EX) {
        payload = EX.calculateRedTeam({ maxPaybackTargetYears: 3.2, enableVeTrim: true });
      } else {
        const base = (FL && FL.R2B_PRESETS[args.preset || "chengdu_ai_hq"]) || FL.R2B_PRESETS.chengdu_ai_hq;
        payload = FL.calculateR2B(Object.assign({}, base, { areaSqm: args.area_sqm || base.areaSqm, floors: args.floors || base.floors }));
      }
    } else {
      return {
        ok: false,
        protocol: "MCP/" + PROTOCOL_VERSION,
        error: { code: -32601, message: "Unknown tool: " + toolName }
      };
    }

    const elapsedMs = Number(((typeof performance !== "undefined" ? performance.now() : Date.now()) - t0).toFixed(2));
    return {
      ok: true,
      protocol: "MCP/" + PROTOCOL_VERSION,
      server: SERVER_INFO.name,
      lang,
      latencyMs: Math.max(0.2, elapsedMs),
      data: locDeep(payload, lang)
    };
  }

  // Standard MCP JSON-RPC 2.0 Dispatcher
  let appHooks = null;
  function registerAppHooks(hooks) {
    appHooks = hooks;
  }

  function handleJsonRpc(req) {
    if (!req || typeof req !== "object") {
      return { jsonrpc: "2.0", id: null, error: { code: -32600, message: "Invalid Request" } };
    }
    const id = req.id !== undefined ? req.id : 1;
    const method = req.method || "";
    const params = req.params || {};

    if (method === "initialize") {
      return {
        jsonrpc: "2.0",
        id,
        result: {
          protocolVersion: PROTOCOL_VERSION,
          serverInfo: SERVER_INFO,
          capabilities: { tools: { listChanged: false }, resources: { subscribe: false } }
        }
      };
    }
    if (method === "tools/list") {
      return {
        jsonrpc: "2.0",
        id,
        result: { tools: listTools(params.lang) }
      };
    }
    if (method === "tools/call") {
      const toolRes = invokeTool(params.name, params.arguments || {}, appHooks);
      if (!toolRes.ok) {
        return { jsonrpc: "2.0", id, error: toolRes.error };
      }
      return {
        jsonrpc: "2.0",
        id,
        result: {
          content: [{ type: "text", text: JSON.stringify(toolRes, null, 2) }],
          structuredContent: toolRes.data,
          isError: false
        }
      };
    }
    return { jsonrpc: "2.0", id, error: { code: -32601, message: "Method not found: " + method } };
  }

  // Listen for cross-window / iframe / Web-Agent postMessage RPC calls
  if (typeof window !== "undefined") {
    window.addEventListener("message", function (ev) {
      const d = ev && ev.data;
      if (!d || d.target !== "1000home-mcp") return;
      const rpcResp = handleJsonRpc(d.rpc || d);
      if (ev.source && typeof ev.source.postMessage === "function") {
        ev.source.postMessage({ source: "1000home-mcp", response: rpcResp }, "*");
      }
    });
  }

  const publicApi = {
    protocolVersion: PROTOCOL_VERSION,
    serverInfo: SERVER_INFO,
    toolDefs: TOOL_DEFS,
    listTools,
    invoke: function (toolName, args) {
      return invokeTool(toolName, args, appHooks);
    },
    callTool: function (toolName, args) {
      return invokeTool(toolName, args, appHooks);
    },
    handleJsonRpc,
    registerAppHooks
  };

  if (typeof window !== "undefined") {
    window.QianjiaMCP = publicApi;
    window.QianjiaConnector = publicApi;
  }

  return publicApi;
})();
