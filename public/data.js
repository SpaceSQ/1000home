// ============================================================================
// 千家智建 1000home.com — 核心行业真值模拟数据库 (Data Layer)
// 依托千家智客 26 年行业数据 (千家品牌实验室 · 方快3 · 报价优选 · 安装优选 · 供应链顾问)
// ============================================================================

window.QIANJIA_DATA = {
  platformStats: {
    foundedYear: 1998,
    serviceYears: 26,
    cibisSessions: 27,
    monitoredBrands: "10,000+",
    integratorCount: "210,000",
    historicalSchemes: "386,500+",
    membershipFeeUSD: 5000,
    membershipFeeCNY: 36000
  },

  // 九大核心关联供应厂商品牌库（含市场合理销售报价策略，杜绝低价恶意竞争）
  brands: [
    {
      id: "honeywell",
      name: "霍尼韦尔（Honeywell）",
      category: "楼宇自控系统 (BA)",
      subsystemCode: "BA",
      origin: "跨国旗舰 · 千家品牌奖十佳",
      brandIndex: 495,
      protocols: ["BACnet/IP", "Niagara N4", "Brick v1.5", "ASHRAE 36"],
      repProducts: "WEBs-N4 楼控平台 / WEB-8000 网络控制器 / Spyder DDC / 动态平衡电动水阀",
      pricePolicy: "官方项目市场指导价（含18%合理技术服务与品牌溢价，严禁低于基准-15%恶意倾销）",
      unitBenchmark: "¥1,680 / 标准监控点位（含控制器与传感器均摊）",
      leadTime: "2–4 周（大中华区现货仓）",
      warranty: "3 年原厂质保 + 远程诊断"
    },
    {
      id: "haier",
      name: "海尔智能楼宇（Haier）",
      category: "楼宇自控与高效机房 (BA/HVAC)",
      subsystemCode: "BA",
      origin: "国产领军 · 磁悬浮节能冠军",
      brandIndex: 491,
      protocols: ["BACnet", "Modbus-TCP", "Project Haystack 5"],
      repProducts: "海尔磁悬浮中央空调智控云平台 / MetaBuilding 智控一体机 / 高效冷站AI群控柜",
      pricePolicy: "阳光集采销售价（综合COP节能承诺达标保障，拒绝偷减传感器配置）",
      unitBenchmark: "¥1,350 / 标准监控与冷站联动点位",
      leadTime: "2–3 周（青岛/全国区域仓）",
      warranty: "5 年核心部件质保 + 能效跟踪"
    },
    {
      id: "commscope",
      name: "康普（CommScope）",
      category: "综合布线系统 (PDS)",
      subsystemCode: "PDS",
      origin: "全球布线标杆 · SYSTIMAX",
      brandIndex: 493,
      protocols: ["Cat6A 10GBASE-T", "OM4 万兆光纤", "AIM 智能配线管理"],
      repProducts: "SYSTIMAX GigaSPEED X10D 超六类低烟无卤铜缆 / LazrSPEED OM4 主干光缆 / 模块化配线架",
      pricePolicy: "项目备案保护市场价（全链路25年系统性能质保认证，杜绝假线贴牌低价扰市）",
      unitBenchmark: "¥495 / 万兆信息点（线缆+模块+配线架主材均摊）",
      leadTime: "1–3 周（苏州工厂直发）",
      warranty: "25 年原厂链路认证质保"
    },
    {
      id: "enjoylink",
      name: "欢联（ENJOYLink）",
      category: "综合布线系统 (PDS)",
      subsystemCode: "PDS",
      origin: "国货严选 · 十大综合布线品牌",
      brandIndex: 478,
      protocols: ["GB 50311 国标超六类/六类", "数据中心预端接 MPO/MTP"],
      repProducts: "欢联超六类低烟无卤工程双绞线 / 数据机房高密度预端接光配箱 / 电子配线架",
      pricePolicy: "高性价比透明市场价（足米纯无氧铜国标检定，保留集成商合理施工毛利空间）",
      unitBenchmark: "¥320 / 标准六类/超六类信息点",
      leadTime: "3–7 天（广东基地现货极速发运）",
      warranty: "20 年系统应用质保"
    },
    {
      id: "hikvision",
      name: "海康威视（Hikvision）",
      category: "智慧安防视频监控 (CCTV)",
      subsystemCode: "SEC",
      origin: "全球安防龙头 · AI视觉底座",
      brandIndex: 496,
      protocols: ["GB/T 28181", "ONVIF", "RTSP", "观澜多模态安防大模型"],
      repProducts: "超脑 AI NVR 存储分析一体机 / 400万双目全彩结构化摄像机 / 周界热成像与大屏拼控",
      pricePolicy: "项目授权标准采购价（含AI算法授权与网络安全加固，杜绝渠道串货裸机低价）",
      unitBenchmark: "¥1,560 / 智能高清监控点（含前端+超脑存储+交换均摊）",
      leadTime: "1–2 周（全国省会分拨仓）",
      warranty: "3 年整机质保"
    },
    {
      id: "dashi",
      name: "深圳达实（达实智能）",
      category: "门禁控制与智慧通行 (ACS)",
      subsystemCode: "ACS",
      origin: "A股上市标杆 (002421) · 自主可控",
      brandIndex: 489,
      protocols: ["达实 AIoT V6", "国密CPU卡/人脸识别", "电梯目的层群控协议"],
      repProducts: "达实 AIoT 智能物联网管控平台 / C3系列国密人脸识别门禁终端 / 速通闸与派梯联动器",
      pricePolicy: "项目报备市场销售价（软硬一体原厂驻地联调支持，保障高并发通行稳定性）",
      unitBenchmark: "¥4,280 / 标准智慧门禁/通道点位（含控制器与平台软件分摊）",
      leadTime: "1–2 周（深圳总部直供）",
      warranty: "3 年质保 + 终身软件安全补丁"
    },
    {
      id: "schneider",
      name: "施耐德电气（Schneider）",
      category: "建筑能源管理与智配电 (EMS)",
      subsystemCode: "EMS",
      origin: "全球能效与双碳领军",
      brandIndex: 495,
      protocols: ["IEC 61850", "Modbus", "财会〔2025〕34号范围1/2碳直测", "LEED v5"],
      repProducts: "EcoStruxure PME 电能与碳排管理系统 / PM5000 智能电力仪表 / PowerTag 无线电能微断",
      pricePolicy: "透明行业大客户销售价（满足财政部与ISSB可审计直接计量精度，拒绝低精度劣质表计）",
      unitBenchmark: "¥2,450 / 智能配电与分项能耗碳监测回路",
      leadTime: "2–4 周",
      warranty: "3 年原厂质保 + 年度碳核算校准"
    },
    {
      id: "hdl",
      name: "河东科技（HDL）",
      category: "智能照明解决方案 (Lighting)",
      subsystemCode: "LGT",
      origin: "全球 KNX 组织核心成员 · 广州名企",
      brandIndex: 485,
      protocols: ["KNX 国际标准", "HDL Buspro", "DALI-2 数字调光"],
      repProducts: "HDL KNX/DALI-2 智能调光驱动模块 / 微波恒照度存在传感器 / 智绚系列液晶场景面板",
      pricePolicy: "工程规范市场销售价（含DALI灯具曲线调校指导，保障公共建筑30%+照明节电率）",
      unitBenchmark: "¥1,180 / 智能照明控制回路",
      leadTime: "1–2 周（广州番禺智造基地直发）",
      warranty: "3 年原厂质保"
    },
    {
      id: "gvs",
      name: "视声智能（GVS 视声）",
      category: "智能家居与智慧空间交互 (Space/Ward)",
      subsystemCode: "SPC",
      origin: "北交所上市 (870976) · KNX与医护交互专家",
      brandIndex: 482,
      protocols: ["KNX 标准", "K-Bus", "数字医护SIP对讲", "Matter网关兼容"],
      repProducts: "GVS 10.1寸智慧空间全面屏中控 / 数字医护对讲主机与病床分机 / 高管室及人才公寓客控屏",
      pricePolicy: "分级项目市场报价（覆盖商业行政层、智慧病房与园区人才公寓一体化空间交互）",
      unitBenchmark: "¥2,680 / 智慧交互标准空间单元（病房/行政室/公寓套间）",
      leadTime: "1–2 周（广州黄埔总部基地）",
      warranty: "3 年原厂质保"
    }
  ],

  // 推荐本地系统集成服务商库（默认广州三大A股上市集成巨头，同步支持切换成都共创基地）
  integratorsByCity: {
    "广州": [
      {
        id: "pcitech",
        name: "佳都科技集团股份有限公司",
        stock: "600728.SH（A股主板上市）",
        city: "广州 · 天河智慧城",
        score532: 492,
        level: "AAA 级（千家全国系统集成50强前列）",
        qualifications: "电子与智能化工程专业承包一级 · 建筑智能化系统设计专项甲级 · 信息系统建设和服务能力四级(CS4)",
        strengths: "超大型商业综合体、超高层写字楼、轨道交通枢纽、城市级AI数字孪生平台总包交付",
        cases: "佳都智慧大厦、广州白云国际机场综合枢纽、粤港澳大湾区金融城多座超甲级地标",
        serviceFeeRange: "设备采购总价的 13.5% – 16.0%（含深化出图、隐蔽管线辅材安装、跨系统BIM/Brick联调、2年驻场级维保）",
        contactDept: "智慧建筑与政企大客户事业部（支持在线接收【项目需求对接】并提交响应书）"
      },
      {
        id: "gosuncn",
        name: "高新兴科技集团股份有限公司",
        stock: "300098.SZ（深交所创业板上市）",
        city: "广州 · 黄埔科学城",
        score532: 486,
        level: "AAA 级（千家广东省系统集成领军企业）",
        qualifications: "电子与智能化工程专业承包一级 · 安防工程企业设计施工维护能力一级 · CMMI 5级全球认证",
        strengths: "高科技智算产业园、政企总部安全管控、立体化AI视频与物联网感知底座集成",
        cases: "高新兴中新知识城智慧园区、广州多座大型政企研发总部与智慧警务/安防示范工程",
        serviceFeeRange: "设备采购总价的 12.8% – 15.2%（含现场施工组织、物联网安全加固、第三方检测验收与维保）",
        contactDept: "智慧城市与智能建筑集成交付中心（支持在线提交响应书）"
      },
      {
        id: "hongjing",
        name: "广东宏景科技股份有限公司",
        stock: "301396.SZ（深交所创业板上市）",
        city: "广州 · 黄埔科学城",
        score532: 483,
        level: "AAA 级（千家华南智慧医院与园区标杆集成商）",
        qualifications: "电子与智能化工程专业承包一级 · 建筑智能化系统设计专项甲级 · 机电工程施工资质",
        strengths: "大型三甲综合医院新院区、生物医药园区、商业写字楼及既有公共建筑绿色节能改造",
        cases: "广东省内十余家大型三甲医院智慧院区、大湾区生物医药科创园、珠江新城多栋甲级楼宇",
        serviceFeeRange: "设备采购总价的 12.5% – 14.8%（含医疗洁净区/园区专项施工、BA节能调优与维保）",
        contactDept: "智慧医疗与智慧建筑工程事业部（支持在线提交响应书）"
      }
    ],
    "成都": [
      {
        id: "cd_ju_partner",
        name: "成都千家智建标准集成实证中心（鞠总领衔本地标杆集成团队）",
        stock: "千家智建成都“铁三角”核心共创方",
        city: "成都 · 高新区天府软件园 / 新川科技园",
        score532: 490,
        level: "AAA 级（千家智建西南首席标准交付样板基地）",
        qualifications: "电子与智能化工程专业承包一级 · 建筑智能化设计甲级 · 绿色低碳机电改造认证",
        strengths: "西南商业综合体、公共机构建筑、产业园区一体化集成安装与建成后空间智能体 ESG 运维",
        cases: "成都高新区多座甲级写字楼、天府新区大型商业与公共医疗教育智能化标杆工程",
        serviceFeeRange: "设备采购总价的 12.0% – 14.5%（执行千家智建成都透明工时定额标尺，杜绝恶意增项）",
        contactDept: "成都铁三角集成交付中心（4小时极速本地勘查响应）"
      },
      {
        id: "cd_sw_tech",
        name: "四川川大智胜系统集成有限公司",
        stock: "西南高校背景知名集成商",
        city: "成都 · 武侯区",
        score532: 479,
        level: "AAA 级（千家四川省系统集成50强）",
        qualifications: "电子与智能化一级 · 涉密与大型公建集成资质",
        strengths: "大型科教文卫公共建筑、交通枢纽与三维视觉安防集成",
        cases: "四川多所高校智慧校园、大型文博场馆与公共服务中心智能化项目",
        serviceFeeRange: "设备采购总价的 13.0% – 15.5%",
        contactDept: "智能建筑工程部"
      },
      {
        id: "cd_west_green",
        name: "中建西勘院 / 西南绿色智慧工程联合服务商",
        stock: "央国企西南生态协作伙伴",
        city: "成都 · 成华/高新",
        score532: 481,
        level: "AAA 级",
        qualifications: "工程设计综合甲级联动 · 智能化专项一级",
        strengths: "超大型公建EPC总包协同、既有公共建筑节能降碳改造",
        cases: "成渝双城经济圈多个近零碳园区与大型医院综合体",
        serviceFeeRange: "设备采购总价的 13.2% – 15.8%",
        contactDept: "绿色智慧建造中心"
      }
    ]
  },

  // 三个不同行业类型用户在线提交需求 DEMO 预设模板
  industryPresets: {
    commercial: {
      id: "commercial",
      badge: "行业场景一：超高层写字楼与商业综合体",
      industryName: "商业地产与甲级写字楼",
      projectName: "广州琶洲·粤港澳数智金融中心综合体",
      ownerOrg: "广州越秀数智商业置业有限公司",
      city: "广州",
      areaSqm: 128000,
      floors: "地上42层 / 地下4层（裙楼商业6层 + 塔楼超甲级办公36层）",
      certTarget: "国标三星级绿色建筑 + LEED v5 BD+C 金级认证",
      tier: "standard",
      requirementDesc: "总建面12.8万㎡超高层金融总部综合体，需建设高可靠万兆骨干网、高效磁悬浮冷站群控与VAV变风量楼控、人脸无感速通派梯联动、公共区域KNX恒照度智能调光、高管行政层智慧空间交互，以及满足范围1/2直接碳计量的能源管理系统，杜绝低价漏项，要求输出可直接用于招标的产品清单与广州本地前三强集成商推荐。",
      standardsApplied: [
        "《建筑电气与智能化通用规范》GB 55024-2022（全文强条 100% 通过）",
        "《智能建筑设计标准》GB 50314-2015 第7章（办公建筑甲级配置）与第10章（商场建筑）",
        "《绿色建筑评价标准》GB/T 50378-2019（2024修订版）第7.1.2条分区精细照明与空调自控",
        "USGBC LEED v5（脱碳权重50%）+ ASHRAE Guideline 36-2024 高性能VAV控制序列"
      ],
      aiSummary: "针对 128,000㎡ 超高层金融商业综合体，千家智建垂类大模型自动规避“办公区与商业裙楼冷热负荷混控”常见设计缺陷，采用【霍尼韦尔 WEBs-N4 楼控 + 海尔磁悬浮冷站智控】双强组合，主干采用【康普超六类万兆布线 + 欢联辅区布线】兼顾性能与投资性价比，配置【深圳达实人脸派梯联动】化解早高峰电梯拥堵，并由【施耐德 PME】实现分租户碳排直测。",
      bomItems: [
        {
          subsystem: "建筑设备管理系统（BA楼宇自控与高效冷站）",
          brands: ["霍尼韦尔（Honeywell）", "海尔智能楼宇（Haier）"],
          specModel: "Honeywell WEBs-N4 网络控制器 + Spyder VAV 控制器；海尔磁悬浮高效冷站 AI 群控系统（含冷热量/温湿度传感器与电动调节阀）",
          qty: "2,850 点",
          unitPrice: 1580,
          subtotal: 4503000,
          marginNote: "含原厂协议开放授权与16%合理毛利，预期空调节电 24%"
        },
        {
          subsystem: "信息设施系统（万兆综合布线系统 PDS）",
          brands: ["康普（CommScope）", "欢联（ENJOYLink）"],
          specModel: "核心金融交易层采用康普 SYSTIMAX Cat6A 低烟无卤万兆系统 + OM4 光纤主干；裙楼及车库采用欢联超六类国标工程布线系统",
          qty: "9,600 点",
          unitPrice: 425,
          subtotal: 4080000,
          marginNote: "含25年/20年链路认证质保，杜绝非标回收铜低价线缆"
        },
        {
          subsystem: "公共安全系统（AI全彩视频安防监控 CCTV）",
          brands: ["海康威视（Hikvision）"],
          specModel: "海康威视 DeepinMind 超脑 AI NVR 集群 + 400万双目全彩结构化枪球摄像机 + 高空抛物/消防通道占用智能预警平台",
          qty: "1,420 路",
          unitPrice: 1560,
          subtotal: 2215200,
          marginNote: "含90天视频存储阵列与安防中心解码拼控屏"
        },
        {
          subsystem: "智慧通行与门禁派梯系统（ACS）",
          brands: ["深圳达实（达实智能）"],
          specModel: "达实 AIoT V6 管控平台 + 大堂18通道无感人脸速通摆闸 + C3国密门禁控制器 + 24部高速电梯目的层联动系统",
          qty: "480 套/通道",
          unitPrice: 4350,
          subtotal: 2088000,
          marginNote: "早高峰候梯时间缩短 35%，支持访客二维码/数字工牌一卡通"
        },
        {
          subsystem: "建筑能源管理与碳排直测系统（EMS）",
          brands: ["施耐德电气（Schneider）"],
          specModel: "施耐德 EcoStruxure PME 电能与碳排管理软件 + PM5350 精密电力仪表 + 分楼层智能远传水电冷计量网关",
          qty: "620 回路",
          unitPrice: 2450,
          subtotal: 1519000,
          marginNote: "原生输出符合财会〔2025〕34号与 LEED v5 直接计量审计底稿"
        },
        {
          subsystem: "公共区域智能照明控制系统（Smart Lighting）",
          brands: ["河东科技（HDL）"],
          specModel: "HDL KNX/DALI-2 智能调光模块 + 大堂天幕恒照度传感器 + 电梯厅/地下车库微波移动感应调光网络",
          qty: "1,380 回路",
          unitPrice: 1180,
          subtotal: 1628400,
          marginNote: "地下车库与公区照明综合节电率 ≥ 38%"
        },
        {
          subsystem: "高管行政层与VIP会议智慧空间交互（Smart Space）",
          brands: ["视声智能（GVS 视声）"],
          specModel: "视声 GVS 10.1寸 KNX 全面屏智慧中控终端（空调/新风/电动遮阳/灯光/会议模式一键联动）",
          qty: "210 间",
          unitPrice: 2750,
          subtotal: 577500,
          marginNote: "原生输出 Brick Schema 空间语义拓扑，零成本对接运维智能体"
        }
      ],
      integrationRateMin: 0.132,
      integrationRateMax: 0.155
    },

    hospital: {
      id: "hospital",
      badge: "行业场景二：大型三甲综合智慧医院",
      industryName: "医疗卫健与三甲综合医院",
      projectName: "广州国际智慧医疗医学中心新建院区",
      ownerOrg: "岭南健康医疗投资管理集团",
      city: "广州",
      areaSqm: 96000,
      floors: "门诊医技综合楼6层 + 第一/第二住院大楼18层（1,200床）+ 地下3层",
      certTarget: "GB 50314 医疗建筑最高等级 + 国家医院智慧管理分级三级 + WELL v2 金级",
      tier: "standard",
      requirementDesc: "新建9.6万㎡三甲综合医院（1200张床位、24间百级/千级洁净手术室、ICU重症中心），重点保障洁净区温湿度压差毫秒级精准自控、医疗影像PACS万兆零丢包传输、婴儿防盗与重点科室门禁管控、病房床旁智慧交互医护对讲及医院特种能耗精细化管理。",
      standardsApplied: [
        "《建筑电气与智能化通用规范》GB 55024-2022（医疗IT隔离电源与消防应急强条校验通过）",
        "《智能建筑设计标准》GB 50314-2015 第9章（医疗建筑专项配置）与《综合医院建筑设计规范》GB 51039",
        "IWBI WELL v2 空气（A01/A08 实时PM2.5/CO2/TVOC传感器实测）与光环境昼夜节律标准",
        "张宜主编《建筑智能化技术招标书范本》医疗弱电防漏项核验清单"
      ],
      aiSummary: "针对医疗院区7×24小时生命安全高可靠要求，千家智建重点强化【霍尼韦尔洁净手术部温湿度压差DDC精准闭环 + 海尔医疗磁悬浮净化冷源】，影像科采用【康普屏蔽万兆Cat6A光纤到诊室】，全院部署【深圳达实智慧医院手术室/ICU门禁与医护通行系统】及【视声 GVS 智慧病房医护对讲与床旁交互系统】。",
      bomItems: [
        {
          subsystem: "医疗洁净空调与全院楼宇自控系统（Medical BA）",
          brands: ["霍尼韦尔（Honeywell）", "海尔智能楼宇（Haier）"],
          specModel: "Honeywell 医疗专用高速压差温湿度 DDC 控制箱 + 海尔医疗净化空调群控系统（覆盖24间手术室、ICU、负压隔离病房）",
          qty: "3,100 点",
          unitPrice: 1760,
          subtotal: 5456000,
          marginNote: "压差控制精度 ±1Pa，满足三甲医院洁净手术部严苛验收"
        },
        {
          subsystem: "医疗万兆屏蔽综合布线系统（Medical PDS）",
          brands: ["康普（CommScope）", "欢联（ENJOYLink）"],
          specModel: "影像科CT/MR及核心机房采用康普超六类全屏蔽抗电磁干扰系统；行政及普通病房采用欢联低烟无卤抗菌护套六类布线系统",
          qty: "8,800 点",
          unitPrice: 440,
          subtotal: 3872000,
          marginNote: "全面屏蔽核磁/大型检验设备电磁干扰，PACS秒级调阅"
        },
        {
          subsystem: "平安医院AI安防监控与医患安全预警（Security）",
          brands: ["海康威视（Hikvision）"],
          specModel: "海康威视平安医院 AI 超脑平台 + 急诊/药房/财务高敏区全彩音频拾音摄像机 + 毒麻药品库双人核验监控",
          qty: "1,650 路",
          unitPrice: 1620,
          subtotal: 2673000,
          marginNote: "符合卫健委与公安部《医院安全秩序管理规定》全部硬性点位"
        },
        {
          subsystem: "ICU/手术部洁净门禁与探视通行控制（Medical ACS）",
          brands: ["深圳达实（达实智能）"],
          specModel: "达实智慧医院物联网管控平台 + 手术部刷手服/人脸门禁终端 + 住院部探视管理速通闸与污物梯/医护梯专控",
          qty: "560 套",
          unitPrice: 4480,
          subtotal: 2508800,
          marginNote: "达实拥有全国数百家三甲医院洁净区与门禁标杆案例"
        },
        {
          subsystem: "医院分科室能效与医疗用电安全管理（Medical EMS）",
          brands: ["施耐德电气（Schneider）"],
          specModel: "施耐德 EcoStruxure 医疗能效与谐波监测系统 + 智能电力仪表 + 蒸汽/医用气体/冷热量分科室精细核算网关",
          qty: "740 回路",
          unitPrice: 2580,
          subtotal: 1909200,
          marginNote: "支撑三级公立医院绩效考核（国考）万元收入能耗指标下降"
        },
        {
          subsystem: "门诊大厅与住院走廊昼夜节律智能照明（Lighting）",
          brands: ["河东科技（HDL）"],
          specModel: "HDL KNX 医疗护眼无频闪调光系统（夜间查房微光20%模式、日间自然采光联动）",
          qty: "1,250 回路",
          unitPrice: 1220,
          subtotal: 1525000,
          marginNote: "符合 WELL v2 光环境舒适度得分点，改善患者睡眠康复体验"
        },
        {
          subsystem: "智慧病房数字医护对讲与空间交互系统（Smart Ward）",
          brands: ["视声智能（GVS 视声）"],
          specModel: "视声 GVS 数字IP医护对讲主机 + 1200床病床分机 + 病房门口信息屏 + 卫生间防跌倒紧急呼叫与病房灯光窗帘联动",
          qty: "1,200 床/间",
          unitPrice: 2450,
          subtotal: 2940000,
          marginNote: "HIS系统无缝对接，护士站大屏与走廊屏毫秒级呼叫同步"
        }
      ],
      integrationRateMin: 0.135,
      integrationRateMax: 0.158
    },

    park: {
      id: "park",
      badge: "行业场景三：近零碳AI智算与科创产业园",
      industryName: "高科技产业园与绿色数据中心",
      projectName: "大湾区/天府近零碳AI科创总部产业园",
      ownerOrg: "高新科技产业园开发运营股份有限公司",
      city: "广州",
      areaSqm: 165000,
      floors: "8栋独栋研发总部楼 + 1座园区智算中心机房楼 + 2栋专家人才公寓",
      certTarget: "省级近零碳排放园区试点 + 国标三星绿建 + 财会〔2025〕34号ESG气候披露示范",
      tier: "standard",
      requirementDesc: "总建面16.5万㎡新一代AI与生物医药产业园，包含高密机房、研发办公与400套高端人才公寓，要求实现园区级冷热电储一体化监控、全园区万兆光铜网络、无人值守周界安防、刷脸一码通园、智能路灯与公区照明，以及人才公寓全屋智能客控，建成后需直接由千家空间智能体持续开展ESG碳资产托管。",
      standardsApplied: [
        "《建筑电气与智能化通用规范》GB 55024-2022 & 《建筑节能与可再生能源利用通用规范》GB 55015-2021",
        "《智能建筑设计标准》GB 50314-2015 第18章（通用工业与园区建筑）及第4.7节（机房工程）",
        "财政部等九部委《企业可持续披露准则第1号——气候（试行）》（财会〔2025〕34号）直接碳计量要求",
        "Brick Schema v1.5 + Project Haystack 5 园区级数字孪生自描述本体规范"
      ],
      aiSummary: "针对 165,000㎡ 多业态复合科创园区，千家智建采用“园区级数字孪生底座 + 分业态最优品牌组合”策略：【海尔磁悬浮集中能源站 + 霍尼韦尔跨楼栋BA】控住最大空调能耗，智算机房与研发楼采用【欢联高密预端接光配 + 康普核心万兆主干】，园区碳账本采用【施耐德 EcoStruxure 微网与碳直测系统】，400套专家公寓标配【视声 GVS 智慧公寓中控】。",
      bomItems: [
        {
          subsystem: "园区集中能源站与跨楼栋楼宇自控（Campus BA）",
          brands: ["海尔智能楼宇（Haier）", "霍尼韦尔（Honeywell）"],
          specModel: "海尔磁悬浮区域能源站群控系统 + Honeywell 跨8栋研发楼分布式 DDC 控制网络与机房精密环控监测",
          qty: "3,450 点",
          unitPrice: 1460,
          subtotal: 5037000,
          marginNote: "园区智算机房 PUE 辅助优化至 ≤1.22，综合制冷节能 28%"
        },
        {
          subsystem: "园区万兆全光/铜缆与智算机房布线（Campus PDS）",
          brands: ["欢联（ENJOYLink）", "康普（CommScope）"],
          specModel: "智算机房采用欢联 MPO/MTP 高密度预端接光配系统 + 园区跨楼栋康普室外铠装万兆光缆与研发工位超六类信息点",
          qty: "12,400 点",
          unitPrice: 365,
          subtotal: 4526000,
          marginNote: "充分发挥头部国货与国际品牌混搭优势，节省主材成本18%且零性能妥协"
        },
        {
          subsystem: "园区周界无人值守AI安防与高空鹰眼（Campus CCTV）",
          brands: ["海康威视（Hikvision）"],
          specModel: "海康威视园区全景鹰眼摄像机 + 周界雷达视频融合报警 + 电瓶车禁入电梯/园区违停AI巡检平台",
          qty: "1,860 路",
          unitPrice: 1520,
          subtotal: 2827200,
          marginNote: "减少园区夜间巡逻安保人力 40%，报警准确率 >97%"
        },
        {
          subsystem: "园区一码通行、车行道闸与企业分权门禁（ACS）",
          brands: ["深圳达实（达实智能）"],
          specModel: "达实多租户园区 AIoT 平台（支持入驻企业独立子后台授权）+ 8栋大堂速通门 + 地下车库无人值守车牌识别与访客预约",
          qty: "640 套",
          unitPrice: 4180,
          subtotal: 2675200,
          marginNote: "支持入驻科创企业拎包入驻独立管理员工门禁与考勤"
        },
        {
          subsystem: "近零碳园区光储直柔与ESG碳排管理中台（Carbon EMS）",
          brands: ["施耐德电气（Schneider）"],
          specModel: "施耐德 EcoStruxure 微电网与园区碳资产管理平台 + 屋顶光伏/储能柜/充电桩/分企业电表全链路碳流追踪",
          qty: "880 回路",
          unitPrice: 2420,
          subtotal: 2129600,
          marginNote: "一键导出园区级及每家入驻企业的年度范围2绿电抵扣与碳盘查报告"
        },
        {
          subsystem: "园区智慧路灯、景观与研发公区照明控制（Lighting）",
          brands: ["河东科技（HDL）"],
          specModel: "HDL KNX 跨楼栋公区智能照明网关 + 园区天文时钟经纬度景观调光控制箱 + 共享会议室场景控制",
          qty: "1,680 回路",
          unitPrice: 1120,
          subtotal: 1881600,
          marginNote: "按日出日落与人流密度自动调光，年省照明电费超 45 万元"
        },
        {
          subsystem: "专家人才公寓全屋智能交互系统（400套精装公寓）",
          brands: ["视声智能（GVS 视声）"],
          specModel: "视声 GVS 智慧公寓套间方案（智能门锁联动、玄关一键迎宾/离家断电、温控面板、电动窗帘与物业报修屏）",
          qty: "400 套间",
          unitPrice: 3280,
          subtotal: 1312000,
          marginNote: "大幅提升园区高端AI人才公寓租金溢价与入住率，退租一键重置权限"
        }
      ],
      integrationRateMin: 0.128,
      integrationRateMax: 0.150
    }
  },

  // 国家级国标起草人泰斗智库 & 成都铁三角专家团队（用于 AI+专家 HITL 介入支持）
  experts: [
    { name: "向忠宏", role: "千家智建总架构师 · 核心顾问", title: "千家智客创始人、CIBIS峰会总策划，曾任国寿嘉园/万科/朗诗/施耐德等数十家名企顾问", specialty: "顶层架构、品牌选型与供应链金融" },
    { name: "程大章", role: "绿色建筑国家级智库泰斗", title: "同济大学教授/博导，《智能建筑施工及验收规范》《智能建筑评估标准》主编", specialty: "大型公建顶层设计与绿建验收把关" },
    { name: "张文才", role: "智能建筑国家级智库泰斗", title: "中国建筑设计研究院副总工、住建部建筑智能化专委会主任委员，《智能建筑设计标准》编审", specialty: "GB 50314 国标合规与超高层/场馆审定" },
    { name: "张 宜", role: "综合布线与招采规范泰斗", title: "中建标协信息通信专委会秘书长，《综合布线系统工程设计规范》及《建筑智能化技术招标书范本》主编", specialty: "万兆布线架构与标准招标书审查" },
    { name: "赵哲身", role: "建筑节能与BAS智库泰斗", title: "上海大学教授、国务院特殊津贴专家，统稿住建部《建筑节能智能化技术导则》", specialty: "楼宇自控神经网络建模与冷站深度节能" },
    { name: "冯总专家团", role: "成都共创 · 首席方案与供应链专家", title: "千家智建智慧建筑方案与严选供应链联合研究院核心团队", specialty: "多业态深化设计防漏项、跨品牌高性价比配单与商务核价" },
    { name: "鞠总专家团", role: "成都共创 · 首席集成交付与运维专家", title: "千家智建标准化集成交付与低碳运维实证中心核心团队", specialty: "现场施工组织定额、跨系统联调排障与存量楼宇改造交付" }
  ],

  // 初始预置【项目需求对接】工单与厂商/集成商在线《响应书》样本（供一打开即可演示完整闭环！）
  initialMatchmakingList: [
    {
      rfxId: "RFX-20261204-GZ01",
      projectName: "广州琶洲·粤港澳数智金融中心综合体",
      industry: "商业地产与甲级写字楼 (128,000㎡)",
      city: "广州",
      ownerOrg: "广州越秀数智商业置业有限公司",
      createdAt: "2026-12-04 09:30",
      deadline: "2026-12-18 18:00",
      budgetEstimate: "¥1,899.66 万（含设备主材与本地集成服务参考估价）",
      invitedBrands: ["霍尼韦尔（Honeywell）", "海尔智能楼宇（Haier）", "康普（CommScope）", "欢联（ENJOYLink）", "海康威视（Hikvision）", "深圳达实（达实智能）", "施耐德电气（Schneider）", "河东科技（HDL）", "视声智能（GVS 视声）"],
      invitedIntegrators: ["佳都科技集团股份有限公司", "高新兴科技集团股份有限公司", "广东宏景科技股份有限公司"],
      specialNote: "要求所有响应厂商提供原厂项目授权函承诺，本地集成商需具备广州同类10万㎡以上超甲级写字楼竣工案例，并支持导出 Brick Schema 标准语义点表。",
      status: "响应征集中（已收到 3 份正式响应书）",
      responses: [
        {
          respId: "RSP-101",
          responderType: "供应厂商",
          companyName: "霍尼韦尔（中国）智能建筑科技集团 · 华南大区",
          submittedAt: "2026-12-04 10:05",
          quotedAmount: "¥278.50 万元（WEBs-N4 楼控系统全套硬件与软件授权包）",
          deliveryCycle: "合同生效后 18 个自然日分批抵穗",
          warrantyTerms: "3 年原厂免费质保 + 华南备件库 4 小时应急替换，赠送 Niagara/Brick 标准语义接口授权",
          techHighlight: "严格按 ASHRAE Guideline 36-2024 配置 VAV 变风量序列，承诺配合海尔磁悬浮冷站实现无缝 BACnet/IP 联调，杜绝任何隐性点位扩容收费。",
          contactPerson: "陈总监（大湾区重点项目负责人）",
          verifiedBadge: "千家严选原厂直连 · 价格合规率 100%"
        },
        {
          respId: "RSP-102",
          responderType: "供应厂商",
          companyName: "深圳达实智能股份有限公司（002421.SZ）",
          submittedAt: "2026-12-04 10:12",
          quotedAmount: "¥205.60 万元（AIoT V6 平台 + 18通道速通闸 + 全楼国密人脸门禁与24部电梯目的层联动）",
          deliveryCycle: "12 个自然日深圳总部直发广州琶洲工地",
          warrantyTerms: "3 年整机质保 + 原厂工程师驻场配合电梯协议打通",
          techHighlight: "采用与深圳达实大厦同款超甲级写字楼智慧通行架构，支持粤省事/企业微信/Apple Wallet NFC无感通行。",
          contactPerson: "林经理（广佛区域大客户部）",
          verifiedBadge: "千家严选原厂直连 · 价格合规率 100%"
        },
        {
          respId: "RSP-103",
          responderType: "本地集成服务商",
          companyName: "佳都科技集团股份有限公司（600728.SH）",
          submittedAt: "2026-12-04 10:18",
          quotedAmount: "¥236.00 万元（占设备总估价 14.2%，含全专业深化施工图、桥架管线敷设、九大品牌跨协议联调及2年驻点维保）",
          deliveryCycle: "配合主体土建与精装进度，总联调周期 45 天确保一次通过绿建三星与消防验收",
          warrantyTerms: "2 年免费全包维保（广州天河总部 30 分钟应急圈），委派机电一级建造师挂帅驻场",
          techHighlight: "佳都在广州琶洲试验区已成功交付多座金融与AI总部大楼，熟悉全部9家拟选品牌底层协议，承诺按千家智建要求同步交付完整数字孪生语义点位台账。",
          contactPerson: "周总工（佳都智能建筑工程事业部）",
          verifiedBadge: "广州TOP3推荐集成商 · AAA级(492分)"
        }
      ]
    }
  ]
};
