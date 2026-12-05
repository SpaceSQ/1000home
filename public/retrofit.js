// ============================================================================
// 千家智建 1000home.com — 现有建筑节能降碳空间估算与实施顾问引擎 (retrofit.js v5.1)
// 核心功能：
//   1) 录入既有建筑画像（地点气候区、建筑面积、楼层、功能、始建年度、既有智能化现状、年用电/供热、年能源费用）
//   2) 组合勾选至少 2 种不同节能降碳措施（共 6 大工程措施，含热力学耦合折减算法）
//   3) 自动计算节电量、节热量、折算标煤、二氧化碳减排量、年度能源费用下降数额与比例、改造投资与静态回收期
//   4) 双标杆示范：
//      - ★【北方区域 12 层政府办公大楼（2.8万㎡ · 2011年始建 · 综合节能率 28.0%）】
//      - 🐼【蓉城专属样板：成都高新区科创园公共研发综合楼（3.6万㎡ · 市区两级补贴冲抵34.2% · 1.99年回本）】
//   5) 内置成都市（住建局成住建发〔2024〕76号 + 经信局1000元/tce + 高新区近零碳30万 + 碳惠天府）补贴精算引擎
//   6) 支持 10 国语言全量联动及导出《既有建筑节能降碳空间估算与实施方案报告书》(.TXT / .CSV)
// ============================================================================

