
import { Benefit, ComparisonData, IsomerData, ProductIteration, ProcessMethod, DosageForm } from './types';

export const BENEFITS: Benefit[] = [
  {
    title: '脑健康与认知',
    description: '改善脑雾，预防阿兹海默症。',
    icon: 'fa-brain',
    details: '虾青素能穿透血脑屏障(BBB)，减少脑部神经炎症，保护神经元免受β-淀粉样蛋白损伤，从而提升记忆力并缓解认知衰退。',
    citation: 'Katagiri et al. (2012) / Takanami et al. (2008)'
  },
  {
    title: '强效抗氧化',
    description: '中和自由基的能力是维生素C的6000倍。',
    icon: 'fa-shield-virus',
    details: '独特的跨膜结构使其能同时保护细胞膜内外，其单线态氧猝灭能力远超辅酶Q10。',
    citation: 'Nishida et al. (2007)'
  },
  {
    title: '视力保护',
    description: '改善眼睛疲劳，预防黄斑变性。',
    icon: 'fa-eye',
    details: '增加睫状肌血流量，显著改善电子产品使用者的视觉调节能力和眼部疲劳感。',
    citation: 'Shiratori et al. (2005)'
  },
  {
    title: '皮肤健康',
    description: '减少皱纹，提高弹性，天然防晒。',
    icon: 'woman-line',
    details: '作为内部防晒剂，它能减轻UVB引起的炎症，保护真皮层胶原蛋白网。',
    citation: 'Tominaga et al. (2012)'
  },
  {
    title: '关节与肌肉',
    description: '缓解炎症，加速运动后恢复。',
    icon: 'fa-person-running',
    details: '抑制C-反应蛋白(CRP)等炎症因子，减少运动引起的肌肉酸痛，提升耐力。',
    citation: 'Park et al. (2010)'
  },
  {
    title: '心血管支持',
    description: '改善血脂谱，促进血液循环。',
    icon: 'fa-heart-pulse',
    details: '有助于降低低密度脂蛋白(LDL)的氧化，增加高密度脂蛋白(HDL)水平。',
    citation: 'Yoshida et al. (2010)'
  }
];

export const PRODUCT_ITERATIONS: ProductIteration[] = [
  {
    generation: 'ASTA 1.0',
    name: '雨生红球藻粉 (藻粉)',
    description: '这是虾青素补剂的最初形态。深红色的藻粉中含有大量的纤维素和坚硬的细胞壁，这就像给活性成分穿上了“盔甲”，人体吸收率极低。',
    absorptionRate: '12%',
    techPoint: '简单物理破碎',
    status: '初级',
    icon: 'fa-mortar-pestle',
    imageUrl: 'https://hbimg.huaban.com/523a86d0699329e14e939e5ca220f1320941111d1916a-wJ736Q_fw1200webp?auth_key=1770566400-9c6430fe72ff496eb152c435707f01e4-0-8c78a1af2aed7237d23563bc34e79113' 
  },
  {
    generation: 'ASTA 2.0',
    name: '高浓缩虾青素油',
    description: '通过超临界技术提取出的深红色油脂。它彻底告别了细胞壁的阻碍，活性大幅提升。但作为油剂，它在水分充足的肠道中吸收依然受限。',
    absorptionRate: '45%',
    techPoint: '超临界萃取技术',
    status: '进阶',
    icon: 'fa-droplet',
    imageUrl: 'https://hbimg.huaban.com/c81d7218c616196b5d290aa2d150d1d9a76ce69e1700f-cGbvcp_fw480webp?auth_key=1770566400-9c6430fe72ff496eb152c435707f01e4-0-e5d3f1ff1b63b38b7a3c1bc37670cd5f'
  },
  {
    generation: 'ASTA 3.0',
    name: '纳米微囊/补剂药片',
    description: '代表了当今最高的生物利用度技术。将红色虾青素包裹在纳米级微粒中，使其拥有了“水溶性”特质，能直接穿透粘膜吸收入血。',
    absorptionRate: '98%',
    techPoint: '纳米级分子包埋',
    status: '巅峰',
    icon: 'fa-pills',
    imageUrl: 'https://hbimg.huaban.com/cbddc8fbc22493577779197d0e59288ce46d43ab6bb4-9BTIca_fw1200webp?auth_key=1770566400-9c6430fe72ff496eb152c435707f01e4-0-3107756f5bdd0cff27d56d7c1263aa9d'
  }
];

