// ============================================================================
// 千家智建 1000home.com — 未来十年下一代智慧建筑双引擎专项设计舱 (futurelab.js v6.0)
// 包含两大极具视觉冲击力与行业标准定义权的前瞻交互演算模块：
//   [舱位一] 🤖 具身机器人友好建筑（R2B, Robot-to-Building）专项规划与机电预留设计舱
//   [舱位二] ⚡ 光储直柔 + 车网互动（PEDF + V2G + VPP）建筑微电网与虚拟电厂设计舱
// 全量支持：实时参数推演、动态赛博工程SVG拓扑总图、品牌子产品线/国产进口BOM表、10国语言与MCP调用
// ============================================================================

window.QIANJIA_FUTURELAB = (function () {
  // ==================== 一、 R2B 具身机器人友好建筑预设与岗位库 ====================
  const R2B_PRESETS = {
    chengdu_ai_hq: {
      key: "chengdu_ai_hq",
      badge: "🐼 成都高新·AI科创总部大厦 (6.8万㎡ · 22层 · 原生硅基混居旗舰)",
      buildingName: "成都高新区交子数智科创总部大厦（R2B AAA级示范）",
      city: "成都",
      areaSqm: 68000,
      floors: 22,
      elevators: 10,
      dailyPeople: 3200,
      corridorWidthM: 2.2,
      thresholdMm: 0,
      selectedRobots: ["R1", "R2", "R3", "R4", "R6"]
    },
    guangzhou_3a_hosp: {
      key: "guangzhou_3a_hosp",
      badge: "🏥 广州现代三甲医院住院医技综合楼 (8.5万㎡ · 洁污分流院内物流)",
      buildingName: "广州南沙粤港澳现代三甲医院医技住院综合楼",
      city: "广州",
      areaSqm: 85000,
      floors: 20,
      elevators: 16,
      dailyPeople: 6500,
      corridorWidthM: 2.6,
      thresholdMm: 2,
      selectedRobots: ["R1", "R2", "R3", "R6"]
    },
    cbd_super_tower: {
      key: "cbd_super_tower",
      badge: "🏙️ 超高层甲级商务综合体 (12.8万㎡ · 45层 · 全时无人清洁配送)",
      buildingName: "粤港澳数智金融中心45层超高层甲级写字楼",
      city: "广州",
      areaSqm: 128000,
      floors: 45,
      elevators: 24,
      dailyPeople: 8200,
      corridorWidthM: 2.1,
      thresholdMm: 3,
      selectedRobots: ["R1", "R2", "R3", "R4", "R5", "R6"]
    }
  };

  const ROBOT_FLEETS = [
    {
      id: "R1",
      code: "R2B-CLN",
      name: "商用洗地吸尘清洁机器人编队",
      densitySqm: 4500,
      laborSavedPerBotWan: 5.8,
      infraNeed: "每 3 个标准层清洁间预留 DN20 给水、DN50 防返臭排污地漏与 DC 48V/60A 自动快充补给坞",
      brands: "高仙机器人（Gaussian Scrubber 50 Pro）/ 科沃斯商用 + 【国产】不锈钢嵌入式自动上下水充电基站",
      standards: "ISO 13482 服务机器人安全标准、GB 50015 建筑给水排水规范"
    },
    {
      id: "R2",
      code: "R2B-LOG",
      name: "跨楼层无人配送 / 医疗政务专递车编队",
      densitySqm: 6000,
      laborSavedPerBotWan: 6.2,
      infraNeed: "电梯群控开放 BACnet-Lift / ROS2 Open-RMF 协议网关，速通闸机与通道电动门加装 UWB 厘米级近场自动触发器",
      brands: "深圳达实（AIoT 国密梯控与 UWB 无感门禁网关）+ 优地/普渡/诺亚物流车接口协议栈",
      standards: "Open-RMF 多机器人互操作框架、GB/T 24475 电梯远程监测规范"
    },
    {
      id: "R3",
      code: "R2B-SEC",
      name: "四足/轮式夜间安防与配电热成像巡检机器人",
      densitySqm: 17000,
      laborSavedPerBotWan: 8.5,
      infraNeed: "地下车库、变配电室与设备层全覆盖 Wi-Fi 7 / 5G-A 低时延漫游专网（切换时延 <15ms）及防火门电动释放闭门器",
      brands: "海康威视（双光谱热成像巡检载荷 + 边缘视觉大脑）+ 康普/欢联（Wi-Fi 7 工业级高密 AP 与 Cat6A 万兆底座）",
      standards: "GB 51348 民用建筑电气设计标准、IEEE 802.11be (Wi-Fi 7)"
    },
    {
      id: "R4",
      code: "R2B-AVP",
      name: "地下车库移动储充（V2G）与代客泊车机器人",
      densitySqm: 22000,
      laborSavedPerBotWan: 5.0,
      infraNeed: "地下车库环氧防滑低反光地坪语义信标、柱网激光定位反光板及充电母线自动对接坞",
      brands: "施耐德电气（直流快充母线箱）+ 【国产】60kWh 移动式自主寻车储充机器人接口站",
      standards: "ISO 23374 自动代客泊车系统 (AVP) 国际标准、GB/T 18487 充电系统标准"
    },
    {
      id: "R5",
      code: "R2B-FAC",
      name: "高空玻璃幕墙清洗与外立面安全巡检机器人",
      densitySqm: 32000,
      laborSavedPerBotWan: 9.6,
      infraNeed: "屋顶女儿墙预埋承重安全导轨锚点、外立面防风限位槽及屋面专用高压纯水与工业防水供电箱",
      brands: "【国产】负压吸附幕墙清洗机器人安全锚固系统 + 【进口】工业级防水航空插头与激光测风联锁仪",
      standards: "JGJ 102 玻璃幕墙工程技术规范、GB 23525 座板式单人吊具与高空作业安全规范"
    },
    {
      id: "R6",
      code: "R2B-HUM",
      name: "首层大堂多模态具身人形迎宾导览智能体",
      densitySqm: 34000,
      laborSavedPerBotWan: 7.4,
      infraNeed: "大堂声学波束成形降噪吊麦阵列、空间语义知识库本地推理边缘节点（直连千家智建 MCP 总线）",
      brands: "智元/优必选商用导览接口 + 霍尼韦尔/视声智能（大堂环境声光联动控制器）+ 【进口】边缘 AI 推理加速卡",
      standards: "IEEE 7001 自主系统透明度标准、MCP Protocol 2025-11-25"
    }
  ];

  // ==================== 二、 PEDF+V2G 光储直柔微电网预设库 ====================
  const PEDF_PRESETS = {
    chengdu_pedf_park: {
      key: "chengdu_pedf_park",
      badge: "🐼 成都高新·近零碳科创园光储直柔大楼 (3.6万㎡ · VPP虚拟电厂标杆)",
      buildingName: "成都高新区天府数智科创园光储直柔示范楼",
      city: "成都",
      areaSqm: 36000,
      roofAreaSqm: 2800,
      bipvFacadeSqm: 1600,
      evSpaces: 120,
      v2gRatioPct: 35,
      bessKwh: 1200,
      dcLoadRatioPct: 65,
      peakValleySpreadYuan: 0.86
    },
    guangzhou_cbd_v2g: {
      key: "guangzhou_cbd_v2g",
      badge: "⚡ 广州珠江新城·超高层综合体 BIPV+V2G 示范 (12.8万㎡ · 尖峰套利)",
      buildingName: "广州琶洲粤港澳金融中心光储直柔微电网大厦",
      city: "广州",
      areaSqm: 128000,
      roofAreaSqm: 3200,
      bipvFacadeSqm: 5400,
      evSpaces: 360,
      v2gRatioPct: 40,
      bessKwh: 2600,
      dcLoadRatioPct: 60,
      peakValleySpreadYuan: 1.08
    },
    north_gov_pedf: {
      key: "north_gov_pedf",
      badge: "🏛️ 北方政务中心·光储热泵柔控示范楼 (2.8万㎡ · 零碳机关样板)",
      buildingName: "华北市级政务中心光储直柔近零碳改造示范楼",
      city: "北京/济南",
      areaSqm: 28000,
      roofAreaSqm: 2400,
      bipvFacadeSqm: 900,
      evSpaces: 80,
      v2gRatioPct: 30,
      bessKwh: 900,
      dcLoadRatioPct: 70,
      peakValleySpreadYuan: 0.92
    }
  };

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // ==================== 三、 R2B 核心推演算式与 BOM 生成 ====================
  function calculateR2B(form) {
    const area = Math.max(3000, Number(form.areaSqm) || 68000);
    const floors = Math.max(2, Number(form.floors) || 22);
    const elevators = Math.max(1, Number(form.elevators) || 10);
    const people = Math.max(100, Number(form.dailyPeople) || 3200);
    const widthM = Math.max(1.1, Number(form.corridorWidthM) || 2.2);
    const threshMm = Math.max(0, Number(form.thresholdMm) || 0);
    const chosenIds =
      Array.isArray(form.selectedRobots) && form.selectedRobots.length >= 2
        ? form.selectedRobots
        : ["R1", "R2"];

    const chosenFleets = ROBOT_FLEETS.filter((f) => chosenIds.includes(f.id));
    let totalBots = 0;
    let annualLaborSavedWan = 0;

    const fleetBreakdown = chosenFleets.map((f) => {
      const cnt = Math.max(2, Math.ceil(area / f.densitySqm));
      const savedWan = cnt * f.laborSavedPerBotWan;
      totalBots += cnt;
      annualLaborSavedWan += savedWan;
      return Object.assign({}, f, {
        botCount: cnt,
        savedLaborWan: Number(savedWan.toFixed(2))
      });
    });

    // 机电预留工程量精算
    const dockingBays = chosenIds.includes("R1") ? Math.max(2, Math.ceil(floors / 3)) : Math.max(2, Math.ceil(floors / 5));
    const autoDoorNodes = Math.max(8, floors * 2 + 6);
    const wifi7Aps = Math.max(16, Math.ceil(area / 650));

    // R2B 建筑空间友好度评分 (100分制)
    let score = 68 + chosenIds.length * 4.5;
    if (widthM >= 2.0) score += 6;
    else if (widthM < 1.5) score -= 18;
    else if (widthM < 1.8) score -= 8;

    if (threshMm <= 3) score += 5;
    else if (threshMm > 15) score -= 22;
    else if (threshMm > 6) score -= 10;

    if (elevators / (people / 400) >= 1.0) score += 3;
    score = Number(Math.min(99.5, Math.max(42, score)).toFixed(1));

    const grade =
      score >= 90
        ? "AAA级 · 原生硅基共生标杆建筑"
        : score >= 80
        ? "AA级 · 具身机器人高友好度建筑"
        : score >= 70
        ? "A级 · 基本满足机器人通行（局部需整改）"
        : "C级预警 · 存在卡梯/门槛阻断风险（急需前置优化）";

    // R2B 专项基础设施预留 BOM（不含机器人本体采购，专指建筑智能化与机电前置预留工程！）
    const bomItems = [
      {
        code: "R2B-01",
        name: "多品牌具身机器人统一空间调度中台与数字孪生语义地图引擎",
        origin: "brand",
        brandLine: "千家智建 Spatial-RMF 调度内核 + 深圳达实 AIoT 空间总线",
        qty: 1,
        unit: "套",
        unitPrice: 280000,
        standard: "ROS2 Open-RMF 标准 / Brick Schema v1.4"
      },
      {
        code: "R2B-02",
        name: "电梯群控机器人呼梯协议网关与轿厢毫米波防夹占空比雷达",
        origin: "brand",
        brandLine: "霍尼韦尔 / 深圳达实 BACnet-Lift 梯控网关 + 【进口】60GHz 毫米波轿厢雷达",
        qty: elevators,
        unit: "台套",
        unitPrice: 18500,
        standard: "GB/T 24475 / EN 81-20 电梯安全规范"
      },
      {
        code: "R2B-03",
        name: "防火分区平开门/速通闸机 UWB 厘米级硅基无感通行控制终端",
        origin: "brand",
        brandLine: "深圳达实国密硅基 DID 门禁控制器 + 视声智能总线执行器",
        qty: autoDoorNodes,
        unit: "处",
        unitPrice: 4600,
        standard: "IEEE 802.15.4z UWB / GM/T 0028 国密二级"
      },
      {
        code: "R2B-04",
        name: "标准层嵌入式机器人“自动给排水+防返臭排污+DC48V快充”一体补给坞",
        origin: "domestic",
        brandLine: "【国产】304不锈钢嵌入式机电一体补给基站（含施耐德 Acti9 漏电保护）",
        qty: dockingBays,
        unit: "座",
        unitPrice: 22000,
        standard: "GB 50015 给排水规范 / IEC 61851 直流快充安全"
      },
      {
        code: "R2B-05",
        name: "全域零丢包漫游 Wi-Fi 7 高密工业 AP 与 SPE 单对以太网底座",
        origin: "brand",
        brandLine: "康普（CommScope RUCKUS Wi-Fi 7 + SYSTIMAX Cat6A）/ 欢联主干光缆",
        qty: wifi7Aps,
        unit: "点位",
        unitPrice: 3200,
        standard: "IEEE 802.11be (Wi-Fi 7) / IEEE 802.3cg SPE"
      },
      {
        code: "R2B-06",
        name: "玻璃幕墙防激光穿透纳米信标贴膜、无障碍坡道找平与防撞护角辅材",
        origin: "imported",
        brandLine: "【进口】高反射率 LiDAR 语义定位信标贴膜 + 【国产】无障碍微坡过渡组件",
        qty: floors,
        unit: "层项",
        unitPrice: 4800,
        standard: "GB 50763 无障碍设计规范 / ISO 13482"
      }
    ];

    bomItems.forEach((it) => {
      it.subtotalYuan = it.qty * it.unitPrice;
    });

    const preBuriedCapexWan = Number(
      (bomItems.reduce((acc, it) => acc + it.subtotalYuan, 0) / 10000).toFixed(2)
    );
    // 若不在设计期预留，建成后砸墙开槽改给排水+拆装电梯协议贵 4.2 倍
    const postRetrofitAvoidedWan = Number((preBuriedCapexWan * 4.2).toFixed(2));
    const savedReworkWan = Number((postRetrofitAvoidedWan - preBuriedCapexWan).toFixed(2));
    const peakConflictBeforePct = 34.5;
    const peakConflictAfterPct = Number(Math.max(0.9, 4.2 - elevators * 0.12).toFixed(1));
    const infraPaybackYears = Number((preBuriedCapexWan / Math.max(1, annualLaborSavedWan * 0.35)).toFixed(2));

    return {
      input: {
        buildingName: form.buildingName,
        city: form.city || "成都",
        areaSqm: area,
        floors,
        elevators,
        dailyPeople: people,
        corridorWidthM: widthM,
        thresholdMm: threshMm,
        fleetCount: chosenIds.length
      },
      metrics: {
        readinessScore: score,
        grade,
        totalBots,
        dockingBays,
        autoDoorNodes,
        wifi7Aps,
        annualLaborSavedWan: Number(annualLaborSavedWan.toFixed(2)),
        preBuriedCapexWan,
        preBuriedPerSqm: Number(((preBuriedCapexWan * 10000) / area).toFixed(2)),
        postRetrofitAvoidedWan,
        savedReworkWan,
        peakConflictBeforePct,
        peakConflictAfterPct,
        infraPaybackYears
      },
      fleetBreakdown,
      bomItems
    };
  }

  // ==================== 四、 PEDF+V2G 微电网核心推演算式与 BOM 生成 ====================
  function calculatePEDF(form) {
    const area = Math.max(5000, Number(form.areaSqm) || 36000);
    const roofSqm = Math.max(200, Number(form.roofAreaSqm) || 2800);
    const bipvSqm = Math.max(0, Number(form.bipvFacadeSqm) || 1600);
    const evSpaces = Math.max(10, Number(form.evSpaces) || 120);
    const v2gPct = Math.min(100, Math.max(10, Number(form.v2gRatioPct) || 35));
    const bessKwh = Math.max(100, Number(form.bessKwh) || 1200);
    const dcRatioPct = Math.min(95, Math.max(20, Number(form.dcLoadRatioPct) || 65));
    const spreadYuan = Math.max(0.3, Number(form.peakValleySpreadYuan) || 0.86);

    // 1. 光伏装机与年发电量核算（屋顶 TOPCon 215W/㎡，立面 BIPV 135W/㎡）
    const roofKwp = Number(((roofSqm * 0.72 * 215) / 1000).toFixed(1));
    const bipvKwp = Number(((bipvSqm * 0.68 * 135) / 1000).toFixed(1));
    const totalPvKwp = Number((roofKwp + bipvKwp).toFixed(1));

    const sunHours = /成都|重庆/.test(String(form.city || "")) ? 980 : /广州|深圳/.test(String(form.city || "")) ? 1160 : 1320;
    const annualPvWanKwh = Number(((totalPvKwp * sunHours) / 10000).toFixed(2));

    // 2. 直流直驱免逆变转换增效（GB/T 51309 实测省去多级 AC/DC 损耗提升 6.5%~8.5%）
    const baseElecWanKwh = (area * 92) / 10000;
    const dcEfficiencyGainPct = Number((4.2 + dcRatioPct * 0.055).toFixed(1));
    const dcSavedWanKwh = Number(((baseElecWanKwh * (dcRatioPct / 100) * dcEfficiencyGainPct) / 100).toFixed(2));

    // 3. V2G 双向桩数量与柔性可调负荷池
    const v2gPiles = Math.max(4, Math.round((evSpaces * v2gPct) / 100));
    const bessPowerKw = Math.round(bessKwh * 0.5);
    const v2gFlexKw = Math.round(v2gPiles * 15 * 0.45); // 45% 在位参与反向调峰，单桩 15kW
    const hvacFlexKw = Math.round((area * 35) / 1000 * 0.22); // 空调柔性让渡 22%
    const totalPeakShavingKw = bessPowerKw + v2gFlexKw + hvacFlexKw;

    // 4. 四本收益账核算 (万元/年)
    const avgGridTariff = 0.84;
    const pvSelfUseIncomeWan = Number(((annualPvWanKwh + dcSavedWanKwh) * avgGridTariff).toFixed(2));
    // 储能每天 1.35 充放循环 × 330天 + V2G 车群协同套利
    const arbitrageIncomeWan = Number(
      (((bessKwh * 1.35 * 330 + v2gFlexKw * 2.2 * 250) * spreadYuan) / 10000).toFixed(2)
    );
    // 变压器减容节省基本容量电费 + 城市虚拟电厂 VPP 需求响应补贴 (约 180 元/kW·年)
    const vppAndCapacityIncomeWan = Number(((totalPeakShavingKw * 185) / 10000).toFixed(2));
    // 绿电碳减排量与绿证收益
    const co2ReducedTon = Number((((annualPvWanKwh + dcSavedWanKwh) * 5.366)).toFixed(1));
    const carbonIncomeWan = Number(((co2ReducedTon * 68) / 10000).toFixed(2));

    const totalAnnualBenefitWan = Number(
      (pvSelfUseIncomeWan + arbitrageIncomeWan + vppAndCapacityIncomeWan + carbonIncomeWan).toFixed(2)
    );
    const selfGreenRatioPct = Number(
      Math.min(68, (((annualPvWanKwh + dcSavedWanKwh) / baseElecWanKwh) * 100)).toFixed(1)
    );

    // 5. PEDF + V2G 专项设备清单与阳光投资估算
    const bomItems = [
      {
        code: "PEDF-01",
        name: "屋顶高效 N 型 TOPCon 光伏阵列与立面碲化镉/钙钛矿 BIPV 幕墙组件",
        origin: "domestic",
        brandLine: "【国产】一线 Tier-1 光伏/BIPV 组件（含直流拉弧快速关断器 RSD）",
        qty: Math.round(totalPvKwp),
        unit: "kWp",
        unitPrice: 3150,
        standard: "GB 50797 光伏规范 / IEC 61215 / UL 1699B 直流拉弧保护"
      },
      {
        code: "PEDF-02",
        name: "DC 750V / 375V / 48V 多电压等级柔性直流母线配电柜与固态断路器",
        origin: "brand",
        brandLine: "施耐德电气（EcoStruxure™ DC Microgrid 直流母线柜）+ 【进口】SiC 碳化硅双向变流器 PCS",
        qty: Math.max(2, Math.ceil(area / 18000)),
        unit: "套",
        unitPrice: 245000,
        standard: "GB/T 51309《建筑光储直柔设计规范》/ IEC 60364-8-82"
      },
      {
        code: "PEDF-03",
        name: "地下独立防火舱全氟己酮消防级磷酸铁锂/钠离子液冷储能系统",
        origin: "domestic",
        brandLine: "【国产】工商业液冷智慧储能柜（含 BMS 三级热失控极早期嗅探）",
        qty: bessKwh,
        unit: "kWh",
        unitPrice: 860,
        standard: "GB/T 36276 电力储能用锂离子电池 / NFPA 855"
      },
      {
        code: "PEDF-04",
        name: "车网互动（V2G / V2B）15kW 直流双向充放电桩群与柔性功率矩阵",
        origin: "brand",
        brandLine: "施耐德电气 / 【国产】车规级双向直流 V2G 充放电终端（支持车主放电分成结算）",
        qty: v2gPiles,
        unit: "台",
        unitPrice: 11800,
        standard: "ISO 15118-20 双向车网通信协议 / GB/T 27930"
      },
      {
        code: "PEDF-05",
        name: "全直流驱动磁悬浮冷机接口与 DC 48V 安全特低压无频闪智能照明支路",
        origin: "brand",
        brandLine: "海尔智能楼宇（直流母线直驱磁悬浮模块）+ 河东 HDL / 视声 GVS DC48V 智能照明网关",
        qty: Math.max(6, Math.ceil(area / 4500)),
        unit: "分区组",
        unitPrice: 38000,
        standard: "GB/T 51309 / IEEE 802.3bt PoE++ 安全特低压"
      },
      {
        code: "PEDF-06",
        name: "建筑级虚拟电厂（VPP）毫秒级负荷聚合交易网关与能量管理系统",
        origin: "brand",
        brandLine: "施耐德电气 EcoStruxure™ Microgrid Advisor + 千家智建 AI 电价竞价智能体",
        qty: 1,
        unit: "套",
        unitPrice: 198000,
        standard: "OpenADR 3.0 自动需求响应国际标准 / IEC 61850"
      }
    ];

    bomItems.forEach((it) => {
      it.subtotalYuan = it.qty * it.unitPrice;
    });

    const totalCapexWan = Number(
      (bomItems.reduce((acc, it) => acc + it.subtotalYuan, 0) / 10000).toFixed(2)
    );
    const staticPaybackYears = Number((totalCapexWan / Math.max(1, totalAnnualBenefitWan)).toFixed(2));
    const tenYearNetProfitWan = Number((totalAnnualBenefitWan * 10 - totalCapexWan).toFixed(2));

    return {
      input: {
        buildingName: form.buildingName,
        city: form.city || "成都",
        areaSqm: area,
        roofAreaSqm: roofSqm,
        bipvFacadeSqm: bipvSqm,
        evSpaces,
        v2gRatioPct: v2gPct,
        bessKwh,
        dcLoadRatioPct: dcRatioPct,
        peakValleySpreadYuan: spreadYuan
      },
      metrics: {
        roofKwp,
        bipvKwp,
        totalPvKwp,
        annualPvWanKwh,
        dcEfficiencyGainPct,
        dcSavedWanKwh,
        v2gPiles,
        bessPowerKw,
        v2gFlexKw,
        hvacFlexKw,
        totalPeakShavingKw,
        selfGreenRatioPct,
        co2ReducedTon,
        pvSelfUseIncomeWan,
        arbitrageIncomeWan,
        vppAndCapacityIncomeWan,
        carbonIncomeWan,
        totalAnnualBenefitWan,
        totalCapexWan,
        staticPaybackYears,
        tenYearNetProfitWan
      },
      bomItems
    };
  }

  // ==================== 五、 赛博工程视觉 SVG 渲染器 ====================
  function renderR2BSvg(r2bRes) {
    const m = r2bRes.metrics;
    const inp = r2bRes.input;
    const widthOk = inp.corridorWidthM >= 1.8;
    const threshOk = inp.thresholdMm <= 5;
    return `
      <svg viewBox="0 0 880 340" style="width:100%;height:auto;border-radius:12px;background:linear-gradient(135deg,#061325 0%,#0b223e 55%,#072b28 100%);display:block;box-shadow:0 8px 24px rgba(6,19,37,0.28);">
        <defs>
          <pattern id="r2bGrid" width="28" height="28" patternUnits="userSpaceOnUse">
            <path d="M 28 0 L 0 0 0 28" fill="none" stroke="rgba(56,189,248,0.10)" stroke-width="1"/>
          </pattern>
        </defs>
        <rect width="880" height="340" fill="url(#r2bGrid)" />

        <!-- 标题栏 -->
        <text x="22" y="28" fill="#38bdf8" font-size="14" font-weight="bold">🤖 R2B 具身机器人友好建筑立体空间总线与机电预留架构图（实时映射）</text>
        <text x="858" y="28" fill="#34d399" font-size="12.5" font-weight="bold" text-anchor="end">R2B友好度评分：${m.readinessScore} 分 (${m.grade.slice(0, 4)})</text>

        <!-- 左侧：空间智能体调度中枢 -->
        <rect x="22" y="52" width="195" height="264" rx="10" fill="rgba(15,41,74,0.88)" stroke="#38bdf8" stroke-width="1.6"/>
        <text x="119" y="78" fill="#f8fafc" font-size="13" font-weight="bold" text-anchor="middle">千家 Spatial-RMF 调度核</text>
        <text x="119" y="98" fill="#93c5fd" font-size="11" text-anchor="middle">ROS2 Open-RMF + Brick v1.4</text>

        <rect x="36" y="114" width="167" height="44" rx="6" fill="rgba(2,132,199,0.25)" stroke="#0284c7"/>
        <text x="119" y="133" fill="#e0f2fe" font-size="11.5" font-weight="bold" text-anchor="middle">硅基员工总编制：${m.totalBots} 台</text>
        <text x="119" y="150" fill="#7dd3fc" font-size="10.5" text-anchor="middle">已激活 ${inp.fleetCount} 类异构机器人集群</text>

        <rect x="36" y="170" width="167" height="44" rx="6" fill="rgba(16,185,129,0.2)" stroke="#10b981"/>
        <text x="119" y="189" fill="#d1fae5" font-size="11.5" font-weight="bold" text-anchor="middle">Wi-Fi 7 + SPE 神经网</text>
        <text x="119" y="206" fill="#6ee7b7" font-size="10.5" text-anchor="middle">${m.wifi7Aps} 颗高密AP · 漫游 &lt;15ms</text>

        <rect x="36" y="226" width="167" height="74" rx="6" fill="rgba(245,158,11,0.16)" stroke="#f59e0b"/>
        <text x="119" y="246" fill="#fef3c7" font-size="11.5" font-weight="bold" text-anchor="middle">硅基零信任 DID 门禁权</text>
        <text x="119" y="264" fill="#fde68a" font-size="10.5" text-anchor="middle">分时分区授权 · 涉密区硬隔离</text>
        <text x="119" y="282" fill="#fcd34d" font-size="10.5" text-anchor="middle">早高峰人机冲突率 ${m.peakConflictAfterPct}%</text>

        <!-- 中部：垂直电梯 R2B 抢占与错峰核心筒 -->
        <rect x="255" y="52" width="255" height="264" rx="10" fill="rgba(15,23,42,0.85)" stroke="#a78bfa" stroke-width="1.6"/>
        <text x="382" y="76" fill="#ddd6fe" font-size="13" font-weight="bold" text-anchor="middle">🛗 垂直交通核心筒 (${inp.elevators}部群控电梯)</text>
        <text x="382" y="95" fill="#c4b5fd" font-size="11" text-anchor="middle">BACnet-Lift 呼梯网关 + 60GHz 占空比雷达</text>

        <rect x="275" y="112" width="100" height="186" rx="6" fill="rgba(88,28,135,0.35)" stroke="#c084fc"/>
        <text x="325" y="134" fill="#f3e8ff" font-size="11" font-weight="bold" text-anchor="middle">客货混乘梯</text>
        <text x="325" y="156" fill="#e9d5ff" font-size="10.5" text-anchor="middle">高峰人类优先</text>
        <text x="325" y="176" fill="#34d399" font-size="10.5" text-anchor="middle">平峰硅基专列</text>
        <circle cx="325" cy="218" r="20" fill="rgba(52,211,153,0.22)" stroke="#34d399" stroke-width="1.5"/>
        <text x="325" y="222" fill="#ecfdf5" font-size="11" font-weight="bold" text-anchor="middle">🤖 R2</text>
        <text x="325" y="266" fill="#a7f3d0" font-size="10" text-anchor="middle">红外防夹+语音礼让</text>

        <rect x="392" y="112" width="100" height="186" rx="6" fill="rgba(30,58,138,0.4)" stroke="#60a5fa"/>
        <text x="442" y="134" fill="#dbeafe" font-size="11" font-weight="bold" text-anchor="middle">UWB 无感门闸</text>
        <text x="442" y="156" fill="#93c5fd" font-size="10.5" text-anchor="middle">共预留 ${m.autoDoorNodes} 处</text>
        <text x="442" y="176" fill="#fde68a" font-size="10.5" text-anchor="middle">1.5m 自动解锁平开</text>
        <circle cx="442" cy="218" r="20" fill="rgba(56,189,248,0.22)" stroke="#38bdf8" stroke-width="1.5"/>
        <text x="442" y="222" fill="#e0f2fe" font-size="11" font-weight="bold" text-anchor="middle">🤖 R3</text>
        <text x="442" y="266" fill="#bae6fd" font-size="10" text-anchor="middle">消防报警秒级断电释放</text>

        <!-- 右侧：标准层水平动线校核与水电网一体补给坞 -->
        <rect x="548" y="52" width="310" height="264" rx="10" fill="rgba(6,78,59,0.55)" stroke="#10b981" stroke-width="1.6"/>
        <text x="703" y="76" fill="#ecfdf5" font-size="13" font-weight="bold" text-anchor="middle">🏢 标准层机电补给坞与建筑尺度红线 (${inp.floors}F)</text>

        <rect x="566" y="94" width="274" height="66" rx="8" fill="rgba(15,23,42,0.72)" stroke="#34d399"/>
        <text x="703" y="116" fill="#6ee7b7" font-size="12" font-weight="bold" text-anchor="middle">💧⚡ 嵌入式水电网补给坞：共预留 ${m.dockingBays} 座</text>
        <text x="703" y="135" fill="#d1fae5" font-size="10.5" text-anchor="middle">DN20给水 + DN50防臭排污 + DC 48V/60A 安全特低压快充</text>
        <text x="703" y="151" fill="#a7f3d0" font-size="10" text-anchor="middle">高仙/科沃斯清洁机器人夜间自动加液、排污、集尘、满电出勤</text>

        <rect x="566" y="172" width="274" height="62" rx="8" fill="rgba(15,23,42,0.72)" stroke="${widthOk ? "#38bdf8" : "#f87171"}"/>
        <text x="703" y="194" fill="${widthOk ? "#7dd3fc" : "#fca5a5"}" font-size="12" font-weight="bold" text-anchor="middle">
          ${widthOk ? "✅" : "⚠️"} 走道净宽校核：${inp.corridorWidthM} m ${widthOk ? "(满足双向人机错车 ≥1.8m)" : "(偏窄！建议设单向潮汐避让湾)"}
        </text>
        <text x="703" y="216" fill="#cbd5e1" font-size="10.5" text-anchor="middle">全玻幕墙底部 30cm 敷设高反射率 LiDAR 防穿透纳米信标</text>

        <rect x="566" y="246" width="274" height="54" rx="8" fill="rgba(15,23,42,0.72)" stroke="${threshOk ? "#34d399" : "#fbbf24"}"/>
        <text x="703" y="268" fill="${threshOk ? "#6ee7b7" : "#fde68a"}" font-size="12" font-weight="bold" text-anchor="middle">
          ${threshOk ? "✅" : "⚠️"} 门洞高差校核：${inp.thresholdMm} mm ${threshOk ? "(零门槛平齐顺畅通行)" : "(超过5mm！已配微坡消差条)"}
        </text>
        <text x="703" y="287" fill="#cbd5e1" font-size="10.5" text-anchor="middle">前置预留总造价仅 ¥${m.preBuriedCapexWan}万 · 免除后期砸墙费 ¥${m.savedReworkWan}万</text>

        <!-- 动态连接总线箭头 -->
        <line x1="217" y1="180" x2="255" y2="180" stroke="#38bdf8" stroke-width="2.5" stroke-dasharray="5,4"/>
        <line x1="510" y1="180" x2="548" y2="180" stroke="#34d399" stroke-width="2.5" stroke-dasharray="5,4"/>
      </svg>
    `;
  }

  function renderPEDFSvg(pedfRes) {
    const m = pedfRes.metrics;
    const inp = pedfRes.input;
    return `
      <svg viewBox="0 0 880 340" style="width:100%;height:auto;border-radius:12px;background:linear-gradient(135deg,#081c15 0%,#0f2942 52%,#1e1b4b 100%);display:block;box-shadow:0 8px 24px rgba(8,28,21,0.28);">
        <defs>
          <pattern id="pedfGrid" width="28" height="28" patternUnits="userSpaceOnUse">
            <path d="M 28 0 L 0 0 0 28" fill="none" stroke="rgba(52,211,153,0.10)" stroke-width="1"/>
          </pattern>
        </defs>
        <rect width="880" height="340" fill="url(#pedfGrid)" />

        <text x="22" y="28" fill="#fbbf24" font-size="14" font-weight="bold">⚡ PEDF“光-储-直-柔”+ 车网互动（V2G）直流母线与虚拟电厂实时潮流图</text>
        <text x="858" y="28" fill="#34d399" font-size="12.5" font-weight="bold" text-anchor="end">绿电自给率 ${m.selfGreenRatioPct}% · 直流免逆变提效 +${m.dcEfficiencyGainPct}%</text>

        <!-- 中央核心：DC 750V / 375V / 48V 柔性直流主母线 -->
        <rect x="80" y="152" width="720" height="38" rx="8" fill="rgba(245,158,11,0.24)" stroke="#fbbf24" stroke-width="2.2"/>
        <text x="440" y="176" fill="#fef3c7" font-size="13.5" font-weight="bold" text-anchor="middle">
          ⚡ 建筑柔性直流主母线（DC 750V 动力母线 / DC 375V 公共母线 / DC 48V 安全特低压照明传感母线）
        </text>

        <!-- 上排左：【光】屋顶TOPCon + 立面BIPV -->
        <rect x="40" y="50" width="240" height="76" rx="9" fill="rgba(16,185,129,0.22)" stroke="#10b981" stroke-width="1.6"/>
        <text x="160" y="73" fill="#ecfdf5" font-size="12.5" font-weight="bold" text-anchor="middle">☀️【光】屋顶光伏 + 立面 BIPV</text>
        <text x="160" y="93" fill="#6ee7b7" font-size="11.5" text-anchor="middle">总装机 ${m.totalPvKwp} kWp (屋顶${m.roofKwp}+幕墙${m.bipvKwp})</text>
        <text x="160" y="111" fill="#a7f3d0" font-size="10.5" text-anchor="middle">年发清洁绿电 ${m.annualPvWanKwh} 万kWh · DC/DC直入母线</text>
        <line x1="160" y1="126" x2="160" y2="152" stroke="#10b981" stroke-width="3"/>

        <!-- 上排中：【储】液冷储能舱 -->
        <rect x="320" y="50" width="240" height="76" rx="9" fill="rgba(59,130,246,0.22)" stroke="#60a5fa" stroke-width="1.6"/>
        <text x="440" y="73" fill="#eff6ff" font-size="12.5" font-weight="bold" text-anchor="middle">🔋【储】全氟己酮液冷安全储能舱</text>
        <text x="440" y="93" fill="#93c5fd" font-size="11.5" text-anchor="middle">容量 ${inp.bessKwh} kWh / 功率 ${m.bessPowerKw} kW</text>
        <text x="440" y="111" fill="#bfdbfe" font-size="10.5" text-anchor="middle">谷充峰放日均 1.35 循环 · 毫秒级黑启动备电</text>
        <line x1="440" y1="126" x2="440" y2="152" stroke="#60a5fa" stroke-width="3"/>

        <!-- 上排右：【VPP】城市虚拟电厂交易网关 -->
        <rect x="600" y="50" width="240" height="76" rx="9" fill="rgba(168,85,247,0.24)" stroke="#c084fc" stroke-width="1.6"/>
        <text x="720" y="73" fill="#faf5ff" font-size="12.5" font-weight="bold" text-anchor="middle">🌐【网】虚拟电厂 VPP 竞价网关</text>
        <text x="720" y="93" fill="#e9d5ff" font-size="11.5" text-anchor="middle">最大柔性削峰能力：${m.totalPeakShavingKw} kW</text>
        <text x="720" y="111" fill="#d8b4fe" font-size="10.5" text-anchor="middle">OpenADR 3.0 自动需求响应 · 增收 ¥${m.vppAndCapacityIncomeWan}万/年</text>
        <line x1="720" y1="126" x2="720" y2="152" stroke="#c084fc" stroke-width="3"/>

        <!-- 下排左：【直】海尔直流磁悬浮空调 + 柔性热蓄能 -->
        <rect x="40" y="218" width="245" height="96" rx="9" fill="rgba(15,23,42,0.84)" stroke="#38bdf8" stroke-width="1.5"/>
        <text x="162" y="242" fill="#e0f2fe" font-size="12" font-weight="bold" text-anchor="middle">❄️【直+柔】DC750V 直流变频磁悬浮冷站</text>
        <text x="162" y="262" fill="#7dd3fc" font-size="11" text-anchor="middle">省去变频器整流级 · 柔性让渡负荷 ${m.hvacFlexKw} kW</text>
        <text x="162" y="282" fill="#bae6fd" font-size="10.5" text-anchor="middle">海尔智能楼宇 + 霍尼韦尔 AI 预冷蓄能策略</text>
        <text x="162" y="300" fill="#34d399" font-size="10.5" text-anchor="middle">直流负载占比 ${inp.dcLoadRatioPct}% → 年附省 ${m.dcSavedWanKwh} 万kWh</text>
        <line x1="162" y1="190" x2="162" y2="218" stroke="#38bdf8" stroke-width="2.5"/>

        <!-- 下排中：【直】DC48V 安全特低压照明与 SPE 数字底座 -->
        <rect x="318" y="218" width="245" height="96" rx="9" fill="rgba(15,23,42,0.84)" stroke="#34d399" stroke-width="1.5"/>
        <text x="440" y="242" fill="#d1fae5" font-size="12" font-weight="bold" text-anchor="middle">💡【直】DC48V 全直流照明与终端网</text>
        <text x="440" y="262" fill="#6ee7b7" font-size="11" text-anchor="middle">人体可直接触摸不触电 · 零驱动电源频闪</text>
        <text x="440" y="282" fill="#a7f3d0" font-size="10.5" text-anchor="middle">河东 HDL / 视声 GVS 直流调光 + 直流风机盘管</text>
        <text x="440" y="300" fill="#fde68a" font-size="10.5" text-anchor="middle">符合 GB/T 51309 建筑光储直柔设计规范</text>
        <line x1="440" y1="190" x2="440" y2="218" stroke="#34d399" stroke-width="2.5"/>

        <!-- 下排右：【柔】地下车库 V2G 双向车网互动集群 -->
        <rect x="595" y="218" width="245" height="96" rx="9" fill="rgba(15,23,42,0.84)" stroke="#fbbf24" stroke-width="1.5"/>
        <text x="717" y="242" fill="#fef3c7" font-size="12" font-weight="bold" text-anchor="middle">🚗【柔】车库 V2G 双向充放电桩群</text>
        <text x="717" y="262" fill="#fcd34d" font-size="11" text-anchor="middle">配置 ${m.v2gPiles} 台双向桩 (总车位 ${inp.evSpaces} 个)</text>
        <text x="717" y="282" fill="#fde68a" font-size="10.5" text-anchor="middle">可调用车载反向放电池：${m.v2gFlexKw} kW</text>
        <text x="717" y="300" fill="#34d399" font-size="10.5" text-anchor="middle">峰谷套利年创收：¥${m.arbitrageIncomeWan} 万元/年</text>
        <line x1="717" y1="190" x2="717" y2="218" stroke="#fbbf24" stroke-width="2.5"/>
      </svg>
    `;
  }

  // ==================== 六、 模块状态初始化与视图渲染 ====================
  let appHooks = null;

  function ensureFutureState(st) {
    if (!st.futureMode) st.futureMode = "r2b"; // "r2b" | "pedf"
    if (!st.r2bPresetKey) st.r2bPresetKey = "chengdu_ai_hq";
    if (!st.r2bForm || !Array.isArray(st.r2bForm.selectedRobots)) {
      st.r2bForm = JSON.parse(JSON.stringify(R2B_PRESETS.chengdu_ai_hq));
    }
    if (!st.pedfPresetKey) st.pedfPresetKey = "chengdu_pedf_park";
    if (!st.pedfForm || !st.pedfForm.areaSqm) {
      st.pedfForm = JSON.parse(JSON.stringify(PEDF_PRESETS.chengdu_pedf_park));
    }
  }

  function renderOriginTag(origin, brandLine) {
    if (origin === "brand") {
      return `<span class="origin-pill-brand">🏷️ 原厂核心子线</span> <span style="font-size:12px;color:#1e293b;font-weight:600;">${esc(brandLine)}</span>`;
    }
    if (origin === "imported") {
      return `<span class="origin-pill-imported">🌍 进口精密件</span> <span style="font-size:12px;color:#334155;">${esc(brandLine)}</span>`;
    }
    return `<span class="origin-pill-domestic">🇨🇳 国产严选装备</span> <span style="font-size:12px;color:#334155;">${esc(brandLine)}</span>`;
  }

  const SIX_SEATS = [
    { id: "r2b", title: "① 🤖 机器人动线规划师 Agent", sub: "R2B具身机器人友好建筑 · 梯控Open-RMF · 水电网补给坞", activeBg: "rgba(30,58,138,0.82)" },
    { id: "pedf", title: "② ⚡ 光储直柔能源总工 Agent", sub: "BIPV光伏 · 液冷储能 · DC750V/48V直驱 · V2G虚拟电厂", activeBg: "rgba(6,95,70,0.82)" },
    { id: "isac", title: "③ 📡 通感算与安全架构师 Agent", sub: "Wi-Fi 7/毫米波隐私通感 · SPE单对以太网 · 国密零信任隔离", activeBg: "rgba(15,23,42,0.88)" },
    { id: "smt", title: "④ 🛡️ 国标强条与消防合规总监 Agent", sub: "Z3 SMT符号求解器 · 32部国标强条一票否决 · CEGIS自愈", activeBg: "rgba(127,29,29,0.82)" },
    { id: "tco", title: "⑤ 💎 阳光造价与补贴精算师 Agent", sub: "38.6万套底库穿透 · 10年TCO冰山对比 · 多城双碳补贴寻优", activeBg: "rgba(88,28,135,0.80)" },
    { id: "redteam", title: "⑥ 🎯 业主投委会红军挑刺官 Agent", sub: "CFO极限压力测试 · 炫技大屏泡沫砍削 · IRR/NPV过会决议", activeBg: "rgba(131,24,67,0.82)" }
  ];

  function renderView() {
    if (!appHooks) return;
    const root = document.getElementById("futureLabRoot");
    if (!root) return;

    const st = appHooks.getState();
    ensureFutureState(st);
    const EXTRA = window.QIANJIA_AGENT_COCKPITS;
    if (EXTRA) EXTRA.ensureExtraState(st);
    const mode = st.futureMode || "r2b";
    const r2bRes = calculateR2B(st.r2bForm);
    const pedfRes = calculatePEDF(st.pedfForm);

    let bodyHtml = "";
    if (mode === "r2b") bodyHtml = renderR2BCockpit(st, r2bRes);
    else if (mode === "pedf") bodyHtml = renderPEDFCockpit(st, pedfRes);
    else if (EXTRA) bodyHtml = EXTRA.renderSeatCockpit(mode, st);

    root.innerHTML = `
      <!-- 顶部六席总工智能体并行会审总控舱 -->
      <div class="card" style="margin-bottom:20px;background:linear-gradient(95deg,#070b14 0%,#0f2547 45%,#1e1b4b 78%,#064e3b 100%);color:#fff;border:none;">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:16px;">
          <div style="max-width:850px;">
            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
              <span class="tag tag-gold">Shared Spatial Blackboard · 六席总工智能体并行会审矩阵</span>
              <span class="tag tag-blue">神经符号 SMT 零强条违背</span>
              <span class="tag tag-green">物理世界模型 + 38.6万套造价底库驱动</span>
            </div>
            <h2 style="font-size:23px;margin-bottom:6px;">🧠 千家智建“六席总工 AI 智能体”专项设计舱与投委会决策驾驶舱</h2>
            <p style="color:#dbeafe;font-size:13.5px;line-height:1.66;">
              复刻顶尖甲级建筑设计院总工办与甲方投委会的完整制衡体系：由<strong>机器人动线师、光储微电网总工、通感算安全架构师、国标消防强审总监、阳光造价TCO精算师、业主投委会红军挑刺官</strong>六大专属 Agent 围绕共享空间数字黑板实时推演，一键完成从前沿方案生成、违规配单一票否决到砍削面子工程泡沫的全闭环！
            </p>
          </div>
          <div style="display:flex;flex-direction:column;gap:7px;min-width:245px;">
            <button class="btn btn-gold btn-sm" onclick="runSixAgentCouncil()">⚡ 一键执行六席总工 3 轮红蓝联席会审</button>
            <button class="btn btn-outline btn-sm" style="background:rgba(255,255,255,0.14);color:#fff;border-color:rgba(255,255,255,0.38);" onclick="previewFutureLabReport()">🖨️ 预览/下载当前席位报告书 (.TXT)</button>
            <div style="display:flex;gap:6px;">
              <button class="btn btn-outline btn-sm" style="flex:1;background:rgba(255,255,255,0.1);color:#fff;border-color:rgba(255,255,255,0.3);" onclick="exportFutureLabCsv()">⬇ 导出 .CSV</button>
              <button class="btn btn-emerald btn-sm" style="flex:1;" onclick="launchFutureLabRfx()">🤝 发起对接</button>
            </div>
          </div>
        </div>

        <!-- 6 席总工智能体驾驶舱矩阵切换器 (3列×2行) -->
        <div style="margin-top:16px;padding-top:14px;border-top:1px solid rgba(255,255,255,0.18);display:grid;grid-template-columns:repeat(auto-fit,minmax(275px,1fr));gap:10px;">
          ${SIX_SEATS.map((s) => {
            const act = mode === s.id;
            return `
              <div onclick="switchFutureLabMode('${s.id}')"
                style="cursor:pointer;padding:11px 14px;border-radius:10px;border:2px solid ${
                  act ? "#fbbf24" : "rgba(255,255,255,0.20)"
                };background:${act ? s.activeBg : "rgba(255,255,255,0.06)"};transition:all 0.18s;">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
                  <span style="font-size:14px;font-weight:800;color:#fff;">${s.title}</span>
                  <span class="tag ${act ? "tag-gold" : "tag-blue"}" style="font-size:10.5px;">${act ? "当前在舱" : "进入驾驶舱"}</span>
                </div>
                <div style="font-size:11.5px;color:#cbd5e1;margin-top:4px;">${s.sub}</div>
              </div>
            `;
          }).join("")}
        </div>
      </div>

      ${bodyHtml}
    `;
  }

  function renderR2BCockpit(st, res) {
    const f = st.r2bForm;
    const m = res.metrics;
    return `
      <!-- R2B 预设样板切换 -->
      <div class="card" style="margin-bottom:18px;padding:12px 16px;background:#f8fafc;">
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
          <span style="font-size:13px;font-weight:800;color:#0f172a;">⚡ 一键载入 R2B 典型建筑场景：</span>
          ${Object.values(R2B_PRESETS)
            .map(
              (p) => `
            <button class="btn btn-sm ${st.r2bPresetKey === p.key ? "btn-primary" : "btn-outline"}" onclick="loadR2BPreset('${p.key}')">
              ${esc(p.badge)}
            </button>`
            )
            .join("")}
        </div>
      </div>

      <!-- 实时动态赛博空间架构 SVG 总图 -->
      <div class="card" style="margin-bottom:20px;padding:14px;background:#0b192c;border:none;">
        ${renderR2BSvg(res)}
      </div>

      <!-- 参数推演台 + 硅基岗位勾选 -->
      <div class="grid-2" style="margin-bottom:20px;align-items:start;">
        <div class="card">
          <h3 class="card-title" style="margin-bottom:12px;">📐 一、 建筑空间物理尺度与垂直交通参数设定</h3>
          <div class="form-group" style="margin-bottom:10px;">
            <label class="form-label">项目/建筑名称</label>
            <input class="form-control" type="text" value="${esc(f.buildingName)}" onchange="updateR2BField('buildingName', this.value)" />
          </div>
          <div class="grid-2" style="gap:10px;margin-bottom:10px;">
            <div class="form-group" style="margin-bottom:0;">
              <label class="form-label">总建筑面积 (㎡)</label>
              <input class="form-control" type="number" min="3000" step="2000" value="${f.areaSqm}" onchange="updateR2BField('areaSqm', Number(this.value))" />
            </div>
            <div class="form-group" style="margin-bottom:0;">
              <label class="form-label">建筑地上层数 (层)</label>
              <input class="form-control" type="number" min="2" max="100" value="${f.floors}" onchange="updateR2BField('floors', Number(this.value))" />
            </div>
          </div>
          <div class="grid-2" style="gap:10px;margin-bottom:10px;">
            <div class="form-group" style="margin-bottom:0;">
              <label class="form-label">群控客/货电梯总数 (台)</label>
              <input class="form-control" type="number" min="1" max="60" value="${f.elevators}" onchange="updateR2BField('elevators', Number(this.value))" />
            </div>
            <div class="form-group" style="margin-bottom:0;">
              <label class="form-label">日均在楼人类规模 (人)</label>
              <input class="form-control" type="number" min="100" step="200" value="${f.dailyPeople}" onchange="updateR2BField('dailyPeople', Number(this.value))" />
            </div>
          </div>
          <div class="grid-2" style="gap:10px;margin-bottom:12px;">
            <div class="form-group" style="margin-bottom:0;">
              <label class="form-label">公共走道最小净宽 (m · 建议 ≥1.8m)</label>
              <input class="form-control" type="number" min="1.1" max="5.0" step="0.1" value="${f.corridorWidthM}" onchange="updateR2BField('corridorWidthM', Number(this.value))" />
            </div>
            <div class="form-group" style="margin-bottom:0;">
              <label class="form-label">房间/防火门最大门槛高差 (mm · 建议 0~3mm)</label>
              <input class="form-control" type="number" min="0" max="40" step="1" value="${f.thresholdMm}" onchange="updateR2BField('thresholdMm', Number(this.value))" />
            </div>
          </div>

          <!-- 4 项核心价值卡片 -->
          <div class="grid-2" style="gap:10px;">
            <div class="kpi-card" style="background:#eff6ff;border-color:#93c5fd;padding:12px;">
              <div class="kpi-label">🏆 R2B 空间友好度评级</div>
              <div class="kpi-val" style="color:#1d4ed8;font-size:22px;">${m.readinessScore} 分</div>
              <div class="kpi-sub">${esc(m.grade)}</div>
            </div>
            <div class="kpi-card" style="background:#ecfdf5;border-color:#6ee7b7;padding:12px;">
              <div class="kpi-label">🤖 核定硅基员工编制 &amp; 年替岗降本</div>
              <div class="kpi-val" style="color:#047857;font-size:22px;">${m.totalBots} 台 / 省¥${m.annualLaborSavedWan}万</div>
              <div class="kpi-sub">早高峰乘梯冲突率由 ${m.peakConflictBeforePct}% 降至 <strong>${m.peakConflictAfterPct}%</strong></div>
            </div>
            <div class="kpi-card" style="background:#fffbeb;border-color:#fcd34d;padding:12px;">
              <div class="kpi-label">🛠️ 设计期前置机电预留总造价</div>
              <div class="kpi-val" style="color:#b45309;font-size:21px;">¥${m.preBuriedCapexWan} 万元</div>
              <div class="kpi-sub">单方仅 ¥${m.preBuriedPerSqm}/㎡ · 含 ${m.dockingBays} 座水电坞+${m.autoDoorNodes} 处UWB门闸</div>
            </div>
            <div class="kpi-card" style="background:#f5f3ff;border-color:#c4b5fd;padding:12px;">
              <div class="kpi-label">💎 免除竣工后砸墙返工节省成本</div>
              <div class="kpi-val" style="color:#6d28d9;font-size:21px;">立省 ¥${m.savedReworkWan} 万</div>
              <div class="kpi-sub">后期破拆改给排水/梯控需 ¥${m.postRetrofitAvoidedWan}万 (贵 4.2 倍)</div>
            </div>
          </div>
        </div>

        <!-- 右栏：硅基员工岗位勾选 -->
        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
            <h3 class="card-title" style="margin:0;">🤖 二、 勾选拟进驻大楼的具身机器人编队（至少 ≥ 2 类）</h3>
            <span class="tag tag-blue">已配 ${res.input.fleetCount} / 6 类岗位</span>
          </div>
          <div style="display:flex;flex-direction:column;gap:9px;">
            ${ROBOT_FLEETS.map((rf) => {
              const checked = f.selectedRobots.includes(rf.id);
              const matched = res.fleetBreakdown.find((b) => b.id === rf.id);
              return `
                <div onclick="toggleR2BFleet('${rf.id}')"
                  style="cursor:pointer;border:1.5px solid ${checked ? "#2563eb" : "#e2e8f0"};background:${
                checked ? "#eff6ff" : "#fff"
              };border-radius:10px;padding:10px 12px;">
                  <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;">
                    <div style="display:flex;gap:8px;align-items:flex-start;">
                      <input type="checkbox" ${checked ? "checked" : ""} onclick="event.stopPropagation();toggleR2BFleet('${rf.id}')" style="margin-top:3px;width:15px;height:15px;accent-color:#2563eb;" />
                      <div>
                        <div style="font-weight:800;font-size:13px;color:#0f172a;">
                          <span class="tag ${checked ? "tag-blue" : "tag-gold"}" style="margin-right:4px;">${rf.code}</span>${esc(rf.name)}
                        </div>
                        <div style="font-size:11.5px;color:#334155;margin-top:3px;"><strong>建筑前置条件：</strong>${esc(rf.infraNeed)}</div>
                        <div style="font-size:11px;color:#0f766e;margin-top:2px;"><strong>生态接口：</strong>${esc(rf.brands)}</div>
                      </div>
                    </div>
                    <div style="text-align:right;min-width:86px;flex-shrink:0;">
                      <div style="font-size:12px;font-weight:800;color:#1d4ed8;">${matched ? `配 ${matched.botCount} 台` : "未启用"}</div>
                      <div style="font-size:11px;color:#059669;">${matched ? `年省¥${matched.savedLaborWan}万` : ""}</div>
                    </div>
                  </div>
                </div>
              `;
            }).join("")}
          </div>
        </div>
      </div>

      <!-- R2B 专项工程 BOM 明细表 -->
      <div class="card">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;flex-wrap:wrap;gap:8px;">
          <h3 class="card-title" style="margin:0;">📋 三、 具身机器人友好建筑（R2B）前置机电预留与空间接口阳光报价表</h3>
          <span class="tag tag-green">仅列建筑侧前置智能化与给排水供电基础设施 · 机器人本体可按需租赁或分期引入</span>
        </div>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>子目编码</th>
                <th>R2B 专项预留工程细目名称</th>
                <th>推荐品牌子产品线 / 国产进口标签</th>
                <th>数量</th>
                <th>综合单价(元)</th>
                <th>合价(万元)</th>
                <th>遵循国际/国家标准</th>
              </tr>
            </thead>
            <tbody>
              ${res.bomItems
                .map(
                  (it) => `
                <tr>
                  <td><span class="tag tag-blue">${it.code}</span></td>
                  <td style="font-weight:700;">${esc(it.name)}</td>
                  <td>${renderOriginTag(it.origin, it.brandLine)}</td>
                  <td style="font-weight:700;">${it.qty} ${esc(it.unit)}</td>
                  <td>¥${it.unitPrice.toLocaleString()}</td>
                  <td style="font-weight:800;color:#1d4ed8;">¥${(it.subtotalYuan / 10000).toFixed(2)} 万</td>
                  <td style="font-size:11.5px;color:#475569;">${esc(it.standard)}</td>
                </tr>`
                )
                .join("")}
              <tr style="background:#eff6ff;font-weight:800;">
                <td colspan="5">R2B 建筑前置机电与空间智能总线预留总造价（单方仅 ¥${m.preBuriedPerSqm}/㎡，免除后期返工损失 ¥${m.savedReworkWan} 万元）</td>
                <td style="color:#1d4ed8;font-size:15px;">¥${m.preBuriedCapexWan} 万元</td>
                <td style="color:#059669;">${esc(m.grade)}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  function renderPEDFCockpit(st, res) {
    const f = st.pedfForm;
    const m = res.metrics;
    return `
      <!-- PEDF 预设样板切换 -->
      <div class="card" style="margin-bottom:18px;padding:12px 16px;background:#f8fafc;">
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
          <span style="font-size:13px;font-weight:800;color:#0f172a;">⚡ 一键载入光储直柔 + V2G 典型建筑样板：</span>
          ${Object.values(PEDF_PRESETS)
            .map(
              (p) => `
            <button class="btn btn-sm ${st.pedfPresetKey === p.key ? "btn-emerald" : "btn-outline"}" onclick="loadPEDFPreset('${p.key}')">
              ${esc(p.badge)}
            </button>`
            )
            .join("")}
        </div>
      </div>

      <!-- 实时动态赛博微电网潮流 SVG 总图 -->
      <div class="card" style="margin-bottom:20px;padding:14px;background:#081c15;border:none;">
        ${renderPEDFSvg(res)}
      </div>

      <!-- 参数调节台 + 四本收益总账 -->
      <div class="grid-2" style="margin-bottom:20px;align-items:start;">
        <div class="card">
          <h3 class="card-title" style="margin-bottom:12px;">⚡ 一、 光储直柔（PEDF）与车网互动（V2G）容量参数配置</h3>
          <div class="form-group" style="margin-bottom:10px;">
            <label class="form-label">项目/建筑名称</label>
            <input class="form-control" type="text" value="${esc(f.buildingName)}" onchange="updatePEDFField('buildingName', this.value)" />
          </div>
          <div class="grid-2" style="gap:10px;margin-bottom:10px;">
            <div class="form-group" style="margin-bottom:0;">
              <label class="form-label">总建筑面积 (㎡)</label>
              <input class="form-control" type="number" min="5000" step="2000" value="${f.areaSqm}" onchange="updatePEDFField('areaSqm', Number(this.value))" />
            </div>
            <div class="form-group" style="margin-bottom:0;">
              <label class="form-label">屋顶可敷设光伏总面积 (㎡)</label>
              <input class="form-control" type="number" min="200" step="200" value="${f.roofAreaSqm}" onchange="updatePEDFField('roofAreaSqm', Number(this.value))" />
            </div>
          </div>
          <div class="grid-2" style="gap:10px;margin-bottom:10px;">
            <div class="form-group" style="margin-bottom:0;">
              <label class="form-label">南/西立面 BIPV 光伏幕墙面积 (㎡)</label>
              <input class="form-control" type="number" min="0" step="200" value="${f.bipvFacadeSqm}" onchange="updatePEDFField('bipvFacadeSqm', Number(this.value))" />
            </div>
            <div class="form-group" style="margin-bottom:0;">
              <label class="form-label">地下室液冷安全储能容量 (kWh)</label>
              <input class="form-control" type="number" min="100" step="100" value="${f.bessKwh}" onchange="updatePEDFField('bessKwh', Number(this.value))" />
            </div>
          </div>
          <div class="grid-2" style="gap:10px;margin-bottom:10px;">
            <div class="form-group" style="margin-bottom:0;">
              <label class="form-label">地下车库新能源车位总数 (个)</label>
              <input class="form-control" type="number" min="10" step="20" value="${f.evSpaces}" onchange="updatePEDFField('evSpaces', Number(this.value))" />
            </div>
            <div class="form-group" style="margin-bottom:0;">
              <label class="form-label">V2G 双向充放电桩配置比例 (%)</label>
              <input class="form-control" type="number" min="10" max="100" step="5" value="${f.v2gRatioPct}" onchange="updatePEDFField('v2gRatioPct', Number(this.value))" />
            </div>
          </div>
          <div class="grid-2" style="gap:10px;">
            <div class="form-group" style="margin-bottom:0;">
              <label class="form-label">建筑直流直驱负载占比 (% · 照明/空调/IT)</label>
              <input class="form-control" type="number" min="20" max="95" step="5" value="${f.dcLoadRatioPct}" onchange="updatePEDFField('dcLoadRatioPct', Number(this.value))" />
            </div>
            <div class="form-group" style="margin-bottom:0;">
              <label class="form-label">当地尖峰—低谷电度价差 (元/kWh)</label>
              <input class="form-control" type="number" min="0.3" max="2.0" step="0.05" value="${f.peakValleySpreadYuan}" onchange="updatePEDFField('peakValleySpreadYuan', Number(this.value))" />
            </div>
          </div>
        </div>

        <!-- 右栏：微电网核心产出与四本现金流收益账 -->
        <div class="card">
          <h3 class="card-title" style="margin-bottom:12px;">💰 二、 微电网容量寻优结果与“四本现金流”年度总收益账</h3>
          <div class="grid-2" style="gap:10px;margin-bottom:14px;">
            <div class="kpi-card" style="background:#ecfdf5;border-color:#6ee7b7;padding:13px;">
              <div class="kpi-label">☀️ 光伏+BIPV总装机 &amp; 年发绿电</div>
              <div class="kpi-val" style="color:#047857;font-size:22px;">${m.totalPvKwp} kWp / ${m.annualPvWanKwh}万度</div>
              <div class="kpi-sub">直流免逆变损耗额外多省电 <strong>${m.dcSavedWanKwh} 万kWh/年 (+${m.dcEfficiencyGainPct}%)</strong></div>
            </div>
            <div class="kpi-card" style="background:#eff6ff;border-color:#93c5fd;padding:13px;">
              <div class="kpi-label">⚡ 虚拟电厂最大柔性削峰能力</div>
              <div class="kpi-val" style="color:#1d4ed8;font-size:22px;">${m.totalPeakShavingKw} kW</div>
              <div class="kpi-sub">储能 ${m.bessPowerKw}kW + ${m.v2gPiles}台V2G桩 ${m.v2gFlexKw}kW + 空调柔控 ${m.hvacFlexKw}kW</div>
            </div>
            <div class="kpi-card" style="background:#fffbeb;border-color:#fcd34d;padding:13px;">
              <div class="kpi-label">🏦 四项年度综合创收/节费合计</div>
              <div class="kpi-val" style="color:#b45309;font-size:23px;">¥${m.totalAnnualBenefitWan} 万元/年</div>
              <div class="kpi-sub">建筑绿电自给率达 <strong>${m.selfGreenRatioPct}%</strong> · 年减碳 <strong>${m.co2ReducedTon} tCO₂e</strong></div>
            </div>
            <div class="kpi-card" style="background:#f5f3ff;border-color:#c4b5fd;padding:13px;">
              <div class="kpi-label">📈 光储直柔专项总投 &amp; 静态回收期</div>
              <div class="kpi-val" style="color:#6d28d9;font-size:22px;">¥${m.totalCapexWan}万 (${m.staticPaybackYears}年)</div>
              <div class="kpi-sub">10年运营期累计净收益高达 <strong>¥${m.tenYearNetProfitWan} 万元</strong></div>
            </div>
          </div>

          <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:12px 14px;font-size:12.5px;line-height:1.72;color:#1e293b;">
            <div style="font-weight:800;color:#0f172a;margin-bottom:4px;">📊 年度综合收益四维拆解（为何比传统单装光伏回报率高一倍？）：</div>
            <div>① <strong>光伏绿电自用 + 直流免逆变提效节电费：</strong>每年直接少缴电费 <strong style="color:#047857;">¥${m.pvSelfUseIncomeWan} 万元</strong>；</div>
            <div>② <strong>液冷储能 + 车库 ${m.v2gPiles} 台 V2G 双向桩尖峰低谷套利：</strong>利用 ¥${f.peakValleySpreadYuan}/kWh 价差年创收 <strong style="color:#1d4ed8;">¥${m.arbitrageIncomeWan} 万元</strong>；</div>
            <div>③ <strong>变压器减容基本电费节省 + 城市虚拟电厂 (VPP) 需求响应补贴：</strong>年增收 <strong style="color:#b45309;">¥${m.vppAndCapacityIncomeWan} 万元</strong>；</div>
            <div>④ <strong>绿电碳资产 / 绿证（GEC）核证交易收益：</strong>年增收 <strong style="color:#6d28d9;">¥${m.carbonIncomeWan} 万元</strong>。</div>
          </div>
        </div>
      </div>

      <!-- PEDF + V2G 专项 BOM 表 -->
      <div class="card">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;flex-wrap:wrap;gap:8px;">
          <h3 class="card-title" style="margin:0;">📋 三、 光储直柔（PEDF）+ 车网互动（V2G）微电网工程配置与阳光估价表</h3>
          <span class="tag tag-green">严格对标 GB/T 51309《建筑光储直柔设计规范》与 ISO 15118-20 双向充放电标准</span>
        </div>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>子目编码</th>
                <th>PEDF + V2G 微电网核心装备名称</th>
                <th>推荐品牌子产品线 / 国产进口标签</th>
                <th>规模数量</th>
                <th>综合单价(元)</th>
                <th>合价(万元)</th>
                <th>遵循国际/国家标准</th>
              </tr>
            </thead>
            <tbody>
              ${res.bomItems
                .map(
                  (it) => `
                <tr>
                  <td><span class="tag tag-green">${it.code}</span></td>
                  <td style="font-weight:700;">${esc(it.name)}</td>
                  <td>${renderOriginTag(it.origin, it.brandLine)}</td>
                  <td style="font-weight:700;">${it.qty} ${esc(it.unit)}</td>
                  <td>¥${it.unitPrice.toLocaleString()}</td>
                  <td style="font-weight:800;color:#047857;">¥${(it.subtotalYuan / 10000).toFixed(2)} 万</td>
                  <td style="font-size:11.5px;color:#475569;">${esc(it.standard)}</td>
                </tr>`
                )
                .join("")}
              <tr style="background:#ecfdf5;font-weight:800;">
                <td colspan="5">PEDF 光储直柔 + V2G 微电网系统工程总投资估算（静态回收期 ${m.staticPaybackYears} 年 · 10年净收益 ¥${m.tenYearNetProfitWan} 万元）</td>
                <td style="color:#047857;font-size:15px;">¥${m.totalCapexWan} 万元</td>
                <td style="color:#1d4ed8;">削峰能力 ${m.totalPeakShavingKw} kW</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  function mountModule(hooks) {
    appHooks = hooks;
    if (window.QIANJIA_AGENT_COCKPITS) {
      window.QIANJIA_AGENT_COCKPITS.registerHandlers(hooks, renderView);
    }

    const VALID_MODES = ["r2b", "pedf", "isac", "smt", "tco", "redteam"];
    const MODE_NAMES = {
      r2b: "① 🤖 具身机器人友好建筑（R2B）规划舱",
      pedf: "② ⚡ 光储直柔 + 车网互动（PEDF+V2G）设计舱",
      isac: "③ 📡 通感算全IP底座与零信任安全设计舱",
      smt: "④ 🛡️ 国标强条与消防合规 SMT 一票否决驾驶舱",
      tco: "⑤ 💎 千家阳光造价与多城补贴 TCO 精算驾驶舱",
      redteam: "⑥ 🎯 业主投委会红军挑刺与价值工程驾驶舱"
    };

    window.openFutureLabMode = function (modeKey) {
      const st = appHooks.getState();
      ensureFutureState(st);
      st.futureMode = VALID_MODES.includes(modeKey) ? modeKey : "r2b";
      appHooks.saveState();
      if (typeof window.appNav === "function") {
        window.appNav("futurelab");
      } else {
        renderView();
        appHooks.applyI18n();
      }
      appHooks.toast("已进入【" + MODE_NAMES[st.futureMode] + "】");
    };

    window.switchFutureLabMode = function (modeKey) {
      const st = appHooks.getState();
      ensureFutureState(st);
      st.futureMode = VALID_MODES.includes(modeKey) ? modeKey : "r2b";
      appHooks.saveState();
      renderView();
      appHooks.applyI18n();
      appHooks.toast("已切换至【" + MODE_NAMES[st.futureMode] + "】");
    };

    window.loadR2BPreset = function (key) {
      const st = appHooks.getState();
      st.r2bPresetKey = key;
      st.r2bForm = JSON.parse(JSON.stringify(R2B_PRESETS[key] || R2B_PRESETS.chengdu_ai_hq));
      appHooks.saveState();
      renderView();
      appHooks.applyI18n();
      appHooks.toast("已载入 R2B 建筑样板：" + st.r2bForm.buildingName);
    };

    window.updateR2BField = function (field, val) {
      const st = appHooks.getState();
      ensureFutureState(st);
      st.r2bForm[field] = val;
      st.r2bPresetKey = "custom";
      appHooks.saveState();
      renderView();
      appHooks.applyI18n();
    };

    window.toggleR2BFleet = function (fleetId) {
      const st = appHooks.getState();
      ensureFutureState(st);
      const arr = st.r2bForm.selectedRobots.slice();
      const idx = arr.indexOf(fleetId);
      if (idx >= 0) {
        if (arr.length <= 2) {
          appHooks.toast("R2B 专项规划提示：请至少保留 ≥ 2 类硅基机器人编队以评估多机混行调度！");
          return;
        }
        arr.splice(idx, 1);
      } else {
        arr.push(fleetId);
        arr.sort();
      }
      st.r2bForm.selectedRobots = arr;
      appHooks.saveState();
      renderView();
      appHooks.applyI18n();
    };

    window.loadPEDFPreset = function (key) {
      const st = appHooks.getState();
      st.pedfPresetKey = key;
      st.pedfForm = JSON.parse(JSON.stringify(PEDF_PRESETS[key] || PEDF_PRESETS.chengdu_pedf_park));
      appHooks.saveState();
      renderView();
      appHooks.applyI18n();
      appHooks.toast("已载入光储直柔微电网样板：" + st.pedfForm.buildingName);
    };

    window.updatePEDFField = function (field, val) {
      const st = appHooks.getState();
      ensureFutureState(st);
      st.pedfForm[field] = val;
      st.pedfPresetKey = "custom";
      appHooks.saveState();
      renderView();
      appHooks.applyI18n();
    };

    window.previewFutureLabReport = function () {
      const st = appHooks.getState();
      ensureFutureState(st);
      const lang = appHooks.getLang();
      const tFn = appHooks.t;
      const mode = st.futureMode || "r2b";
      const EXTRA = window.QIANJIA_AGENT_COCKPITS;
      let body = "";
      let rawTitle = MODE_NAMES[mode] + " — 专项审查与工程报告书";

      if (mode === "r2b" || mode === "pedf") {
        const isR2B = mode === "r2b";
        const res = isR2B ? calculateR2B(st.r2bForm) : calculatePEDF(st.pedfForm);
        const bomText = res.bomItems
          .map(
            (it, i) =>
              `${i + 1}. [${it.code}] ${tFn(it.name, lang)} | ${tFn(it.brandLine, lang)} | ${it.qty}${tFn(it.unit, lang)} × ¥${it.unitPrice} = ¥${(it.subtotalYuan / 10000).toFixed(2)}${tFn("万元", lang)} (${tFn(it.standard, lang)})`
          )
          .join("\n");
        body = isR2B
          ? `========================================================================\n${tFn("《千家智建 · 席位1：具身机器人友好建筑（R2B）前置规划与机电接口设计书》", lang)}\n========================================================================\n- ${tFn("项目名称：", lang)}${tFn(res.input.buildingName, lang)}（${res.input.areaSqm.toLocaleString()} ㎡ · ${res.input.floors}F）\n- ${tFn("R2B 空间友好度综合得分：", lang)}${res.metrics.readinessScore} / 100（${tFn(res.metrics.grade, lang)}）\n- ${tFn("前置预留总造价：", lang)}¥${res.metrics.preBuriedCapexWan} ${tFn("万元（免除后期破拆返工损失", lang)} ¥${res.metrics.savedReworkWan} ${tFn("万元）", lang)}\n\n${bomText}\n========================================================================`
          : `========================================================================\n${tFn("《千家智建 · 席位2：光储直柔（PEDF）+ 车网互动（V2G）微电网专项设计书》", lang)}\n========================================================================\n- ${tFn("项目名称：", lang)}${tFn(res.input.buildingName, lang)}（${res.input.areaSqm.toLocaleString()} ㎡）\n- ${tFn("年度四维综合收益合计：", lang)}¥${res.metrics.totalAnnualBenefitWan} ${tFn("万元/年 | 静态回收期", lang)} ${res.metrics.staticPaybackYears} ${tFn("年", lang)}\n\n${bomText}\n========================================================================`;
      } else if (EXTRA) {
        body = EXTRA.buildExtraReport(mode, st, tFn, lang);
      }

      const modalTitleEl = document.getElementById("docModalTitle");
      if (modalTitleEl) {
        modalTitleEl.textContent = tFn(rawTitle, lang);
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
          a.download = "1000home_AgentCockpit_" + mode.toUpperCase() + "_" + lang + ".txt";
          document.body.appendChild(a);
          a.click();
          a.remove();
          URL.revokeObjectURL(url);
          appHooks.toast("已下载当前语言 (" + lang + ") 总工智能体专项报告书！");
        };
      }
      const modal = document.getElementById("docModal");
      if (modal) modal.classList.add("open");
      appHooks.applyI18n();
    };

    window.exportFutureLabCsv = function () {
      const st = appHooks.getState();
      ensureFutureState(st);
      const lang = appHooks.getLang();
      const tFn = appHooks.t;
      const mode = st.futureMode || "r2b";
      const EXTRA = window.QIANJIA_AGENT_COCKPITS;
      let allRows = [];

      if (mode === "r2b" || mode === "pedf") {
        const res = mode === "r2b" ? calculateR2B(st.r2bForm) : calculatePEDF(st.pedfForm);
        allRows = [
          [tFn("子目编码", lang), tFn("工程细目名称", lang), tFn("品牌子产品线与产地标签", lang), tFn("数量", lang), tFn("单位", lang), tFn("综合单价(元)", lang), tFn("合价(万元)", lang), tFn("遵循标准", lang)],
          ...res.bomItems.map((it) => [it.code, tFn(it.name, lang), tFn(it.brandLine, lang), String(it.qty), tFn(it.unit, lang), String(it.unitPrice), (it.subtotalYuan / 10000).toFixed(2), tFn(it.standard, lang)])
        ];
      } else if (EXTRA) {
        allRows = EXTRA.buildExtraCsvRows(mode, st, tFn, lang);
      }

      const csvLines = allRows
        .map((r) => r.map((c) => '"' + String(c).replace(/"/g, '""') + '"').join(","))
        .join("\r\n");
      const blob = new Blob(["\uFEFF" + csvLines], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "1000home_AgentCockpit_" + mode.toUpperCase() + "_" + lang + ".csv";
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      appHooks.toast("已导出当前语言 (" + lang + ") 总工智能体 CSV 明细账本！");
    };

    window.launchFutureLabRfx = function () {
      const st = appHooks.getState();
      ensureFutureState(st);
      const mode = st.futureMode || "r2b";
      const EXTRA = window.QIANJIA_AGENT_COCKPITS;
      if (EXTRA) EXTRA.ensureExtraState(st);

      let projName = "成都高新区交子数智科创总部大厦";
      let totalWan = 131.26;
      let note = "经千家智建六席总工智能体并行会审通过（Z3 SMT 零强条违背 + 红军 VE 挤水分核准）。";
      if (mode === "r2b") {
        const r = calculateR2B(st.r2bForm);
        projName = r.input.buildingName + "（席位1：R2B具身机器人友好建筑前置工程）";
        totalWan = r.metrics.preBuriedCapexWan;
        note = "须原生兼容 ROS2 Open-RMF 多机器人乘梯与门闸标准，并完成清洁间嵌入式上下水DC48V充电坞施工。";
      } else if (mode === "pedf") {
        const r = calculatePEDF(st.pedfForm);
        projName = r.input.buildingName + "（席位2：PEDF光储直柔+V2G微电网工程）";
        totalWan = r.metrics.totalCapexWan;
        note = "须严格执行 GB/T 51309 建筑光储直柔设计规范，具备 OpenADR 3.0 城市虚拟电厂毫秒级并网响应能力。";
      } else if (mode === "isac" && EXTRA) {
        const r = EXTRA.calculateISAC(st.isacForm);
        projName = r.input.buildingName + "（席位3：Wi-Fi 7/SPE通感算与国密零信任底座）";
        totalWan = r.metrics.netEquivalentCapexWan;
        note = "采用 IEEE 802.3cg 单对以太网替代传统 RS485，并满足 GM/T 0028 国密二级与等保2.0三级四域微隔离。";
      } else if (mode === "smt" && EXTRA) {
        const r = EXTRA.calculateSMT(st.smtState);
        projName = "国标强条与消防生命安全 CEGIS 合规增补工程";
        totalWan = r.fixTotalWan || 69.8;
        note = "严格执行 GB 55024-2022、GB 55015-2021 与 GB 50116 强条形式化清标要求，杜绝非耐火混线与PoE功率虚标。";
      } else if (mode === "tco" && EXTRA) {
        const r = EXTRA.calculateTCO(st.tcoForm);
        projName = "千家阳光开放协议优选总包（扣减补贴后净首购）";
        totalWan = r.openPlan.netCapexWan;
        note = "要求全线采用 BACnet-SC/KNX/Matter 原生开放协议，严禁私有协议锁死后期扩容接口费。";
      } else if (mode === "redteam" && EXTRA) {
        const r = EXTRA.calculateRedTeam(st.redTeamForm);
        projName = "经甲方投委会红军挑刺官 VE 瘦身核准总包标段";
        totalWan = r.metrics.netCapexAfterSubWan;
        note = "已砍除 ¥" + r.metrics.veSavedWan + " 万无收益炫技大屏泡沫，核心冷热源群控与安全强条 100% 锁定。";
      }

      st.matchmakingList.unshift({
        rfxId: "RFX-6AGENT-" + Math.floor(100 + Math.random() * 899),
        linkedQuoteId: "Q-COM-FLG",
        projectName: projName,
        industry: MODE_NAMES[mode] || "六席总工AI驾驶舱核准标段",
        city: "成都 / 广州",
        ownerOrg: st.user && st.user.loggedIn ? st.user.org : "项目投委会与总工办联合工作组",
        createdAt: new Date().toLocaleString("zh-CN", { hour12: false }),
        deadline: "2026-12-31 18:00",
        budgetEstimate: "阳光核定专项工程净预算 ¥" + totalWan + " 万元",
        invitedBrands: ["施耐德电气", "霍尼韦尔", "海尔智能楼宇", "康普 (CommScope)", "海康威视", "深圳达实", "河东科技 (HDL)", "视声智能"],
        invitedIntegrators: [
          "千家智建成都高新总部·未来建筑标准联合体（鞠总/冯总团队）",
          "佳都科技集团股份有限公司",
          "深圳达实智能股份有限公司"
        ],
        specialNote: note,
        status: "开放响应中（六席总工Agent联席签章标段）",
        responses: []
      });
      appHooks.saveState();
      if (typeof window.appNav === "function") window.appNav("matchmaking");
      appHooks.toast("已将【" + MODE_NAMES[mode] + "】核定标段推送至项目需求对接大厅！");
    };
  }

  return {
    R2B_PRESETS,
    ROBOT_FLEETS,
    PEDF_PRESETS,
    calculateR2B,
    calculatePEDF,
    mountModule,
    renderView
  };
})();