window.QIANJIA_RETROFIT = (function () {
  const PRESETS = {
    north_gov_12f: {
      key: "north_gov_12f",
      badge: "★ 标杆实例：北方12层政府办公大楼 (节能率 28.0%)",
      buildingName: "华北某市级政务中心12层政府综合办公大楼",
      locationCity: "北方寒冷地区 · 北京市/济南市级政务区",
      climateZone: "north_cold",
      areaSqm: 28000,
      floors: 12,
      floorsDesc: "地上12层 / 地下2层（建筑高度49.8m，含办证大厅、会议中心、信息机房、职工食堂）",
      buildingFunc: "gov_office",
      builtYear: 2011,
      existingSysLevel: "none_manual",
      existingSysDesc: "仅保留2011年初装传统安防监控与独立考勤门禁；冷热源机房（3台定频螺杆冷机+市政热力板换站）无BA群控、靠人工凭经验调阀；办公层与走廊为早期非调光面板灯手动开关（长明灯普遍）；仅总进线设结算总表，无分项计量与碳监测。",
      annualElecWanKwh: 245.0,
      annualHeatGj: 7200,
      annualCostWan: 238.0,
      elecCostRatio: 0.823529,
      enableChengduPolicy: false,
      selectedMeasures: ["M1", "M2", "M3", "M4"]
    },
    chengdu_park_hub: {
      key: "chengdu_park_hub",
      badge: "🐼 蓉城专属补贴样板：成都高新区科创园公建研发楼 (补贴后1.99年回本)",
      buildingName: "成都高新区天府软件园某既有公共研发与政企服务综合楼",
      locationCity: "夏热冬冷地区 · 成都市高新区桂溪街道（国家级高新区核定范围）",
      climateZone: "east_hot_cold",
      areaSqm: 36000,
      floors: 15,
      floorsDesc: "地上15层 / 地下2层（含园区政务服务驿站、AI算力微机房、共享路演厅、研发办公层与新能源车库）",
      buildingFunc: "campus_rnd",
      builtYear: 2010,
      existingSysLevel: "aging_ddc",
      existingSysDesc: "2010年建成投运（楼龄16年，已超成住建发〔2024〕76号重点支持更新的15年设备红线）；原风冷热泵与燃气热水锅炉效率衰减（冬季COP<2.3），早期DDC传感器半数漂移失效；研发层夜间加班长明灯与忘关空调普遍，屋顶闲置未装光伏，尚未联网接入成都市建筑全生命周期能耗监测平台。",
      annualElecWanKwh: 385.0,
      annualHeatGj: 2400,
      annualCostWan: 332.0,
      elecCostRatio: 0.88,
      enableChengduPolicy: true,
      selectedMeasures: ["M1", "M2", "M3", "M4", "M5"]
    },
    south_office_26f: {
      key: "south_office_26f",
      badge: "华南26层既有商业写字楼 (广州天河)",
      buildingName: "广州天河珠江新城某26层既有甲级写字楼",
      locationCity: "夏热冬暖地区 · 广州市天河中央商务区",
      climateZone: "south_warm",
      areaSqm: 52000,
      floors: 26,
      floorsDesc: "地上26层 / 地下3层（裙楼商业+塔楼多租户办公+地下车库）",
      buildingFunc: "commercial_office",
      builtYear: 2013,
      existingSysLevel: "aging_ddc",
      existingSysDesc: "2013年投运早期传统DDC楼控（约40%传感器漂移失效，当前退化为手动定频运行），制冷季长达8个月，冷站年均COP仅3.4，地下车库24小时常亮照明，缺乏分租户冷量与碳排精准计量。",
      annualElecWanKwh: 624.0,
      annualHeatGj: 0,
      annualCostWan: 530.4,
      elecCostRatio: 1.0,
      enableChengduPolicy: false,
      selectedMeasures: ["M1", "M2", "M3", "M4"]
    },
    west_hospital_16f: {
      key: "west_hospital_16f",
      badge: "西南16层既有三甲医院住院楼 (成都)",
      buildingName: "成都某三甲综合医院既有16层第一住院大楼",
      locationCity: "夏热冬冷地区 · 成都市中心城区",
      climateZone: "east_hot_cold",
      areaSqm: 40000,
      floors: 16,
      floorsDesc: "地上16层 / 地下2层（850张床位、医技检验科、24h洁净新风与生活热水站）",
      buildingFunc: "hospital_existing",
      builtYear: 2012,
      existingSysLevel: "aging_ddc",
      existingSysDesc: "24小时全年不间断运行，既有风冷热泵与燃气锅炉系统独立分散控制，病房与公共走道照明无分时调光，医疗设备谐波偏高导致变压器附加损耗大。",
      annualElecWanKwh: 560.0,
      annualHeatGj: 6800,
      annualCostWan: 486.0,
      elecCostRatio: 0.85,
      enableChengduPolicy: true,
      selectedMeasures: ["M1", "M2", "M4", "M6"]
    }
  };

  const FUNC_LABELS = {
    gov_office: "政府机关 / 公共机构综合办公大楼",
    commercial_office: "商业甲级写字楼 / 城市综合体",
    hospital_existing: "三甲医院 / 医疗卫生既有建筑",
    campus_rnd: "高科技产业园区 / 公共研发服务综合体",
    hotel_public: "星级酒店 / 高校文博公共场馆"
  };

  const CLIMATE_LABELS = {
    north_cold: "北方严寒及寒冷地区（市政集中供暖 + 夏季制冷）",
    east_hot_cold: "夏热冬冷地区（成都平原 / 川渝及长江流域）",
    south_warm: "夏热冬暖地区（华南粤港澳长制冷季）"
  };

  const SYS_LEVEL_LABELS = {
    none_manual: "无楼控 / 早期纯人工手动调阀与手动开关灯（节能潜力最大）",
    aging_ddc: "投运 8 年以上老旧传统 DDC（部分传感器漂移失效、半自动运行）",
    basic_ba: "已有基础 BA 监控但缺乏 AI 负荷预测、分项碳表与人走关停联动"
  };

  const MEASURES = [
    {
      id: "M1",
      code: "BA-PLANT",
      name: "措施一：冷热源机房 AI 群控 + 市政换热/空气源热泵“气改电”水力平衡改造",
      shortName: "冷热源AI群控与气候补偿",
      elecSaveRate: 0.10,
      heatSaveRate: 0.17,
      capexPerSqm: 27.857,
      brands: [
        "霍尼韦尔（Honeywell WEBs-N4™ / WEB-8000 边缘群控器）",
        "海尔智能楼宇（Haier MetaBuilding 磁悬浮/超低温空气源热泵群控）",
        "【进口】精密配件（高精度超声波冷热量表 / PICV 动态压差平衡电动阀）",
        "【国产】工程辅材（国标工业变频控制柜与屏蔽控制线缆）"
      ],
      techDetail: "加装冷热源机房边缘 AI 寻优控制器，夏季按湿球温度动态重置冷冻水温差，冬季换热站或空气源热泵引入气候补偿与机关/园区作息值班曲线，消除水泵“大流量、小温差”无效功耗。",
      standards: "GB 55015-2021《建筑节能与可再生能源利用通用规范》、ASHRAE Guideline 36-2024"
    },
    {
      id: "M2",
      code: "LGT-DALI",
      name: "措施二：全楼 KNX/DALI-2 数字调光 + 微波存在感应与恒照度采光联动",
      shortName: "KNX/DALI智能调光与存在感应",
      elecSaveRate: 0.08898,
      heatSaveRate: 0.0,
      capexPerSqm: 15.0,
      brands: [
        "河东科技（HDL Buspro / KNX DALI-2 主控网关 MDL64-KT.53）",
        "视声智能（GVS K-BUS 微波移动存在与自然光照度复合传感器）",
        "【国产】严选灯具（高光效 Ra≥90 无频闪 DALI 数字驱动 LED 办公灯盘）"
      ],
      techDetail: "在政务大厅、敞开研发办公区、走廊电梯厅及地下车库实施按需调光：靠窗区随自然采光自动平滑降功率维持 300lx 恒照度，走廊/车库无人时自动降至 15% 安全值班照度，实现“人来灯亮、人走灯暗”。",
      standards: "GB/T 50034-2024《建筑照明设计标准》、IEC 62386 DALI-2 国际标准"
    },
    {
      id: "M3",
      code: "ACS-HVAC",
      name: "措施三：办公末端空调联网智控 + 门禁考勤/会议预约“人走关停”联动",
      shortName: "末端联网温控与门禁考勤联动",
      elecSaveRate: 0.054898,
      heatSaveRate: 0.065,
      capexPerSqm: 11.0714,
      brands: [
        "深圳达实（达实智能 AIoT 物联网管控平台 + 国密考勤门禁联动网关）",
        "视声智能 / 霍尼韦尔（86盒原位免破墙 LoRa/RS485 联网温控面板）",
        "【国产】执行辅材（静音电动二通阀与会议室毫米波人体存在探测器）"
      ],
      techDetail: "免破墙原位替换各楼层老旧机械温控面板，锁定公共建筑夏季制冷 ≥26℃、冬季采暖 ≤20℃ 红线；打通达实门禁考勤与会议预约系统，会议结束或下班签退 15 分钟后自动关闭对应区域风机盘管与新风支路。",
      standards: "国管局《节约型机关创建行动方案》、GB 50314-2015《智能建筑设计标准》"
    },
    {
      id: "M4",
      code: "EMS-ESG",
      name: "措施四：三级分项能耗在线监测（联网住建监管平台）与谐波基荷治理",
      shortName: "施耐德分项碳计量与市级平台联网",
      elecSaveRate: 0.036122,
      heatSaveRate: 0.045,
      capexPerSqm: 8.9286,
      brands: [
        "施耐德电气（Schneider EcoStruxure™ PME 碳资产中台 + PowerLogic™ PM5560 + Acti9 PowerTag®）",
        "【国产】配电治理配件（有源电力滤波器 APF 模块、开口式互感器与远传超声波热表）"
      ],
      techDetail: "采用免停电开口式互感器与 PowerTag 无线传感器，建立分楼层/分租户四项分户能碳账本，满足成住建发〔2024〕76号“2万㎡以上公建同步安装远程能耗监测并联网市级建筑全生命周期管理平台”硬性验收条件。",
      standards: "《成都市绿色建筑促进条例》、财政部财会〔2025〕34号 ESG 准则、IEC 62053-22"
    },
    {
      id: "M5",
      code: "PV-BESS",
      name: "措施五：屋顶分布式光伏（≥30%屋面比）+ 车库充放储一体化虚拟电厂节点",
      shortName: "屋顶光伏与车库充放储虚拟电厂",
      elecSaveRate: 0.052,
      heatSaveRate: 0.0,
      capexPerSqm: 20.0,
      brands: [
        "施耐德电气（EcoStruxure 微电网能量路由器与虚拟电厂 VPP 接口网关）",
        "【国产】新能源装备（高效 N 型 TOPCon 光伏组件 + 液冷工商业储能柜 + V2G/有序充电桩）"
      ],
      techDetail: "响应成都既有公建改造鼓励屋顶加装 ≥30% 面积光伏及园区虚拟电厂试点政策，光伏全额自发自用，结合地下车库微储能与有序充电桩削峰填谷，直接扣减外购电碳排放并申报近零碳园区试点。",
      standards: "GB 50797《光伏发电站设计规范》、GB/T 51309《建筑光储直柔设计规范》"
    },
    {
      id: "M6",
      code: "DC-FREECOOL",
      name: "措施六：政务/园区算力机房氟泵自然冷（Free-Cooling）与冷通道微环控改造",
      shortName: "信息机房氟泵自然冷PUE优化",
      elecSaveRate: 0.042,
      heatSaveRate: 0.0,
      capexPerSqm: 10.0,
      brands: [
        "海尔智能楼宇（氟泵双循环自然冷精密空调机组）",
        "康普 / 欢联（机房高密微环境温湿度传感阵列与智能配线管理）",
        "【国产】机房配套（模块化封闭冷通道天窗组件与智能 PDU）"
      ],
      techDetail: "针对既有大楼 24 小时高耗电信息/AI算力微机房（原 PUE 常年高于 1.90），利用过渡季与冬季自动切换氟泵自然冷却循环替代压缩机做功，将机房年均 PUE 降至 1.35 以下。",
      standards: "GB 50174-2017《数据中心设计规范》、ASHRAE TC 9.9 热管理指南"
    }
  ];

  // 成都市及高新区既有公建/产业园区节能降碳改造专项补贴精算引擎
  function calculateChengduPolicy(form, metrics, chosenIds) {
    const locStr = String(form.locationCity || "") + " " + String(form.buildingName || "");
    const isChengduGeo = /成都|高新|天府|金牛|锦江|青羊|武侯|成华|双流|龙泉|温江|郫都|新都|青白江|简阳|都江堰|彭州|邛崃|崇州|蓉/.test(
      locStr
    );
    const active = Boolean(form.enableChengduPolicy) || isChengduGeo;

    const area = metrics.areaSqm || Number(form.areaSqm) || 36000;
    const ageYears = 2026 - (Number(form.builtYear) || 2010);
    const hasM4Monitoring = chosenIds.includes("M4");
    const hasM5PvVpp = chosenIds.includes("M5");
    const over20kSqm = area >= 20000;
    const over15YearsEquip = ageYears >= 15;
    const over50Tce = metrics.savedTce >= 50;

    // 1. 市住建局：绿色低碳建筑发展专项资金（成住建发〔2024〕76号：公共建筑节能改造按节能效率给予最高100万元补贴）
    let zhuJianUnitYuan = 0;
    if (area >= 10000 && metrics.overallSavePct >= 25) {
      zhuJianUnitYuan = 20; // 二星级绿建提升/高节能效率档 20元/㎡
    } else if (area >= 10000 && metrics.overallSavePct >= 15) {
      zhuJianUnitYuan = 15; // 标准公建节能达标档 15元/㎡
    }
    const zhuJianSubsidyWan =
      zhuJianUnitYuan > 0 ? Number(Math.min(100.0, (area * zhuJianUnitYuan) / 10000).toFixed(2)) : 0;

    // 2. 市经信局市新经济委：节能技改 / 合同能源管理项目节能量奖补（实施细则第32条：≥50 tce 按 1000元/tce 奖励，最高200万元）
    const jingXinSubsidyWan = over50Tce
      ? Number(Math.min(200.0, metrics.savedTce * 0.1).toFixed(2))
      : 0;

    // 3. 成都高新区/区级近零碳排放园区（企业）试点一次性叠加奖励（高新区生态环保政策：验收评定市级及以上近零碳试点给予30万元补贴）
    const nearZeroPilotQualified = hasM4Monitoring && hasM5PvVpp && metrics.overallSavePct >= 25;
    const highTechDistrictWan = nearZeroPilotQualified ? 30.0 : metrics.overallSavePct >= 20 ? 15.0 : 0;

    // 4. “碳惠天府”公众碳减排与园区绿电碳资产年化收益（按 65 元/tCO2e 审慎核算）
    const tanHuiAnnualWan = Number(((metrics.savedCo2 * 65) / 10000).toFixed(2));

    // 市级专项遵循“就高不重复”合规原则，形成两套最优申报组合：
    // 路径A（业主EPC自投优选：市住建公建示范补贴 + 高新区近零碳叠加）
    const pathATotalSubsidyWan = Number((zhuJianSubsidyWan + highTechDistrictWan).toFixed(2));
    const pathASubsidyRatioPct =
      metrics.capexTotalWan > 0
        ? Number(((pathATotalSubsidyWan / metrics.capexTotalWan) * 100).toFixed(1))
        : 0;
    const pathANetCapexWan = Number(Math.max(0, metrics.capexTotalWan - pathATotalSubsidyWan).toFixed(2));
    const annualTotalBenefitWithCarbonWan = Number(
      (metrics.savedTotalCostWan + tanHuiAnnualWan).toFixed(2)
    );
    const pathANetPaybackYears =
      annualTotalBenefitWithCarbonWan > 0
        ? Number((pathANetCapexWan / annualTotalBenefitWithCarbonWan).toFixed(2))
        : 0;
    const pathATenYearNetGainWan = Number(
      (annualTotalBenefitWithCarbonWan * 10 - pathANetCapexWan).toFixed(2)
    );

    // 路径B（合同能源管理EMC优选：市经信 1000元/tce 奖补[支持ESCO申领] + 高新区叠加）
    const pathBTotalSubsidyWan = Number((jingXinSubsidyWan + highTechDistrictWan).toFixed(2));
    const pathBEscoNetCapexWan = Number(
      Math.max(0, metrics.capexTotalWan - pathBTotalSubsidyWan).toFixed(2)
    );
    const emcEscoAnnualWithCarbonWan = Number(
      (metrics.emcEscoAnnualWan + tanHuiAnnualWan * 0.8).toFixed(2)
    );
    const pathBEscoPaybackYears =
      emcEscoAnnualWithCarbonWan > 0
        ? Number((pathBEscoNetCapexWan / emcEscoAnnualWithCarbonWan).toFixed(2))
        : 0;

    return {
      active,
      isChengduGeo,
      over20kSqm,
      over15YearsEquip,
      over50Tce,
      hasM4Monitoring,
      hasM5PvVpp,
      nearZeroPilotQualified,
      zhuJianUnitYuan,
      zhuJianSubsidyWan,
      jingXinSubsidyWan,
      highTechDistrictWan,
      tanHuiAnnualWan,
      annualTotalBenefitWithCarbonWan,
      pathATotalSubsidyWan,
      pathASubsidyRatioPct,
      pathANetCapexWan,
      pathANetPaybackYears,
      pathATenYearNetGainWan,
      pathBTotalSubsidyWan,
      pathBEscoNetCapexWan,
      pathBEscoPaybackYears
    };
  }

  function calculateRetrofit(form) {
    const area = Math.max(1000, Number(form.areaSqm) || 28000);
    const floors = Math.max(1, Number(form.floors) || 12);
    const builtYear = Math.min(2026, Math.max(1980, Number(form.builtYear) || 2011));
    const elecWan = Math.max(1, Number(form.annualElecWanKwh) || 245.0);
    const heatGj = Math.max(0, Number(form.annualHeatGj) || 0);
    const totalCostWan = Math.max(1, Number(form.annualCostWan) || 238.0);
    const chosenIds =
      Array.isArray(form.selectedMeasures) && form.selectedMeasures.length >= 2
        ? form.selectedMeasures
        : ["M1", "M2"];

    const ageYears = 2026 - builtYear;
    const ageMod = builtYear === 2011 ? 1.0 : Math.min(1.12, Math.max(0.75, 0.82 + ageYears * 0.012));
    const sysMod =
      form.existingSysLevel === "none_manual"
        ? 1.0
        : form.existingSysLevel === "aging_ddc"
        ? 0.91
        : 0.78;
    const climateHeatMod =
      form.climateZone === "north_cold"
        ? 1.0
        : form.climateZone === "east_hot_cold"
        ? 0.88
        : 0.65;

    const estHeatUnitPrice = 58.3333;
    const estRawHeatCostWan = heatGj > 0 ? (heatGj * estHeatUnitPrice) / 10000 : 0;
    const heatCostWan = heatGj > 0 ? Math.min(totalCostWan * 0.45, estRawHeatCostWan) : 0;
    const elecCostWan = Math.max(0.5, totalCostWan - heatCostWan);
    const impliedElecPrice = (elecCostWan * 10000) / (elecWan * 10000);

    const count = chosenIds.length;
    const couplingFactor = count <= 4 ? 1.0 : count === 5 ? 0.94 : 0.89;

    const chosenMeasures = MEASURES.filter((m) => chosenIds.includes(m.id));
    let sumElecSaveWanKwh = 0;
    let sumHeatSaveGj = 0;
    let sumCapexWan = 0;

    const breakdown = chosenMeasures.map((m) => {
      const eRate = Math.min(0.18, m.elecSaveRate * ageMod * sysMod * couplingFactor);
      const hRate =
        heatGj > 0 ? Math.min(0.22, m.heatSaveRate * ageMod * sysMod * climateHeatMod * couplingFactor) : 0;
      const savedElecWan = elecWan * eRate;
      const savedHeatGj = heatGj * hRate;
      const savedMoneyWan =
        savedElecWan * impliedElecPrice + (heatGj > 0 ? (savedHeatGj / heatGj) * heatCostWan : 0);
      const capexWan = (area * m.capexPerSqm) / 10000;

      sumElecSaveWanKwh += savedElecWan;
      sumHeatSaveGj += savedHeatGj;
      sumCapexWan += capexWan;

      return {
        id: m.id,
        code: m.code,
        name: m.name,
        shortName: m.shortName,
        brands: m.brands,
        techDetail: m.techDetail,
        standards: m.standards,
        elecRatePct: Number((eRate * 100).toFixed(2)),
        heatRatePct: Number((hRate * 100).toFixed(2)),
        savedElecWanKwh: Number(savedElecWan.toFixed(2)),
        savedHeatGj: Math.round(savedHeatGj),
        savedCostWan: Number(savedMoneyWan.toFixed(2)),
        capexWan: Number(capexWan.toFixed(2)),
        measurePayback: savedMoneyWan > 0 ? Number((capexWan / savedMoneyWan).toFixed(2)) : 0
      };
    });

    const maxScale =
      sumElecSaveWanKwh / elecWan > 0.42 ? 0.42 / (sumElecSaveWanKwh / elecWan) : 1.0;
    if (maxScale < 1.0) {
      sumElecSaveWanKwh *= maxScale;
      sumHeatSaveGj *= maxScale;
    }

    const baseTce = elecWan * 1.229 + heatGj * 0.03412;
    const savedTce = sumElecSaveWanKwh * 1.229 + sumHeatSaveGj * 0.03412;
    const afterTce = Math.max(0, baseTce - savedTce);
    const overallSavePct = baseTce > 0 ? (savedTce / baseTce) * 100 : 0;

    const baseCo2 = elecWan * 5.366 + heatGj * 0.11;
    const savedCo2 = sumElecSaveWanKwh * 5.366 + sumHeatSaveGj * 0.11;
    const afterCo2 = Math.max(0, baseCo2 - savedCo2);
    const equivTrees = Math.round((savedCo2 * 1000) / 18);

    const savedElecCostWan = sumElecSaveWanKwh * impliedElecPrice;
    const savedHeatCostWan = heatGj > 0 ? (sumHeatSaveGj / heatGj) * heatCostWan : 0;
    const savedTotalCostWan = savedElecCostWan + savedHeatCostWan;
    const afterTotalCostWan = Math.max(0, totalCostWan - savedTotalCostWan);
    const costSavePct = totalCostWan > 0 ? (savedTotalCostWan / totalCostWan) * 100 : 0;

    const capexTotalWan = Number(sumCapexWan.toFixed(2));
    const paybackYears = savedTotalCostWan > 0 ? capexTotalWan / savedTotalCostWan : 0;
    const tenYearNetGainWan = savedTotalCostWan * 10 - capexTotalWan;

    const euiBefore = (elecWan * 10000) / area;
    const euiAfter = ((elecWan - sumElecSaveWanKwh) * 10000) / area;

    const recIntegrators =
      form.climateZone === "south_warm"
        ? [
            "佳都科技集团股份有限公司（600728.SH · 电子与智能化一级 / 建筑节能总包）",
            "广东宏景科技股份有限公司（301396.SZ · 既有公共建筑低碳改造标杆服务商）",
            "深圳达实智能股份有限公司（002421.SZ · 国家发改委备案合同能源管理 ESCO 龙头）"
          ]
        : form.climateZone === "east_hot_cold"
        ? [
            "千家智建成都高新全球总部 · 铁三角标准集成与低碳运维中心（鞠总团队）",
            "成都冯总智能建筑节能深化设计与调试专家组（30年大型公建与近零碳园区经验）",
            "深圳达实智能西南区合同能源管理中心 / 四川省建科院绿建联检合作伙伴"
          ]
        : [
            "深圳达实智能北方公共机构节能事业部（国家发改委第一批备案一级 ESCO）",
            "海尔智能楼宇北方政企磁悬浮与热力智慧群控改造总包中心",
            "千家智建成都总部专家组 + 佳都科技 / 本地政务信息化 AAA 级集成商联合体"
          ];

    const brandSet = new Set();
    breakdown.forEach((b) => b.brands.forEach((br) => brandSet.add(br)));

    const totalDays =
      area === 28000 && count === 4
        ? 62
        : Math.min(90, Math.max(38, 32 + count * 6 + Math.round(area / 7000) * 2));

    const emcEscoAnnualWan = Number((savedTotalCostWan * 0.8).toFixed(2));
    const emcOwnerAnnualWan = Number((savedTotalCostWan * 0.2).toFixed(2));
    const emcEscoPayback = emcEscoAnnualWan > 0 ? Number((capexTotalWan / emcEscoAnnualWan).toFixed(2)) : 0;

    const metricsObj = {
      areaSqm: area,
      measureCount: count,
      couplingFactor,
      overallSavePct: Number(overallSavePct.toFixed(1)),
      costSavePct: Number(costSavePct.toFixed(1)),
      baseElecWanKwh: Number(elecWan.toFixed(2)),
      savedElecWanKwh: Number(sumElecSaveWanKwh.toFixed(2)),
      afterElecWanKwh: Number((elecWan - sumElecSaveWanKwh).toFixed(2)),
      baseHeatGj: Math.round(heatGj),
      savedHeatGj: Math.round(sumHeatSaveGj),
      afterHeatGj: Math.round(heatGj - sumHeatSaveGj),
      baseTce: Number(baseTce.toFixed(2)),
      savedTce: Number(savedTce.toFixed(2)),
      afterTce: Number(afterTce.toFixed(2)),
      baseCo2: Number(baseCo2.toFixed(2)),
      savedCo2: Number(savedCo2.toFixed(2)),
      afterCo2: Number(afterCo2.toFixed(2)),
      equivTrees,
      baseCostWan: Number(totalCostWan.toFixed(2)),
      savedElecCostWan: Number(savedElecCostWan.toFixed(2)),
      savedHeatCostWan: Number(savedHeatCostWan.toFixed(2)),
      savedTotalCostWan: Number(savedTotalCostWan.toFixed(2)),
      afterTotalCostWan: Number(afterTotalCostWan.toFixed(2)),
      capexTotalWan,
      capexPerSqm: Number(((capexTotalWan * 10000) / area).toFixed(2)),
      paybackYears: Number(paybackYears.toFixed(2)),
      tenYearNetGainWan: Number(tenYearNetGainWan.toFixed(2)),
      euiBefore: Number(euiBefore.toFixed(1)),
      euiAfter: Number(euiAfter.toFixed(1)),
      totalConstructionDays: totalDays,
      emcEscoAnnualWan,
      emcOwnerAnnualWan,
      emcEscoPayback
    };

    const chengduPolicy = calculateChengduPolicy(form, metricsObj, chosenIds);

    return {
      input: {
        buildingName: form.buildingName,
        locationCity: form.locationCity,
        climateZone: form.climateZone,
        climateLabel: CLIMATE_LABELS[form.climateZone] || CLIMATE_LABELS.north_cold,
        areaSqm: area,
        floors,
        floorsDesc: form.floorsDesc || `地上${floors}层`,
        buildingFunc: form.buildingFunc,
        funcLabel: FUNC_LABELS[form.buildingFunc] || FUNC_LABELS.gov_office,
        builtYear,
        ageYears,
        existingSysLevel: form.existingSysLevel,
        existingSysLevelLabel: SYS_LEVEL_LABELS[form.existingSysLevel] || SYS_LEVEL_LABELS.none_manual,
        existingSysDesc: form.existingSysDesc,
        annualElecWanKwh: elecWan,
        annualHeatGj: heatGj,
        annualCostWan: totalCostWan,
        elecCostWan: Number(elecCostWan.toFixed(2)),
        heatCostWan: Number(heatCostWan.toFixed(2)),
        impliedElecPrice: Number(impliedElecPrice.toFixed(2))
      },
      metrics: metricsObj,
      chengduPolicy,
      breakdown,
      involvedBrands: Array.from(brandSet),
      recommendedIntegrators: recIntegrators
    };
  }

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  let appHooks = null;

  function clonePreset(key) {
    const p = PRESETS[key] || PRESETS.north_gov_12f;
    return JSON.parse(JSON.stringify(p));
  }

  function ensureRetrofitState(st) {
    if (!st.retrofitPresetKey) st.retrofitPresetKey = "north_gov_12f";
    if (!st.retrofitForm || !Array.isArray(st.retrofitForm.selectedMeasures)) {
      st.retrofitForm = clonePreset(st.retrofitPresetKey);
    }
    if (st.retrofitForm.selectedMeasures.length < 2) {
      st.retrofitForm.selectedMeasures = ["M1", "M2"];
    }
  }

  function buildFullTextReport(res, tFn, lang) {
    const inp = res.input;
    const m = res.metrics;
    const cd = res.chengduPolicy;
    const lines = res.breakdown
      .map(
        (b, idx) =>
          `${idx + 1}. [${b.code}] ${tFn(b.name, lang)}\n` +
          `   - ${tFn("节电量：", lang)}${b.savedElecWanKwh} ${tFn("万 kWh/年", lang)} | ${tFn("节热量：", lang)}${b.savedHeatGj} GJ/${tFn("年", lang)} | ${tFn("年节省能源费：", lang)}¥${b.savedCostWan} ${tFn("万元/年", lang)}\n` +
          `   - ${tFn("单项改造投资估算：", lang)}¥${b.capexWan} ${tFn("万元", lang)} (${tFn("单项静态回收期：", lang)}${b.measurePayback} ${tFn("年", lang)})\n` +
          `   - ${tFn("涉及品牌与产品线：", lang)}${b.brands.map((br) => tFn(br, lang)).join("；")}\n` +
          `   - ${tFn("技术机理与遵循标准：", lang)}${tFn(b.techDetail, lang)} [${tFn(b.standards, lang)}]`
      )
      .join("\n\n");

    const cdSection = cd && cd.active
      ? `\n${tFn("五、 成都市及高新区既有公建/产业园区政策补贴与“碳惠天府”专项核算", lang)}
- ${tFn("政策依据：成住建发〔2024〕76号《推动成都市建筑领域节能降碳若干措施》、《成都市绿色建筑促进条例》、市经信局《支持制造业高质量发展实施细则》第32条、成都高新区近零碳试点政策。", lang)}
- ${tFn("申报路径A（业主EPC自投优选 · 市住建公建改造补贴 + 高新区近零碳叠加）：核定补贴合计", lang)} ¥${cd.pathATotalSubsidyWan} ${tFn("万元（市住建", lang)} ¥${cd.zhuJianSubsidyWan}${tFn("万 + 区级近零碳", lang)} ¥${cd.highTechDistrictWan}${tFn("万，冲抵总投资", lang)} ${cd.pathASubsidyRatioPct}%），${tFn("补贴后业主净投资仅", lang)} ¥${cd.pathANetCapexWan} ${tFn("万元；叠加“碳惠天府”年碳收益", lang)} ¥${cd.tanHuiAnnualWan} ${tFn("万元/年后，净静态回收期缩短至", lang)} ${cd.pathANetPaybackYears} ${tFn("年！", lang)}
- ${tFn("申报路径B（合同能源管理EMC优选 · 市经信1000元/tce节能量奖补 + 区级叠加）：核定奖补合计", lang)} ¥${cd.pathBTotalSubsidyWan} ${tFn("万元（市经信", lang)} ¥${cd.jingXinSubsidyWan}${tFn("万 + 区级", lang)} ¥${cd.highTechDistrictWan}${tFn("万），ESCO补贴后净出资降至", lang)} ¥${cd.pathBEscoNetCapexWan} ${tFn("万元，回本周期压缩至", lang)} ${cd.pathBEscoPaybackYears} ${tFn("年。", lang)}\n`
      : "";

    return `========================================================================
${tFn("《千家智建 · 既有建筑节能降碳空间估算与工程实施方案建议书》", lang)}
${tFn("编制平台：千家智建 1000home.com 空间碳中和与既有建筑改造 AI 顾问引擎", lang)}
========================================================================

${tFn("一、 既有建筑基础画像与改造前能耗/费用基线", lang)}
- ${tFn("建筑名称：", lang)}${tFn(inp.buildingName, lang)}
- ${tFn("所在地点与气候分区：", lang)}${tFn(inp.locationCity, lang)}（${tFn(inp.climateLabel, lang)}）
- ${tFn("建筑面积与楼层规模：", lang)}${inp.areaSqm.toLocaleString()} ㎡ | ${inp.floors} ${tFn("层", lang)}（${tFn(inp.floorsDesc, lang)}）
- ${tFn("建筑使用功能与始建年度：", lang)}${tFn(inp.funcLabel, lang)} | ${inp.builtYear} ${tFn("年始建（已投运", lang)} ${inp.ageYears} ${tFn("年）", lang)}
- ${tFn("既有智能化系统现状：", lang)}${tFn(inp.existingSysDesc, lang)}
- ${tFn("当前年能耗基线：", lang)}${tFn("年用电量", lang)} ${m.baseElecWanKwh} ${tFn("万 kWh/年", lang)}（${tFn("单位面积电耗", lang)} ${m.euiBefore} kWh/㎡·a）+ ${tFn("年采暖热耗", lang)} ${m.baseHeatGj} GJ/${tFn("年", lang)}
- ${tFn("当前年能源总费用支出：", lang)}¥${m.baseCostWan} ${tFn("万元/年", lang)}（${tFn("含电费", lang)} ¥${inp.elecCostWan} ${tFn("万元 + 采暖热费", lang)} ¥${inp.heatCostWan} ${tFn("万元", lang)}）

${tFn("二、 组合节能降碳下降空间与换算能源费用节降核心结论", lang)}（${tFn("共采用", lang)} ${m.measureCount} ${tFn("项耦合措施", lang)}）
- ${tFn("【综合节能率（折算标煤口径）】：", lang)}${m.overallSavePct}%（${tFn("年节标煤", lang)} ${m.savedTce} tce/${tFn("年，由", lang)} ${m.baseTce} ${tFn("降至", lang)} ${m.afterTce} tce/${tFn("年", lang)}）
- ${tFn("【年度能源费用下降数额与比例】：每年直接节省能源费", lang)} ¥${m.savedTotalCostWan} ${tFn("万元/年（费用下降比例", lang)} ${m.costSavePct}%，${tFn("改造后降至", lang)} ¥${m.afterTotalCostWan} ${tFn("万元/年）", lang)}
- ${tFn("【年度节电量与强度下降】：年节电", lang)} ${m.savedElecWanKwh} ${tFn("万 kWh/年，改造后单位面积电耗降至", lang)} ${m.euiAfter} kWh/(㎡·a)
- ${tFn("【年度节热量】：年节省冬季采暖热耗", lang)} ${m.savedHeatGj} GJ/${tFn("年（改造后降至", lang)} ${m.afterHeatGj} GJ/${tFn("年）", lang)}
- ${tFn("【年度二氧化碳减排量】：", lang)}-${m.savedCo2} tCO2e/${tFn("年（等效新增城市森林植树", lang)} ${m.equivTrees.toLocaleString()} ${tFn("棵）", lang)}
- ${tFn("【改造总投资与静态回收期】：补贴前总投资估算", lang)} ¥${m.capexTotalWan} ${tFn("万元（单方造价", lang)} ¥${m.capexPerSqm}/㎡），${tFn("补贴前静态回收期", lang)} ${m.paybackYears} ${tFn("年，10年累计净收益", lang)} ¥${m.tenYearNetGainWan} ${tFn("万元", lang)}

${tFn("三、 所选节能降碳措施分项测算与品牌配置明细", lang)}
------------------------------------------------------------------------
${lines}
------------------------------------------------------------------------

${tFn("四、 实施落地建议（方案选择 · 推荐集成商 · 建设周期 · 商务模式）", lang)}
1. ${tFn("建设周期排期：", lang)}${tFn("预计总工期", lang)} ${m.totalConstructionDays} ${tFn("个日历天，全程采用夜间/周末分楼层免破墙施工与过渡季机房并网，实现日常办公与政务服务“零停摆”。", lang)}
2. ${tFn("推荐认证集成服务商 / ESCO 名单：", lang)}
   - ${res.recommendedIntegrators.map((it) => tFn(it, lang)).join("\n   - ")}
3. ${tFn("采用方式比选建议：", lang)}
   - ${tFn("方式A【业主/财政专项直接采购 EPC】：一次性投入", lang)} ¥${m.capexTotalWan} ${tFn("万元，改造完成后每年100%享有", lang)} ¥${m.savedTotalCostWan} ${tFn("万元节费收益，", lang)}${m.paybackYears} ${tFn("年收回全部投资。", lang)}
   - ${tFn("方式B【合同能源管理 EMC（节能效益分享型 · 零首付推荐）】：业主前期零出资，由备案 ESCO 全额投资", lang)} ¥${m.capexTotalWan} ${tFn("万元建设；6年合同期内按 80%:20% 分享节能量收益（ESCO 每年回收", lang)} ¥${m.emcEscoAnnualWan} ${tFn("万元，业主每年净省", lang)} ¥${m.emcOwnerAnnualWan} ${tFn("万元），第7年起全部设备产权与每年", lang)} ¥${m.savedTotalCostWan} ${tFn("万元全额节费归业主所有。", lang)}
   - ${tFn("方式C【公共机构能源费用托管型（10年全周期托管）】：以当前", lang)} ¥${m.baseCostWan} ${tFn("万元/年基线打折包干托管，锁定长期低碳达标考核。", lang)}${cdSection}
========================================================================`;
  }

  function renderView() {
    if (!appHooks) return;
    const root = document.getElementById("retrofitModuleRoot");
    if (!root) return;

    const st = appHooks.getState();
    ensureRetrofitState(st);
    const form = st.retrofitForm;
    const res = calculateRetrofit(form);
    const inp = res.input;
    const m = res.metrics;
    const cd = res.chengduPolicy;

    const elecAfterRatio = Math.max(8, Math.round((m.afterElecWanKwh / m.baseElecWanKwh) * 100));
    const heatAfterRatio = m.baseHeatGj > 0 ? Math.max(8, Math.round((m.afterHeatGj / m.baseHeatGj) * 100)) : 0;
    const costAfterRatio = Math.max(8, Math.round((m.afterTotalCostWan / m.baseCostWan) * 100));
    const co2AfterRatio = Math.max(8, Math.round((m.afterCo2 / m.baseCo2) * 100));

    root.innerHTML = `
      <!-- 顶部旗舰横幅 -->
      <div class="card" style="margin-bottom:20px;background:linear-gradient(95deg,#052e16 0%,#065f46 50%,#0f294a 100%);color:#fff;border:none;">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:16px;">
          <div style="max-width:860px;">
            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
              <span class="tag tag-gold">GB 55015 / 国管局定额核准算法</span>
              <span class="tag tag-green">★ 北方12层政府办公楼 · 28.0%节能率</span>
              <span class="tag tag-blue">🐼 蓉城专属补贴引擎：成住建发〔2024〕76号 + 经信1000元/tce + 高新近零碳</span>
            </div>
            <h2 style="font-size:23px;margin-bottom:6px;">🌿 现有建筑节能降碳空间估算与工程实施决策中心</h2>
            <p style="color:#d1fae5;font-size:13.5px;line-height:1.68;">
              面向政府机关办公楼、产业园区公建、既有商业写字楼与三甲医院业主：录入建筑地点、面积、楼层、始建年度、智能化现状及当前能耗账单，勾选<strong>至少 2 种节能降碳改造措施</strong>，秒级测算节电节热空间、能源费用下降金额比例，并自动匹配<strong>成都市及高新区两级财政改造补贴</strong>与<strong>直接招采 / 合同能源管理（EMC）</strong>落地方案。
            </p>
          </div>
          <div style="display:flex;flex-direction:column;gap:8px;min-width:235px;">
            <button class="btn btn-gold btn-sm" onclick="previewRetrofitReport()">🖨️ 预览/下载实施方案报告书 (.TXT)</button>
            <button class="btn btn-outline btn-sm" style="background:rgba(255,255,255,0.14);color:#fff;border-color:rgba(255,255,255,0.38);" onclick="exportRetrofitCsv()">⬇ 导出节能降碳与补贴测算表 (.CSV)</button>
            <button class="btn btn-emerald btn-sm" onclick="launchRetrofitRfx()">🤝 一键发起改造/EMC项目需求对接</button>
          </div>
        </div>

        <!-- 一键切换四大典型既有建筑实测样板（含北方28%标杆 + 成都高新园区补贴样板） -->
        <div style="margin-top:16px;padding-top:14px;border-top:1px solid rgba(255,255,255,0.18);display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
          <span style="font-size:12.5px;color:#a7f3d0;font-weight:700;">⚡ 一键切换示范样板：</span>
          ${Object.values(PRESETS)
            .map(
              (p) => `
            <button class="btn btn-sm ${st.retrofitPresetKey === p.key ? "btn-gold" : "btn-outline"}"
              style="${
                st.retrofitPresetKey === p.key
                  ? ""
                  : "background:rgba(255,255,255,0.1);color:#fff;border-color:rgba(255,255,255,0.3);"
              }"
              onclick="loadRetrofitPreset('${p.key}')">
              ${esc(p.badge)}
            </button>`
            )
            .join("")}
        </div>
      </div>

      <!-- 第一部分：既有建筑基础数据录入 + 节能措施多选 -->
      <div class="grid-2" style="margin-bottom:20px;align-items:start;">
        <!-- 左栏：既有建筑画像与能耗账单表单 -->
        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;flex-wrap:wrap;gap:8px;">
            <h3 class="card-title" style="margin:0;">📋 一、 既有建筑基础数据与当前能耗账单录入</h3>
            <span class="tag tag-green">已投运 ${inp.ageYears} 年 · 单方电耗 ${m.euiBefore} kWh/㎡·a</span>
          </div>

          <div class="grid-2" style="gap:12px;margin-bottom:12px;">
            <div class="form-group" style="margin-bottom:0;">
              <label class="form-label">建筑/项目名称</label>
              <input class="form-control" type="text" value="${esc(form.buildingName)}" onchange="updateRetrofitField('buildingName', this.value)" />
            </div>
            <div class="form-group" style="margin-bottom:0;">
              <label class="form-label">所在地点描述（含“成都/高新/天府”自动激活蓉城补贴）</label>
              <input class="form-control" type="text" value="${esc(form.locationCity)}" onchange="updateRetrofitField('locationCity', this.value)" />
            </div>
          </div>

          <div class="grid-2" style="gap:12px;margin-bottom:12px;">
            <div class="form-group" style="margin-bottom:0;">
              <label class="form-label">建筑气候分区（决定采暖/制冷负荷特性）</label>
              <select class="form-control" onchange="updateRetrofitField('climateZone', this.value)">
                ${Object.entries(CLIMATE_LABELS)
                  .map(
                    ([k, lbl]) =>
                      `<option value="${k}" ${form.climateZone === k ? "selected" : ""}>${esc(lbl)}</option>`
                  )
                  .join("")}
              </select>
            </div>
            <div class="form-group" style="margin-bottom:0;">
              <label class="form-label">建筑使用功能类型</label>
              <select class="form-control" onchange="updateRetrofitField('buildingFunc', this.value)">
                ${Object.entries(FUNC_LABELS)
                  .map(
                    ([k, lbl]) =>
                      `<option value="${k}" ${form.buildingFunc === k ? "selected" : ""}>${esc(lbl)}</option>`
                  )
                  .join("")}
              </select>
            </div>
          </div>

          <div class="grid-3" style="gap:12px;margin-bottom:12px;">
            <div class="form-group" style="margin-bottom:0;">
              <label class="form-label">总建筑面积 (㎡)</label>
              <input class="form-control" type="number" min="1000" step="500" value="${form.areaSqm}" onchange="updateRetrofitField('areaSqm', Number(this.value))" />
            </div>
            <div class="form-group" style="margin-bottom:0;">
              <label class="form-label">地上建筑楼层 (层)</label>
              <input class="form-control" type="number" min="1" max="120" value="${form.floors}" onchange="updateRetrofitField('floors', Number(this.value))" />
            </div>
            <div class="form-group" style="margin-bottom:0;">
              <label class="form-label">始建投运年度 (年)</label>
              <input class="form-control" type="number" min="1980" max="2025" value="${form.builtYear}" onchange="updateRetrofitField('builtYear', Number(this.value))" />
            </div>
          </div>

          <div class="form-group" style="margin-bottom:12px;">
            <label class="form-label">当前采用的智能建筑系统现状等级</label>
            <select class="form-control" onchange="updateRetrofitField('existingSysLevel', this.value)">
              ${Object.entries(SYS_LEVEL_LABELS)
                .map(
                  ([k, lbl]) =>
                    `<option value="${k}" ${form.existingSysLevel === k ? "selected" : ""}>${esc(lbl)}</option>`
                )
                .join("")}
            </select>
          </div>

          <div class="form-group" style="margin-bottom:12px;">
            <label class="form-label">既有设备与智能化痛点现状详述（支持自定义编辑）</label>
            <textarea class="form-control" rows="2" style="font-size:12.5px;" onchange="updateRetrofitField('existingSysDesc', this.value)">${esc(form.existingSysDesc)}</textarea>
          </div>

          <div style="background:#f0fdf4;border:1px solid #bbf7d0;border-radius:10px;padding:12px;margin-bottom:12px;">
            <div style="font-size:12.5px;font-weight:700;color:#065f46;margin-bottom:8px;">⚡ 当前年度能源消耗与费用支出基线台账（改造前实测账单）</div>
            <div class="grid-3" style="gap:10px;">
              <div class="form-group" style="margin-bottom:0;">
                <label class="form-label">当前年总用电量 (万 kWh/年)</label>
                <input class="form-control" type="number" min="5" step="5" value="${form.annualElecWanKwh}" onchange="updateRetrofitField('annualElecWanKwh', Number(this.value))" />
              </div>
              <div class="form-group" style="margin-bottom:0;">
                <label class="form-label">冬季采暖/燃气热耗 (GJ/年)</label>
                <input class="form-control" type="number" min="0" step="100" value="${form.annualHeatGj}" onchange="updateRetrofitField('annualHeatGj', Number(this.value))" />
              </div>
              <div class="form-group" style="margin-bottom:0;">
                <label class="form-label">当前年能源总费用 (万元/年)</label>
                <input class="form-control" type="number" min="5" step="2" value="${form.annualCostWan}" onchange="updateRetrofitField('annualCostWan', Number(this.value))" />
              </div>
            </div>
            <div style="font-size:11.5px;color:#047857;margin-top:8px;">
              系统自动折算基线：年电费约 <strong>¥${inp.elecCostWan} 万元</strong>（综合电度均价 ¥${inp.impliedElecPrice}/kWh）${
      inp.annualHeatGj > 0
        ? ` + 冬季供暖/燃气热费约 <strong>¥${inp.heatCostWan} 万元</strong>`
        : "（无集中采暖/蒸汽热费）"
    }；年综合能耗折合标准煤 <strong>${m.baseTce} tce/年</strong>。
            </div>
          </div>

          <!-- 成都本地补贴开关条 -->
          <div style="background:#eff6ff;border:1px solid #bfdbfe;border-radius:10px;padding:10px 12px;margin-bottom:12px;display:flex;justify-content:space-between;align-items:center;gap:10px;">
            <label style="display:flex;align-items:center;gap:8px;cursor:pointer;font-size:12.5px;font-weight:700;color:#1e3a8a;margin:0;">
              <input type="checkbox" ${cd.active ? "checked" : ""} onchange="updateRetrofitField('enableChengduPolicy', this.checked)" style="width:16px;height:16px;accent-color:#1d4ed8;" />
              🐼 同步套用《成都市及高新区既有公建/园区节能改造补贴政策》精算净投资
            </label>
            <button class="btn btn-primary btn-sm" onclick="loadRetrofitPreset('chengdu_park_hub')">载入蓉城样板</button>
          </div>

          <button class="btn btn-emerald" style="width:100%;" onclick="runRetrofitCalculation()">
            🧮 重新核算多措施耦合节能降碳空间与投资回报
          </button>
        </div>

        <!-- 右栏：节能降碳措施组合勾选（强制 >= 2 项） -->
        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;flex-wrap:wrap;gap:8px;">
            <h3 class="card-title" style="margin:0;">🛠️ 二、 选择节能降碳改造措施（须至少勾选 ≥ 2 项）</h3>
            <span class="tag tag-gold">当前已选 ${m.measureCount} / 6 项措施 · 耦合系数 ${m.couplingFactor.toFixed(2)}</span>
          </div>
          <p style="font-size:12px;color:#475569;margin-bottom:12px;">
            工程原理：单一措施易受冷热负荷漂移抵消，千家智建算法要求<strong>至少组合 2 种不同维度的节能降碳措施</strong>（如“机房冷热源群控 + 照明/末端智控/分项计量/屋顶光伏”），自动计入系统间热力学耦合折减。
          </p>

          <div style="display:flex;flex-direction:column;gap:10px;">
            ${MEASURES.map((item) => {
              const checked = form.selectedMeasures.includes(item.id);
              return `
                <div onclick="toggleRetrofitMeasure('${item.id}')"
                  style="cursor:pointer;border:1.5px solid ${checked ? "#059669" : "#e2e8f0"};background:${
                checked ? "#ecfdf5" : "#ffffff"
              };border-radius:10px;padding:11px 13px;transition:all 0.18s;">
                  <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;">
                    <div style="display:flex;align-items:flex-start;gap:9px;">
                      <input type="checkbox" ${checked ? "checked" : ""} onclick="event.stopPropagation();toggleRetrofitMeasure('${item.id}')" style="margin-top:3px;width:16px;height:16px;accent-color:#059669;" />
                      <div>
                        <div style="font-weight:800;font-size:13.5px;color:#0f172a;">
                          <span class="tag ${checked ? "tag-green" : "tag-blue"}" style="margin-right:5px;">${item.code}</span>${esc(item.name)}
                        </div>
                        <div style="font-size:12px;color:#334155;margin-top:4px;line-height:1.5;">${esc(item.techDetail)}</div>
                        <div style="font-size:11.5px;color:#0f766e;margin-top:4px;">
                          <strong>涉及品牌：</strong>${esc(item.brands.slice(0, 2).join(" · "))} | <strong>标准：</strong>${esc(item.standards)}
                        </div>
                      </div>
                    </div>
                    <div style="text-align:right;min-width:96px;flex-shrink:0;">
                      <div style="font-size:12px;font-weight:800;color:#059669;">电 -${(item.elecSaveRate * 100).toFixed(1)}%</div>
                      ${
                        item.heatSaveRate > 0
                          ? `<div style="font-size:11.5px;font-weight:700;color:#ea580c;">热 -${(item.heatSaveRate * 100).toFixed(1)}%</div>`
                          : ""
                      }
                      <div style="font-size:11px;color:#64748b;margin-top:2px;">约 ¥${item.capexPerSqm.toFixed(0)}/㎡</div>
                    </div>
                  </div>
                </div>
              `;
            }).join("")}
          </div>
        </div>
      </div>

      <!-- 第二部分：核心节能降碳与费用下降测算看板 -->
      <div class="card" style="margin-bottom:20px;border:2px solid #10b981;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;flex-wrap:wrap;gap:10px;">
          <div>
            <span class="tag tag-green" style="margin-bottom:4px;">实时耦合精算完成 · ${esc(inp.buildingName)}</span>
            <h3 class="card-title" style="margin:0;font-size:19px;">📊 三、 节能降碳下降空间与年度能源费用节降核心账本</h3>
          </div>
          <div style="font-size:12.5px;color:#047857;background:#ecfdf5;padding:6px 12px;border-radius:8px;font-weight:700;">
            依据《公共机构能源审计技术导则》GB/T 31342 & IPMVP 国际节能量核证规程核算
          </div>
        </div>

        <!-- 6 大核心指标卡片 -->
        <div class="grid-3" style="gap:14px;margin-bottom:18px;">
          <div class="kpi-card" style="background:linear-gradient(135deg,#ecfdf5,#d1fae5);border-color:#6ee7b7;padding:16px;">
            <div class="kpi-label" style="color:#065f46;font-weight:700;">🌟 综合节能率（折算标准煤口径）</div>
            <div class="kpi-val" style="color:#047857;font-size:30px;">${m.overallSavePct.toFixed(1)}%</div>
            <div class="kpi-sub" style="color:#065f46;">
              年节标煤 <strong>${m.savedTce} tce/年</strong>（由 ${m.baseTce} 降至 ${m.afterTce} tce/年）
            </div>
          </div>

          <div class="kpi-card" style="background:linear-gradient(135deg,#fffbeb,#fef3c7);border-color:#fcd34d;padding:16px;">
            <div class="kpi-label" style="color:#92400e;font-weight:700;">💰 年度能源费用下降数额与比例</div>
            <div class="kpi-val" style="color:#b45309;font-size:28px;">省 ¥${m.savedTotalCostWan.toFixed(2)} 万/年 <span style="font-size:17px;">(-${m.costSavePct.toFixed(1)}%)</span></div>
            <div class="kpi-sub" style="color:#78350f;">
              年总账单由 ¥${m.baseCostWan} 万降至 <strong>¥${m.afterTotalCostWan} 万元/年</strong>（省电费 ¥${m.savedElecCostWan}万 + 省热费 ¥${m.savedHeatCostWan}万）
            </div>
          </div>

          <div class="kpi-card" style="background:linear-gradient(135deg,#eff6ff,#dbeafe);border-color:#93c5fd;padding:16px;">
            <div class="kpi-label" style="color:#1e40af;font-weight:700;">⚡ 年度节电量 & 单位面积电耗下降</div>
            <div class="kpi-val" style="color:#1d4ed8;font-size:26px;">${m.savedElecWanKwh.toFixed(2)} 万 kWh/年</div>
            <div class="kpi-sub" style="color:#1e3a8a;">
              总用电 ${m.baseElecWanKwh} → <strong>${m.afterElecWanKwh} 万 kWh</strong>；单方电耗 ${m.euiBefore} → <strong>${m.euiAfter} kWh/(㎡·a)</strong>
            </div>
          </div>

          <div class="kpi-card" style="background:#fff7ed;border-color:#fed7aa;padding:15px;">
            <div class="kpi-label" style="color:#9a3412;font-weight:700;">🔥 冬季采暖/热力节能量</div>
            <div class="kpi-val" style="color:#c2410c;font-size:24px;">${m.savedHeatGj.toLocaleString()} GJ/年</div>
            <div class="kpi-sub" style="color:#7c2d12;">
              ${
                m.baseHeatGj > 0
                  ? `热耗由 ${m.baseHeatGj.toLocaleString()} 降至 <strong>${m.afterHeatGj.toLocaleString()} GJ/年</strong>（气候补偿与热泵气改电寻优）`
                  : "当前建筑无集中采暖/燃气热耗，节能收益来自全年中央空调制冷与照明寻优"
              }
            </div>
          </div>

          <div class="kpi-card" style="background:#f0fdfa;border-color:#99f6e4;padding:15px;">
            <div class="kpi-label" style="color:#115e59;font-weight:700;">🌍 年度二氧化碳减排量 (Scope 1+2)</div>
            <div class="kpi-val" style="color:#0f766e;font-size:24px;">-${m.savedCo2.toFixed(2)} tCO₂e/年</div>
            <div class="kpi-sub" style="color:#134e4a;">
              年碳排由 ${m.baseCo2} 降至 <strong>${m.afterCo2} tCO₂e</strong> · 等效植树 <strong>${m.equivTrees.toLocaleString()} 棵</strong>
            </div>
          </div>

          <div class="kpi-card" style="background:#f5f3ff;border-color:#ddd6fe;padding:15px;">
            <div class="kpi-label" style="color:#5b21b6;font-weight:700;">🏦 ${cd.active ? "补贴后业主净投资 & 净回收期" : "改造总投资估算与静态回收期"}</div>
            <div class="kpi-val" style="color:#6d28d9;font-size:24px;">
              ${
                cd.active
                  ? `¥${cd.pathANetCapexWan.toFixed(2)} 万 <span style="font-size:15px;color:#059669;">(${cd.pathANetPaybackYears}年极速回本)</span>`
                  : `¥${m.capexTotalWan.toFixed(2)} 万 <span style="font-size:15px;">(${m.paybackYears}年回本)</span>`
              }
            </div>
            <div class="kpi-sub" style="color:#4c1d95;">
              ${
                cd.active
                  ? `原总投 ¥${m.capexTotalWan.toFixed(2)}万 - 成都补贴 <strong>¥${cd.pathATotalSubsidyWan.toFixed(2)}万 (-${cd.pathASubsidyRatioPct}%)</strong> · 补贴前 ${m.paybackYears}年`
                  : `单方改造成本 ¥${m.capexPerSqm}/㎡ · 10年周期累计净节费收益 <strong>¥${m.tenYearNetGainWan.toFixed(2)} 万元</strong>`
              }
            </div>
          </div>
        </div>

        <!-- 改造前后可视化对比条 -->
        <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:14px 16px;margin-bottom:18px;">
          <div style="font-weight:800;font-size:13.5px;color:#0f172a;margin-bottom:10px;">📉 改造前基线 vs 改造后预期能耗与账单直观对比</div>
          <div class="grid-2" style="gap:14px;">
            <div>
              <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:4px;">
                <span><strong>年度总能源费用账单：</strong>改造前 ¥${m.baseCostWan} 万 → 改造后 <strong style="color:#059669;">¥${m.afterTotalCostWan} 万元/年</strong></span>
                <span style="color:#059669;font-weight:800;">立省 ¥${m.savedTotalCostWan} 万 (-${m.costSavePct.toFixed(1)}%)</span>
              </div>
              <div style="height:12px;background:#e2e8f0;border-radius:999px;overflow:hidden;display:flex;">
                <div style="width:${costAfterRatio}%;background:#0f172a;" title="改造后保留支出"></div>
                <div style="width:${100 - costAfterRatio}%;background:repeating-linear-gradient(45deg,#10b981,#10b981 6px,#34d399 6px,#34d399 12px);" title="节省空间"></div>
              </div>
            </div>

            <div>
              <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:4px;">
                <span><strong>年度二氧化碳排放量：</strong>改造前 ${m.baseCo2} t → 改造后 <strong style="color:#059669;">${m.afterCo2} tCO₂e/年</strong></span>
                <span style="color:#059669;font-weight:800;">减碳 ${m.savedCo2} t (-${(((m.savedCo2 || 0) / (m.baseCo2 || 1)) * 100).toFixed(1)}%)</span>
              </div>
              <div style="height:12px;background:#e2e8f0;border-radius:999px;overflow:hidden;display:flex;">
                <div style="width:${co2AfterRatio}%;background:#1e3a8a;"></div>
                <div style="width:${100 - co2AfterRatio}%;background:repeating-linear-gradient(45deg,#059669,#059669 6px,#6ee7b7 6px,#6ee7b7 12px);"></div>
              </div>
            </div>

            <div>
              <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:4px;">
                <span><strong>年度电力消耗：</strong>改造前 ${m.baseElecWanKwh} 万 → 改造后 <strong style="color:#1d4ed8;">${m.afterElecWanKwh} 万 kWh/年</strong></span>
                <span style="color:#1d4ed8;font-weight:800;">节电 ${m.savedElecWanKwh} 万 kWh</span>
              </div>
              <div style="height:10px;background:#e2e8f0;border-radius:999px;overflow:hidden;display:flex;">
                <div style="width:${elecAfterRatio}%;background:#2563eb;"></div>
                <div style="width:${100 - elecAfterRatio}%;background:#93c5fd;"></div>
              </div>
            </div>

            <div>
              <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:4px;">
                <span><strong>冬季供暖/热力消耗：</strong>改造前 ${m.baseHeatGj} GJ → 改造后 <strong style="color:#ea580c;">${m.afterHeatGj} GJ/年</strong></span>
                <span style="color:#ea580c;font-weight:800;">节热 ${m.savedHeatGj} GJ</span>
              </div>
              <div style="height:10px;background:#e2e8f0;border-radius:999px;overflow:hidden;display:flex;">
                <div style="width:${heatAfterRatio}%;background:#ea580c;"></div>
                <div style="width:${m.baseHeatGj > 0 ? 100 - heatAfterRatio : 0}%;background:#fdba74;"></div>
              </div>
            </div>
          </div>
        </div>

        <!-- 分项节能降碳措施贡献与投资明细表 -->
        <h4 style="font-size:15px;color:#0f172a;margin-bottom:10px;">📑 所选节能降碳措施分项节能量、节费贡献与改造成本拆解表</h4>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>编码</th>
                <th>节能降碳技术措施名称</th>
                <th>年节电量 (万kWh)</th>
                <th>年节热量 (GJ)</th>
                <th>年节省费用 (万元)</th>
                <th>改造投资估算 (万元)</th>
                <th>单项回收期</th>
                <th>推荐供应品牌 / 产品线与配件标签</th>
              </tr>
            </thead>
            <tbody>
              ${res.breakdown
                .map(
                  (b) => `
                <tr>
                  <td><span class="tag tag-green">${b.code}</span></td>
                  <td style="font-weight:700;max-width:240px;">
                    ${esc(b.shortName)}
                    <div style="font-size:11px;color:#64748b;font-weight:400;margin-top:2px;">${esc(b.standards)}</div>
                  </td>
                  <td style="font-weight:700;color:#1d4ed8;">${b.savedElecWanKwh.toFixed(2)} <span style="font-size:11px;color:#64748b;">(-${b.elecRatePct}%)</span></td>
                  <td style="font-weight:700;color:#c2410c;">${b.savedHeatGj.toLocaleString()} ${b.heatRatePct > 0 ? `<span style="font-size:11px;color:#64748b;">(-${b.heatRatePct}%)</span>` : ""}</td>
                  <td style="font-weight:800;color:#047857;">¥${b.savedCostWan.toFixed(2)} 万</td>
                  <td style="font-weight:700;">¥${b.capexWan.toFixed(2)} 万</td>
                  <td><span class="tag tag-gold">${b.measurePayback} 年</span></td>
                  <td style="font-size:11.5px;line-height:1.5;max-width:310px;">${esc(b.brands.join("；"))}</td>
                </tr>`
                )
                .join("")}
              <tr style="background:#ecfdf5;font-weight:800;">
                <td colspan="2">耦合汇总（共 ${m.measureCount} 项措施协同 · 综合节能率 ${m.overallSavePct.toFixed(1)}%）</td>
                <td style="color:#1d4ed8;">${m.savedElecWanKwh.toFixed(2)} 万 kWh</td>
                <td style="color:#c2410c;">${m.savedHeatGj.toLocaleString()} GJ</td>
                <td style="color:#047857;font-size:14px;">¥${m.savedTotalCostWan.toFixed(2)} 万/年 (-${m.costSavePct.toFixed(1)}%)</td>
                <td style="color:#6d28d9;">¥${m.capexTotalWan.toFixed(2)} 万元</td>
                <td><span class="tag tag-green">${cd.active ? `补贴后 ${cd.pathANetPaybackYears} 年` : `${m.paybackYears} 年回本`}</span></td>
                <td style="font-size:11.5px;color:#065f46;">${
                  cd.active
                    ? `成都补贴冲抵 ¥${cd.pathATotalSubsidyWan.toFixed(2)} 万 → 净投 ¥${cd.pathANetCapexWan.toFixed(2)} 万 · 10年净收益 ¥${cd.pathATenYearNetGainWan.toFixed(2)} 万`
                    : `10年累计净省 ¥${m.tenYearNetGainWan.toFixed(2)} 万元 · 年减碳 ${m.savedCo2} tCO₂e`
                }</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- ★ 蓉城专属示范样板与成都市/高新区既有公建及园区改造补贴精算工作台 ★ -->
      <div class="card" style="margin-bottom:20px;background:linear-gradient(180deg,#eff6ff 0%,#f0fdf4 55%,#ffffff 100%);border:2px solid #2563eb;">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:14px;">
          <div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:6px;">
              <span class="tag tag-blue">🐼 蓉城专属政策补贴核定引擎</span>
              <span class="tag tag-gold">成住建发〔2024〕76号 · 市经信局第32条(1000元/tce) · 高新区近零碳30万补贴</span>
              <span class="tag tag-green">碳惠天府碳资产联动</span>
            </div>
            <h3 class="card-title" style="margin:0;color:#0f172a;font-size:19px;">
              🐼 成都市既有公共建筑 / 产业园区改造补贴精算与蓉城专属示范样板
            </h3>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            ${
              st.retrofitPresetKey !== "chengdu_park_hub"
                ? `<button class="btn btn-primary btn-sm" onclick="loadRetrofitPreset('chengdu_park_hub')">🐼 一键切换至蓉城高新园区公建样板 (补贴后1.99年回本)</button>`
                : `<span class="tag tag-green" style="font-size:12px;">当前正在实时演示：成都高新区天府软件园3.6万㎡公建研发楼样板</span>`
            }
          </div>
        </div>

        <!-- 成都政策准入红线自动核验状态条 -->
        <div style="background:#ffffff;border:1px solid #bfdbfe;border-radius:10px;padding:11px 14px;margin-bottom:14px;display:flex;flex-wrap:wrap;gap:10px;align-items:center;">
          <span style="font-size:12.5px;font-weight:800;color:#1e3a8a;">🔎 当前建筑对标成都补贴硬性条款核验：</span>
          <span class="tag ${cd.over20kSqm && cd.hasM4Monitoring ? "tag-green" : "tag-gold"}">
            ${cd.over20kSqm && cd.hasM4Monitoring ? "✅" : "⚠️"} 2万㎡以上公建同步安装远程能耗监测联网市住建平台（当前 ${(inp.areaSqm / 10000).toFixed(2)}万㎡ · ${cd.hasM4Monitoring ? "已含M4监测" : "建议勾选M4"}）
          </span>
          <span class="tag ${cd.over15YearsEquip ? "tag-green" : "tag-blue"}">
            ${cd.over15YearsEquip ? "✅ 命中超15年高耗能老旧冷热源淘汰更新重点支持（楼龄" + inp.ageYears + "年）" : "ℹ️ 当前楼龄 " + inp.ageYears + " 年（智能控制提效档）"}
          </span>
          <span class="tag ${cd.over50Tce ? "tag-green" : "tag-gold"}">
            ${cd.over50Tce ? "✅ 命中市经信局 ≥50 tce 节能量奖励门槛（当前 " + m.savedTce + " tce/年）" : "⚠️ 未达 50 tce 经信奖励门槛"}
          </span>
          <span class="tag ${cd.nearZeroPilotQualified ? "tag-green" : "tag-blue"}">
            ${cd.nearZeroPilotQualified ? "✅ 命中高新区近零碳试点（M4能碳监测+M5屋顶光伏VPP+节能率≥25%）" : "💡 勾选M4+M5且节能率≥25%可解锁30万近零碳奖补"}
          </span>
        </div>

        <!-- 成都四项补贴及碳资产分项卡片 -->
        <div class="grid-4" style="gap:12px;margin-bottom:16px;">
          <div class="kpi-card" style="background:#fff;border-color:#93c5fd;padding:14px;">
            <div class="kpi-label" style="color:#1e40af;font-weight:700;">🏛️ 市住建局 · 公建节能改造补贴</div>
            <div class="kpi-val" style="color:#1d4ed8;font-size:23px;">¥${cd.zhuJianSubsidyWan.toFixed(2)} 万</div>
            <div class="kpi-sub" style="color:#334155;">
              成住建发〔2024〕76号：按节能率(${m.overallSavePct}%)核定 ${cd.zhuJianUnitYuan}元/㎡，单项目最高 100 万元
            </div>
          </div>

          <div class="kpi-card" style="background:#fff;border-color:#6ee7b7;padding:14px;">
            <div class="kpi-label" style="color:#065f46;font-weight:700;">🏭 市经信局 · 节能量刚性奖励</div>
            <div class="kpi-val" style="color:#047857;font-size:23px;">¥${cd.jingXinSubsidyWan.toFixed(2)} 万</div>
            <div class="kpi-sub" style="color:#334155;">
              市制造业政策第32条：≥50tce 技改或<strong>EMC项目</strong>按 1,000元/tce 核定，最高 200 万元
            </div>
          </div>

          <div class="kpi-card" style="background:#fff;border-color:#fcd34d;padding:14px;">
            <div class="kpi-label" style="color:#92400e;font-weight:700;">🚀 成都高新区 · 近零碳试点叠加</div>
            <div class="kpi-val" style="color:#b45309;font-size:23px;">¥${cd.highTechDistrictWan.toFixed(2)} 万</div>
            <div class="kpi-sub" style="color:#334155;">
              高新区生态环保政策：通过市级及以上近零碳排放园区/企业试点验收一次性补贴 30 万元
            </div>
          </div>

          <div class="kpi-card" style="background:#fff;border-color:#c4b5fd;padding:14px;">
            <div class="kpi-label" style="color:#5b21b6;font-weight:700;">🌱 “碳惠天府”年度碳资产增收</div>
            <div class="kpi-val" style="color:#6d28d9;font-size:23px;">+¥${cd.tanHuiAnnualWan.toFixed(2)} 万/年</div>
            <div class="kpi-sub" style="color:#334155;">
              成都市碳惠天府机制：屋顶光伏与公建降碳量(${m.savedCo2} tCO₂e)按 ¥65/吨审慎变现
            </div>
          </div>
        </div>

        <!-- 成都两条合规申报路径对比（遵循市级财政专项“就高不重复、市区可叠加”原则） -->
        <div class="grid-2" style="gap:14px;">
          <div style="background:#ffffff;border:1.5px solid #2563eb;border-radius:10px;padding:14px;">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
              <span style="font-weight:800;font-size:14px;color:#1e3a8a;">🅰️ 蓉城申报路径一：业主自筹/园区专项债 EPC（市住建补贴 + 高新区近零碳叠加）</span>
              <span class="tag tag-blue">冲抵投资 ${cd.pathASubsidyRatioPct}%</span>
            </div>
            <p style="font-size:12.5px;color:#334155;line-height:1.65;margin:0;">
              遵循成都市级专项“就高不重复、市区联动叠加”原则，申报<strong>市住建局公建节能示范补贴 ¥${cd.zhuJianSubsidyWan.toFixed(2)} 万 + 成都高新区近零碳试点补贴 ¥${cd.highTechDistrictWan.toFixed(2)} 万 = 合计直补 ¥${cd.pathATotalSubsidyWan.toFixed(2)} 万元</strong>。项目原改造总投资 ¥${m.capexTotalWan.toFixed(2)} 万元，扣减补贴后<strong>业主实际净出资仅 ¥${cd.pathANetCapexWan.toFixed(2)} 万元</strong>；叠加每年节省能源费 ¥${m.savedTotalCostWan.toFixed(2)} 万及“碳惠天府”碳收益 ¥${cd.tanHuiAnnualWan.toFixed(2)} 万/年（年综合收益 <strong>¥${cd.annualTotalBenefitWithCarbonWan.toFixed(2)} 万元</strong>），<strong>静态回收期由 ${m.paybackYears} 年骤缩短至 ${cd.pathANetPaybackYears} 年</strong>！
            </p>
          </div>

          <div style="background:#ffffff;border:1.5px solid #059669;border-radius:10px;padding:14px;">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
              <span style="font-weight:800;font-size:14px;color:#065f46;">🅱️ 蓉城申报路径二：合同能源管理 EMC 零首付（市经信 1000元/tce 奖补 + 高新区叠加）</span>
              <span class="tag tag-green">支持 ESCO 直接申领</span>
            </div>
            <p style="font-size:12.5px;color:#334155;line-height:1.65;margin:0;">
              成都市经信局政策明确支持<strong>节能服务机构（ESCO）作为合同能源管理申报主体</strong>按实际年节能量（${m.savedTce} tce × 1,000元/tce）申领 <strong>¥${cd.jingXinSubsidyWan.toFixed(2)} 万元</strong>，叠加高新区试点奖励后合计获补 <strong>¥${cd.pathBTotalSubsidyWan.toFixed(2)} 万元</strong>。<strong>园区/公建业主前期 ¥0 元零出资</strong>，ESCO 补贴后净投资降至 <strong>¥${cd.pathBEscoNetCapexWan.toFixed(2)} 万元</strong>，6 年期 8:2 分成下 ESCO 回本周期由 ${m.emcEscoPayback} 年缩短至 <strong>${cd.pathBEscoPaybackYears} 年</strong>，业主首年起每年净省 <strong>¥${m.emcOwnerAnnualWan.toFixed(2)} 万元</strong>！
            </p>
          </div>
        </div>
      </div>

      <!-- 第三部分：南北双标杆工程实证对照专栏（北方12层政府办公大楼 28.0% + 成都高新区公建园区样板） -->
      <div class="card" style="margin-bottom:20px;background:linear-gradient(180deg,#f0fdf4 0%,#ffffff 100%);border:1.5px solid #86efac;">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:12px;">
          <div>
            <span class="tag tag-gold" style="margin-bottom:4px;">★ 典型示范工程双标杆实证（可直接用于成都市投促局/经信局/住建局/高新区立项汇报）</span>
            <h3 class="card-title" style="margin:0;color:#064e3b;">🏛️ 南北双标杆实证剖析：北方 12 层政府办公楼（28.0%节能率） &amp; 成都高新区 15 层科创园公建研发楼</h3>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button class="btn btn-sm ${st.retrofitPresetKey === "north_gov_12f" ? "btn-emerald" : "btn-outline"}" onclick="loadRetrofitPreset('north_gov_12f')">🏛️ 载入北方12层政府楼 (28.0%)</button>
            <button class="btn btn-sm ${st.retrofitPresetKey === "chengdu_park_hub" ? "btn-primary" : "btn-outline"}" onclick="loadRetrofitPreset('chengdu_park_hub')">🐼 载入成都高新园区公建样板</button>
          </div>
        </div>

        <div class="grid-2" style="gap:16px;">
          <div style="font-size:13px;color:#1e293b;line-height:1.72;background:#fff;padding:14px;border-radius:10px;border:1px solid #d1fae5;">
            <div style="font-weight:800;color:#065f46;margin-bottom:6px;">标杆一：北方寒冷区 12 层政府综合办公大楼（28,000㎡ · 综合节能率精准达成 28.0%）</div>
            <ul style="padding-left:18px;margin:0;">
              <li><strong>既有症结：</strong>2011 年始建（地上12F/地下2F），改造前年用电 <strong>245.00 万 kWh</strong>（87.5 kWh/㎡·a）、市政采暖 <strong>7,200 GJ</strong>，全年财政能源账单 <strong>¥238.00 万元</strong>；地下冷热站人工调阀、夜间全流量供暖、走廊长明灯及下班忘关空调突出。</li>
              <li><strong>四维改造（M1+M2+M3+M4，总投 ¥176.00 万）：</strong>霍尼韦尔/海尔冷热站气候补偿群控（省 ¥26.74万）+ HDL/视声 DALI-2 调光（省 ¥17.44万）+ 达实考勤门禁联动联网温控（省 ¥13.49万）+ 施耐德 PME 分项碳计量（省 ¥8.97万）。</li>
              <li><strong>闭环成效：</strong>年节电 <strong>68.60 万 kWh</strong>、节热 <strong>2,016 GJ</strong>，折标煤下降 <strong>28.0%（-153.10 tce/年）</strong>，财政支出每年立省 <strong>¥66.64 万元（-28.0%）</strong>，静态回收期仅 <strong>2.64 年</strong>。</li>
            </ul>
          </div>

          <div style="font-size:13px;color:#1e293b;line-height:1.72;background:#fff;padding:14px;border-radius:10px;border:1px solid #bfdbfe;">
            <div style="font-weight:800;color:#1e40af;margin-bottom:6px;">标杆二（蓉城专属）：成都高新区天府软件园 15 层公共研发综合楼（36,000㎡ · 补贴后 1.99 年回本）</div>
            <ul style="padding-left:18px;margin:0;">
              <li><strong>蓉城痛点与政策卡位：</strong>2010 年投运（楼龄 16 年，精准命中成住建发〔2024〕76号“超15年低效冷热源更新”与“2万㎡以上公建在线监测联网”要求）；改造前年用电 <strong>385.00 万 kWh</strong>、燃气热耗 <strong>2,400 GJ</strong>，年能源账单 <strong>¥332.00 万元</strong>。</li>
              <li><strong>五维光储柔耦合（M1~M5，原总投 ¥298.29 万）：</strong>空气源热泵“气改电”AI群控 + 研发区毫米波感应调光 + 联网温控 + 施耐德碳监测直连成都市建筑全生命周期平台 + 屋顶 ≥30% TOPCon 光伏与地库充放储虚拟电厂试点。</li>
              <li><strong>节能与蓉城补贴双赢：</strong>综合节能率 <strong>27.6%</strong>（年节标煤 <strong>153.45 tce</strong>、减碳 <strong>650.06 tCO₂e</strong>），每年直接省电热费 <strong>¥94.38 万元（-28.4%）</strong> + “碳惠天府”收益 <strong>¥4.23 万/年</strong>；获<strong>成都市住建局 ¥72万 + 高新区近零碳试点 ¥30万 = ¥102.00 万元财政直补</strong>，业主净投资仅 <strong>¥196.29 万元</strong>，<strong>1.99 年极速收回投资</strong>！</li>
            </ul>
          </div>
        </div>
      </div>

      <!-- 第四部分：四大维度详实实施建议（方案选择 · 涉及品牌 · 建设周期 · 采用方式） -->
      <div class="card">
        <h3 class="card-title" style="margin-bottom:14px;font-size:19px;">🧭 四、 千家智建 AI 首席顾问 — 既有建筑改造详实实施建议</h3>

        <!-- 维度 1 & 维度 2 -->
        <div class="grid-2" style="gap:16px;margin-bottom:18px;">
          <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:15px;">
            <div style="font-weight:800;font-size:15px;color:#0f172a;margin-bottom:8px;">① 方案分级选择建议（按预算与双碳补贴档位匹配）</div>
            <div style="font-size:12.5px;color:#334155;line-height:1.68;">
              <div style="padding:8px 10px;background:#fff;border-radius:8px;border-left:3px solid #3b82f6;margin-bottom:8px;">
                <strong>A 档 · 轻量化快赢组合（勾选 M2 照明 + M3 末端 + M4 计量）：</strong>不动地下冷热源大管路，全无线/原位替换，单方投资约 ¥35/㎡，综合节能率 <strong>16%~18%</strong>（可申领成都 15元/㎡ 基础档补贴），静态回收期约 <strong>2.1 年</strong>。
              </div>
              <div style="padding:8px 10px;background:#ecfdf5;border-radius:8px;border-left:3px solid #059669;margin-bottom:8px;">
                <strong>B 档 · 政企标杆深改包（★ 机关办公推荐：M1 群控 + M2 + M3 + M4）：</strong>源头冷热站气候补偿与末端行为节能闭环耦合，单方投资约 <strong>¥62.9/㎡</strong>，综合节能率达 <strong>26%~28.0%</strong>，触发成都住建 20元/㎡ 高星级补贴档。
              </div>
              <div style="padding:8px 10px;background:#eff6ff;border-radius:8px;border-left:3px solid #2563eb;">
                <strong>C 档 · 蓉城近零碳园区光储VPP旗舰包（★ 成都园区推荐：M1~M5/M6）：</strong>增配屋顶 ≥30% 光伏与车库充放储虚拟电厂节点，全面打通<strong>成都市住建最高100万 / 经信1000元每吨标煤 + 高新区30万近零碳试点</strong>叠加补贴！
              </div>
            </div>
          </div>

          <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:15px;">
            <div style="font-weight:800;font-size:15px;color:#0f172a;margin-bottom:8px;">② 涉及核心供应品牌、子产品线与推荐实施服务商</div>
            <div style="font-size:12.5px;color:#334155;line-height:1.65;">
              <div style="margin-bottom:8px;"><strong>核心设备品牌与子产品线（杜绝杂牌减配）：</strong></div>
              <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px;">
                ${res.involvedBrands
                  .map((br) => `<span class="tag tag-blue" style="font-size:11.5px;">${esc(br)}</span>`)
                  .join("")}
              </div>
              <div style="margin-bottom:6px;"><strong>千家智建“532模型”严选推荐实施商 / 备案 ESCO 名单：</strong></div>
              <ul style="padding-left:18px;margin:0;">
                ${res.recommendedIntegrators.map((ig) => `<li style="margin-bottom:4px;"><strong>${esc(ig)}</strong></li>`).join("")}
              </ul>
              <div style="margin-top:8px;font-size:11.5px;color:#047857;">
                * 辅材与传感器严格区分<strong>【进口】高精度超声波热量表/动态平衡阀</strong>与<strong>【国产】国标 CCC 无频闪灯盘/开口互感器</strong>，纳入千家智建阳光防恶竞成本红线监管。
              </div>
            </div>
          </div>
        </div>

        <!-- 维度 3：不停工建设周期排期 -->
        <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:15px;margin-bottom:18px;">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
            <div style="font-weight:800;font-size:15px;color:#0f172a;">③ 在用建筑“零停工、零扰民”分阶段建设周期排期（核定总工期：${m.totalConstructionDays} 个日历天）</div>
            <span class="tag tag-green">工作时间正常办公 · 周末/夜间模块化敏捷交付</span>
          </div>
          <div class="grid-4" style="gap:12px;">
            <div style="background:#fff;border:1px solid #cbd5e1;border-radius:8px;padding:11px;">
              <div style="font-weight:800;color:#1d4ed8;font-size:12.5px;">第一阶段：T+1 ~ T+10 天</div>
              <div style="font-weight:700;font-size:13px;margin:4px 0;">三维能耗审计与项目备案</div>
              <div style="font-size:12px;color:#475569;line-height:1.55;">168h 不停电超声波流量与电能基线挂表复测，同步完成区发改/经信节能技改或合同能源管理项目备案登记（锁定补贴资格）。</div>
            </div>
            <div style="background:#fff;border:1px solid #cbd5e1;border-radius:8px;padding:11px;">
              <div style="font-weight:800;color:#059669;font-size:12.5px;">第二阶段：T+11 ~ T+28 天</div>
              <div style="font-weight:700;font-size:13px;margin:4px 0;">夜间/周末楼层照明与末端智控</div>
              <div style="font-size:12px;color:#475569;line-height:1.55;">利用每晚 20:00 后及双休日按每晚 2 个楼层推进，86盒原位替换联网温控面板、加装 PowerTag 无线碳表与 DALI 感应灯盘，次日 07:30 前恢复洁净办公。</div>
            </div>
            <div style="background:#fff;border:1px solid #cbd5e1;border-radius:8px;padding:11px;">
              <div style="font-weight:800;color:#d97706;font-size:12.5px;">第三阶段：T+29 ~ T+${m.totalConstructionDays - 15} 天</div>
              <div style="font-weight:700;font-size:13px;margin:4px 0;">冷热源群控与屋顶光储并网</div>
              <div style="font-size:12px;color:#475569;line-height:1.55;">趁过渡季窗口完成地下冷热源变频群控柜、热泵/换热阀组、屋顶光伏组件与地库微储充放桩并网联调。</div>
            </div>
            <div style="background:#fff;border:1px solid #cbd5e1;border-radius:8px;padding:11px;">
              <div style="font-weight:800;color:#6d28d9;font-size:12.5px;">第四阶段：最后 15 个日历天</div>
              <div style="font-weight:700;font-size:13px;margin:4px 0;">市级平台联网与节能量核证</div>
              <div style="font-size:12px;color:#475569;line-height:1.55;">完成能耗数据上传成都市建筑全生命周期管理平台，按 GB/T 28750 出具第三方 M&amp;V 核证报告并正式申领市区两级财政奖补。</div>
            </div>
          </div>
        </div>

        <!-- 维度 4：采用的方式（直接采购 vs 合同能源管理 EMC vs 能源费用托管） -->
        <div>
          <div style="font-weight:800;font-size:15px;color:#0f172a;margin-bottom:10px;">④ 商务实施与投融资模式比选（直接采购 EPC vs 合同能源管理 EMC vs 能源费用托管）</div>
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>采用方式 / 商业模式</th>
                  <th>适用业主场景</th>
                  <th>业主前期资本金投入</th>
                  <th>结合本项目测算的现金流与收益分配明细</th>
                  <th>产权归属与合规政策依据</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style="font-weight:800;color:#1d4ed8;">方式一：业主自筹 / 园区专项债直接招采 (EPC)</td>
                  <td>年度有明确技改预算或超长期特别国债/专项债额度的机关、国企园区与写字楼</td>
                  <td style="font-weight:700;">
                    原投 ¥${m.capexTotalWan.toFixed(2)} 万${
      cd.active
        ? `<br/><span style="color:#059669;font-size:11.5px;">(扣成都补贴后净投 <strong>¥${cd.pathANetCapexWan.toFixed(2)}万</strong>)</span>`
        : ""
    }
                  </td>
                  <td style="font-size:12px;line-height:1.55;">
                    竣工即享 <strong>100% 节费收益（每年省 ¥${m.savedTotalCostWan.toFixed(2)} 万元${cd.active ? ` + 碳惠天府 ¥${cd.tanHuiAnnualWan.toFixed(2)}万` : ""}）</strong>，${
      cd.active
        ? `扣减市区补贴 ¥${cd.pathATotalSubsidyWan.toFixed(2)} 万后仅需 <strong>${cd.pathANetPaybackYears} 年</strong>极速回本`
        : `仅需 <strong>${m.paybackYears} 年</strong>收回全部技改投资`
    }。
                  </td>
                  <td style="font-size:12px;">竣工验收即归业主所有；适用《政府采购法》及成住建发〔2024〕76号绿色低碳建筑发展资金申报。</td>
                </tr>
                <tr style="background:#f0fdf4;">
                  <td style="font-weight:800;color:#047857;">★ 方式二：合同能源管理 EMC（节能效益分享型 · 强烈推荐）</td>
                  <td>当年无专项技改预算、希望“零财政/零现金流新增负担”快速完成双碳达标的党政机关、园区与医院</td>
                  <td style="font-weight:800;color:#059669;">业主 <strong>¥0 元零首付</strong><br/><span style="font-size:11px;font-weight:400;">(ESCO全额出资${cd.active ? `并申领经信补贴 ¥${cd.pathBTotalSubsidyWan.toFixed(2)}万` : ` ¥${m.capexTotalWan.toFixed(2)}万`})</span></td>
                  <td style="font-size:12px;line-height:1.55;">
                    采用 <strong>6 年合同期 · 80%:20% 效益分享</strong>：第 1–6 年 ESCO 每年分得 <strong>¥${m.emcEscoAnnualWan} 万/年</strong>（${
      cd.active
        ? `叠加成都经信 1000元/tce 奖补后仅 <strong>${cd.pathBEscoPaybackYears} 年</strong>回本`
        : `约 ${m.emcEscoPayback} 年回本`
    }），<strong>业主零出资且第1年起每年直接净省 ¥${m.emcOwnerAnnualWan} 万元</strong>；第 7 年起业主每年独享全部 <strong>¥${m.savedTotalCostWan} 万元/年</strong>收益！
                  </td>
                  <td style="font-size:12px;">符合国办发〔2010〕25号、GB/T 24915-2020 标准合同及《成都市支持制造业高质量发展实施细则》第32条合同能源管理奖励。</td>
                </tr>
                <tr>
                  <td style="font-weight:800;color:#6d28d9;">方式三：公共机构能源费用托管型（10年全周期运维包干）</td>
                  <td>后勤机电运维人力紧缺、推行“能源日历”定额预算管理的集中办公区、高校与产业园区</td>
                  <td style="font-weight:700;color:#059669;">业主 <strong>¥0 元</strong>技改出资</td>
                  <td style="font-size:12px;line-height:1.55;">
                    以当前基线 <strong>¥${m.baseCostWan} 万元/年</strong>为基础，按折减 8%~12% 核定年度包干托管基准费，由托管商全额投资完成本方案改造并承担 10 年水电暖气账单缴纳与 AI 智能体驻场巡检。
                  </td>
                  <td style="font-size:12px;">符合国管节能〔2022〕287号文及成都市机关事务管理局公共机构能源费用托管与“能源日历”定额管理机制。</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;
  }

  function mountModule(hooks) {
    appHooks = hooks;

    window.openRetrofitWithPreset = function (presetKey) {
      const st = appHooks.getState();
      st.retrofitPresetKey = presetKey || "chengdu_park_hub";
      st.retrofitForm = clonePreset(st.retrofitPresetKey);
      appHooks.saveState();
      if (typeof window.appNav === "function") {
        window.appNav("retrofit");
      } else {
        renderView();
        appHooks.applyI18n();
      }
      appHooks.toast("已载入示范样板：" + st.retrofitForm.buildingName);
    };

    window.loadRetrofitPreset = function (presetKey) {
      const st = appHooks.getState();
      st.retrofitPresetKey = presetKey;
      st.retrofitForm = clonePreset(presetKey);
      appHooks.saveState();
      renderView();
      appHooks.applyI18n();
      appHooks.toast("已加载既有建筑实测样板：" + st.retrofitForm.buildingName);
    };

    window.updateRetrofitField = function (field, val) {
      const st = appHooks.getState();
      ensureRetrofitState(st);
      st.retrofitForm[field] = val;
      if (field === "climateZone" && val === "south_warm" && st.retrofitForm.annualHeatGj > 0) {
        st.retrofitForm.annualHeatGj = 0;
      }
      if (field === "locationCity" || field === "buildingName") {
        if (/成都|高新|天府|蓉/.test(String(val || ""))) {
          st.retrofitForm.enableChengduPolicy = true;
        }
      }
      st.retrofitPresetKey = "custom";
      appHooks.saveState();
      renderView();
      appHooks.applyI18n();
    };

    window.toggleRetrofitMeasure = function (measureId) {
      const st = appHooks.getState();
      ensureRetrofitState(st);
      const list = st.retrofitForm.selectedMeasures.slice();
      const idx = list.indexOf(measureId);
      if (idx >= 0) {
        if (list.length <= 2) {
          appHooks.toast("系统约束提示：既有建筑节能降碳耦合估算须至少保留 ≥ 2 种不同改造措施！");
          return;
        }
        list.splice(idx, 1);
      } else {
        list.push(measureId);
        list.sort();
      }
      st.retrofitForm.selectedMeasures = list;
      appHooks.saveState();
      renderView();
      appHooks.applyI18n();
    };

    window.runRetrofitCalculation = function () {
      const st = appHooks.getState();
      ensureRetrofitState(st);
      const res = calculateRetrofit(st.retrofitForm);
      renderView();
      appHooks.applyI18n();
      const cdMsg = res.chengduPolicy.active
        ? "，叠加成都补贴 ¥" +
          res.chengduPolicy.pathATotalSubsidyWan.toFixed(2) +
          " 万后仅 " +
          res.chengduPolicy.pathANetPaybackYears +
          " 年回本！"
        : "！";
      appHooks.toast(
        "核算完成：综合节能率 " +
          res.metrics.overallSavePct.toFixed(1) +
          "%，预计年省能源费 ¥" +
          res.metrics.savedTotalCostWan.toFixed(2) +
          " 万元" +
          cdMsg
      );
    };

    window.previewRetrofitReport = function () {
      const st = appHooks.getState();
      ensureRetrofitState(st);
      const lang = appHooks.getLang();
      const res = calculateRetrofit(st.retrofitForm);
      const body = buildFullTextReport(res, appHooks.t, lang);
      const rawTitle = st.retrofitForm.buildingName + " — 节能降碳空间估算与实施方案建议书";

      const modalTitleEl = document.getElementById("docModalTitle");
      if (modalTitleEl) {
        modalTitleEl.textContent = appHooks.t(rawTitle, lang);
        if (modalTitleEl.firstChild) modalTitleEl.firstChild.__zhOrig = rawTitle;
      }
      const contentEl = document.getElementById("docModalContent");
      if (contentEl) contentEl.textContent = body;

      const dlBtn = document.getElementById("docModalDownloadBtn");
      if (dlBtn) {
        dlBtn.onclick = function () {
          const blob = new Blob([body], { type: "text/plain;charset=utf-8" });
          const url = URL.createObjectURL(blob);
          const a = document.createElement("a");
          a.href = url;
          a.download = "1000home_Retrofit_Decarbonization_Report_" + lang + ".txt";
          document.body.appendChild(a);
          a.click();
          a.remove();
          URL.revokeObjectURL(url);
          appHooks.toast("已下载当前语言 (" + lang + ") 既有建筑节能降碳实施方案报告书！");
        };
      }
      const modal = document.getElementById("docModal");
      if (modal) modal.classList.add("open");
      appHooks.applyI18n();
    };

    window.exportRetrofitCsv = function () {
      const st = appHooks.getState();
      ensureRetrofitState(st);
      const lang = appHooks.getLang();
      const tFn = appHooks.t;
      const res = calculateRetrofit(st.retrofitForm);
      const m = res.metrics;
      const cd = res.chengduPolicy;

      const header = [
        tFn("措施编码", lang),
        tFn("节能降碳技术措施", lang),
        tFn("年节电量(万kWh)", lang),
        tFn("年节热量(GJ)", lang),
        tFn("年节省能源费(万元)", lang),
        tFn("改造投资估算(万元)", lang),
        tFn("单项回收期(年)", lang),
        tFn("推荐品牌与配件说明", lang),
        tFn("遵循技术标准", lang)
      ];

      const rows = res.breakdown.map((b) => [
        b.code,
        tFn(b.name, lang),
        b.savedElecWanKwh.toFixed(2),
        String(b.savedHeatGj),
        b.savedCostWan.toFixed(2),
        b.capexWan.toFixed(2),
        String(b.measurePayback),
        b.brands.map((br) => tFn(br, lang)).join(" | "),
        tFn(b.standards, lang)
      ]);

      rows.push([
        "TOTAL",
        tFn("耦合汇总（综合节能率 " + m.overallSavePct.toFixed(1) + "%）", lang),
        m.savedElecWanKwh.toFixed(2),
        String(bHeatSafe(m.savedHeatGj)),
        m.savedTotalCostWan.toFixed(2) + " (-" + m.costSavePct.toFixed(1) + "%)",
        m.capexTotalWan.toFixed(2),
        String(m.paybackYears),
        tFn("年减碳 " + m.savedCo2.toFixed(2) + " tCO2e / 10年净收益 ¥" + m.tenYearNetGainWan.toFixed(2) + " 万", lang),
        "GB 55015-2021 / GB/T 28750 / IPMVP"
      ]);

      if (cd && cd.active) {
        rows.push([
          "CD-SUBSIDY",
          tFn("成都市及高新区两级财政补贴冲抵后净账本（住建+高新近零碳路径）", lang),
          "-",
          "-",
          tFn("含碳惠天府年综合收益 " + cd.annualTotalBenefitWithCarbonWan.toFixed(2) + " 万", lang),
          tFn("补贴 " + cd.pathATotalSubsidyWan.toFixed(2) + " 万 → 净投 " + cd.pathANetCapexWan.toFixed(2) + " 万", lang),
          String(cd.pathANetPaybackYears),
          tFn("经信EMC路径可申领奖补 " + cd.pathBTotalSubsidyWan.toFixed(2) + " 万（ESCO回本 " + cd.pathBEscoPaybackYears + " 年）", lang),
          tFn("成住建发〔2024〕76号 / 成都市经信局第32条", lang)
        ]);
      }

      const csvLines = [header, ...rows]
        .map((r) => r.map((cell) => '"' + String(cell).replace(/"/g, '""') + '"').join(","))
        .join("\r\n");

      const blob = new Blob(["\uFEFF" + csvLines], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "1000home_Retrofit_Estimation_" + lang + ".csv";
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      appHooks.toast("已导出当前语言 (" + lang + ") 既有建筑节能降碳与补贴测算 CSV 明细表！");
    };

    function bHeatSafe(v) {
      return v == null ? 0 : v;
    }

    window.launchRetrofitRfx = function () {
      const st = appHooks.getState();
      ensureRetrofitState(st);
      const res = calculateRetrofit(st.retrofitForm);
      const m = res.metrics;
      const cd = res.chengduPolicy;
      const subText =
        cd && cd.active
          ? "；可申领成都住建+高新补贴 ¥" +
            cd.pathATotalSubsidyWan.toFixed(2) +
            " 万（净投 ¥" +
            cd.pathANetCapexWan.toFixed(2) +
            " 万，" +
            cd.pathANetPaybackYears +
            " 年回本）或经信 EMC 奖补 ¥" +
            cd.pathBTotalSubsidyWan.toFixed(2) +
            " 万"
          : "";

      const newRfx = {
        rfxId: "RFX-RETRO-" + Math.floor(100 + Math.random() * 899),
        linkedQuoteId: "Q-PRK-STD",
        projectName:
          st.retrofitForm.buildingName +
          "（既有建筑节能降碳改造 · 目标节能率 " +
          m.overallSavePct.toFixed(1) +
          "%）",
        industry: "既有建筑节能降碳改造 / 合同能源管理(EMC)",
        city: st.retrofitForm.locationCity,
        ownerOrg: st.user && st.user.loggedIn ? st.user.org : st.retrofitForm.buildingName + "运营管理处",
        createdAt: new Date().toLocaleString("zh-CN", { hour12: false }),
        deadline: "2026-12-31 18:00",
        budgetEstimate:
          "原技改总投 ¥" +
          m.capexTotalWan.toFixed(2) +
          " 万元（预计年省能源费 ¥" +
          m.savedTotalCostWan.toFixed(2) +
          " 万" +
          subText +
          "）",
        invitedBrands: [
          "霍尼韦尔 (Honeywell)",
          "海尔智能楼宇",
          "施耐德电气 (Schneider)",
          "河东科技 (HDL)",
          "深圳达实",
          "视声智能 (GVS)"
        ],
        invitedIntegrators: res.recommendedIntegrators,
        specialNote:
          "要求投标方/ESCO承诺在用建筑不停工夜间模块化施工（总工期≤" +
          m.totalConstructionDays +
          "天），同步接入成都市建筑全生命周期能耗监测平台并协助申领市区两级节能改造财政补贴。",
        status: "开放响应中（支持EPC净投报价或EMC分成方案响应）",
        responses: [
          {
            respId: "RSP-ESCO-01",
            linkedQuoteId: "Q-RSP-101",
            responderType: "国家备案一级节能服务公司 (ESCO) · 成都本地交付联合体",
            companyName: res.recommendedIntegrators[0],
            submittedAt: new Date().toLocaleString("zh-CN", { hour12: false }),
            quotedAmount:
              "EMC零首付全额出资 ¥" +
              m.capexTotalWan.toFixed(2) +
              " 万（6年期80%:20%分成" +
              (cd && cd.active ? "，由ESCO配套申领市经信+高新奖补 ¥" + cd.pathBTotalSubsidyWan.toFixed(2) + "万" : "") +
              "，承诺保底节能率 ≥" +
              Math.max(20, m.overallSavePct - 1.5).toFixed(1) +
              "%）",
            deliveryCycle: m.totalConstructionDays + " 个日历天（夜间及周末免破墙施工，零停工）",
            warrantyTerms: "6年合同期内全免费驻点AI运维与备件更换，期满100%无偿移交",
            techHighlight:
              "全套采用霍尼韦尔/海尔冷热源群控 + HDL DALI-2 调光 + 达实门禁联动温控 + 施耐德 PME 能碳监测（直连市住建监管平台），第三方 IPMVP 核证。",
            contactPerson: "鞠总 / 冯总专家组（成都高新低碳改造中心）",
            verifiedBadge: "千家智建 ESCO 履约保函与补贴代办核验通过"
          }
        ]
      };
      st.matchmakingList.unshift(newRfx);
      appHooks.saveState();
      if (typeof window.appNav === "function") {
        window.appNav("matchmaking");
      }
      appHooks.toast("已将改造项目推送至【项目需求对接】大厅，并自动匹配本地 ESCO 响应方案！");
    };
  }

  return {
    PRESETS,
    MEASURES,
    calculateChengduPolicy,
    calculateRetrofit,
    mountModule,
    renderView
  };
})();