export const CULTIVATION_METHODS: ProcessMethod[] = [
  {
    title: '封闭式光生物反应器 (PBR)',
    description: '在全封闭的玻璃管路中培育，精准控制光照、温度和营养。',
    features: ['零工业污染/生物污染', '虾青素含量极高且稳定', '占地小但成本极高'],
    isPremium: true
  },
  {
    title: '跑道池开放培育',
    description: '在露天水池中培育，模拟自然环境。',
    features: ['易受空气杂菌和重金属污染', '受天气影响大', '成本低廉，适合大规模养殖'],
    isPremium: false
  }
];

export const EXTRACTION_METHODS: ProcessMethod[] = [
  {
    title: '超临界 CO2 萃取',
    description: '利用高压状态下的 CO2 作为溶剂，物理提取。',
    features: ['无任何化学残留', '低温过程保护活性成分', '纯度极高，环保安全'],
    isPremium: true
  },
  {
    title: '有机溶剂提取 (乙醇/乙酸乙酯)',
    description: '使用化学溶剂溶解虾青素后再蒸发溶剂。',
    features: ['可能有溶剂残留风险', '提取效率高，成本低', '溶剂回收过程可能破坏活性'],
    isPremium: false
  }
];

export const ISOMER_COMPARISON: IsomerData[] = [
  {
    source: '雨生红球藻 (天然)',
    structure: '3S, 3\'S (左旋)',
    absorption: '极高 (100%生物利用度)',
    bioactivity: '最强抗氧化活性',
    recommendation: '人类补剂的首选来源，最安全、最高效。',
    tag: '推荐'
  },
  {
    source: '红法夫酵母/细菌',
    structure: '3R, 3\'R (右旋)',
    absorption: '中等',
    bioactivity: '抗氧化性较弱',
    recommendation: '常用于养殖业饲料，非人类补剂主流。',
    tag: '一般'
  },
  {
    source: '人工合成',
    structure: '3S, 3R, meso (混合)',
    absorption: '低 (由于结构不匹配)',
    bioactivity: '仅为天然的1/20甚至更低',
    recommendation: '主要用于鱼类上色，含有石油副产物残留，不建议人类服用。',
    tag: '不建议'
  }
];

export const ANTIOXIDANT_POWER: ComparisonData[] = [
  { name: '维生素C', value: 1, color: '#fcd34d' },
  { name: '儿茶素', value: 560, color: '#10b981' },
  { name: '辅酶Q10', value: 800, color: '#6366f1' },
  { name: '维生素E', value: 550, color: '#3b82f6' },
  { name: '虾青素', value: 6000, color: '#ef4444' }
];

export const DOSAGE_FORMS: DosageForm[] = [
  {
    name: '软胶囊 (油基)',
    rating: 5,
    absorption: '极高 (随餐摄入)',
    stability: '优秀 (完全隔绝空气)',
    pros: '避光避氧性好，脂溶性成分天然溶解状态，最适合虾青素。',
    cons: '对胶囊壳质量有要求，需阴凉保存。'
  },
  {
    name: '硬胶囊 (粉末)',
    rating: 2,
    absorption: '较低 (脂质不溶于水)',
    stability: '差 (粉末接触面积大)',
    pros: '成本低，便于添加其他复合营养成分。',
    cons: '天然虾青素油在暴露于空气中极易氧化失活。'
  },
  {
    name: '液体饮 (乳化)',
    rating: 4,
    absorption: '很高 (微乳化技术)',
    stability: '一般 (受光照/温度影响大)',
    pros: '服用方便，口感较好，适合不便吞咽的人群。',
    cons: '单价较高，且对包装和防腐技术要求极严。'
  }
];
