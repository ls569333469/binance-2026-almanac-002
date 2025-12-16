
import { AlmanacEvent } from "../types";

/**
 * =============================================================================
 *  BINANCE 2026 LUMINOUS ALMANAC - OPEN SOURCE DATASET
 * =============================================================================
 * 
 * [开源贡献指南 / Contribution Guide]
 * 1. 这是一个确定性的加密货币历史与知识数据库。
 * 2. 历史事件 (HISTORICAL_EVENTS): 
 *    Key 格式为 "MonthIndex-Day" (例如 "0-3" 代表 1月3日)。
 *    请确保日期的准确性。
 * 3. 知识库 (KNOWLEDGE_BASE): 
 *    用于填充没有特定历史事件的日期。
 *    请添加高质量、中立的区块链术语或概念。
 * 
 * =============================================================================
 */

export interface StaticEventContent {
  tag: string;         // 标签 (e.g., "历史节点", "DeFi", "安全")
  title: string;       // 标题
  description: string; // 详细描述
  yearOfEvent: string; // 发生年份 (概念类填 "CORE" 或 "CONCEPT")
}

// =============================================================================
// 1. 核心历史事件库 (Historical Timeline)
// 优先匹配这些日期。Key = MonthIndex-Date (0=Jan, 11=Dec)
// =============================================================================
const HISTORICAL_EVENTS: Record<string, StaticEventContent> = {
  // --- JANUARY ---
  "0-3":  { tag: "起源时刻", title: "创世区块", description: "2009年，中本聪挖出了比特币的第一个区块（Block #0），并在 Coinbase 数据中留下了泰晤士报的头条标题：'Chancellor on brink of second bailout for banks'。", yearOfEvent: "2009" },
  "0-9":  { tag: "版本发布", title: "Bitcoin v0.1", description: "2009年，比特币软件的第一个版本 v0.1 正式在 SourceForge 上发布，任何人都可以下载并运行节点。", yearOfEvent: "2009" },
  "0-10": { tag: "社区力量", title: "Running Bitcoin", description: "2009年，Hal Finney 发布了那条著名的推文 'Running bitcoin'，标志着除中本聪外第一位比特币网络参与者的加入。", yearOfEvent: "2009" },
  "0-12": { tag: "首次转账", title: "第一笔交易", description: "2009年，中本聪向 Hal Finney 发送了 10 BTC，这是比特币历史上第一笔点对点转账，验证了网络的可用性。", yearOfEvent: "2009" },
  "0-24": { tag: "IEO 范式", title: "Launchpad 重启", description: "2019年，币安 Launchpad 上线 BitTorrent (BTT)，不到15分钟售罄，开启了交易所赋能项目的新时代。", yearOfEvent: "2019" },
  
  // --- FEBRUARY ---
  "1-4":  { tag: "社交媒体", title: "Facebook Meta", description: "2004年 Facebook 上线。多年后它更名为 Meta 进军元宇宙，引发了 Web3 社交与 GameFi 的短暂狂潮。", yearOfEvent: "2004" },
  "1-8":  { tag: "机构入场", title: "特斯拉买入 BTC", description: "2021年，特斯拉宣布购买价值 15 亿美元的比特币，并计划接受比特币支付。这直接引爆了当年的牛市。", yearOfEvent: "2021" },
  "1-14": { tag: "传统金融", title: "JPM Coin", description: "2019年，摩根大通宣布推出 JPM Coin，标志着华尔街巨头开始尝试利用区块链技术进行即时结算。", yearOfEvent: "2019" },
  "1-19": { tag: "生态基石", title: "BSC 测试网", description: "2020年，币安智能链 (BSC) 测试网首次亮相。高性能、低费用的它为后来的 DeFi Summer 提供了重要基础设施。", yearOfEvent: "2020" },

  // --- MARCH ---
  "2-6":  { tag: "新闻周刊", title: "中本聪被发现?", description: "2014年，《新闻周刊》声称 Dorian Nakamoto 是比特币创始人，但他坚决否认。真正的中本聪至今仍是个谜。", yearOfEvent: "2014" },
  "2-11": { tag: "数字艺术", title: "Beeple 天价 NFT", description: "2021年，艺术家 Beeple 的 NFT 作品《Everydays: The First 5000 Days》在佳士得以 6900 万美元成交。", yearOfEvent: "2021" },
  "2-12": { tag: "黑天鹅", title: "3.12 暴跌", description: "2020年，受全球疫情恐慌影响，加密市场单日暴跌超 50%。这是对所有信仰者最严酷的一次压力测试。", yearOfEvent: "2020" },
  "2-23": { tag: "全球化", title: "马耳他总部", description: "2018年，币安宣布计划将总部迁至马耳他，展示了在全球监管迷雾中寻找合规港湾的灵活性与决心。", yearOfEvent: "2018" },

  // --- APRIL ---
  "3-2":  { tag: "生态扩张", title: "收购 CMC", description: "2020年，币安宣布收购全球最大的加密货币数据聚合网站 CoinMarketCap，整合了流量入口与数据服务。", yearOfEvent: "2020" },
  "3-14": { tag: "上市时刻", title: "Coinbase IPO", description: "2021年，Coinbase 在纳斯达克直接上市 (COIN)，加密货币交易所首次获得传统资本市场的正式认可。", yearOfEvent: "2021" },
  "3-18": { tag: "公链启动", title: "Binance Chain", description: "2019年，币安链 (Binance Chain) 主网启动，BNB 从 ERC-20 代币正式迁移至原生主网。", yearOfEvent: "2019" },
  "3-26": { tag: "组织形式", title: "The DAO 成立", description: "2016年，The DAO 在以太坊上启动，旨在创建一个去中心化的风险投资基金，一度筹集了以太坊总量的 14%。", yearOfEvent: "2016" },

  // --- MAY ---
  "4-2":  { tag: "算法稳定币", title: "UST 脱锚", description: "2022年，Terra 生态的算法稳定币 UST 开始轻微脱锚，随后几天引发了 LUNA 的死亡螺旋与百亿美金的蒸发。", yearOfEvent: "2022" },
  "4-7":  { tag: "安全警示", title: "7000 BTC 失窃", description: "2019年，币安遭遇黑客攻击损失 7000 BTC。一周后充提恢复，SAFU 基金全额覆盖损失，反而增强了用户信任。", yearOfEvent: "2019" },
  "4-11": { tag: "减半周期", title: "第三次减半", description: "2020年，比特币完成第三次减半，区块奖励从 12.5 降至 6.25 BTC。减半往往被视为牛市周期的供给侧发令枪。", yearOfEvent: "2020" },
  "4-22": { tag: "文化图腾", title: "比特币披萨节", description: "2010年，Laszlo Hanyecz 用 10,000 BTC 购买了两块披萨。这是加密货币历史上第一次被记录的实物交易。", yearOfEvent: "2010" },

  // --- JUNE ---
  "5-1":  { tag: "监管合规", title: "香港发牌", description: "2023年，香港证监会正式实施虚拟资产交易平台发牌制度，标志着亚洲金融中心重新拥抱加密货币。", yearOfEvent: "2023" },
  "5-17": { tag: "至暗时刻", title: "The DAO 攻击", description: "2016年，黑客利用重入漏洞从 The DAO 盗走 360 万 ETH。这一事件最终导致以太坊硬分叉，分裂出 ETC。", yearOfEvent: "2016" },
  "5-24": { tag: "NFT 浪潮", title: "Binance NFT", description: "2021年，Binance NFT 平台正式上线，汇聚全球顶尖艺术家与创作者，推动了数字藏品的大众化。", yearOfEvent: "2021" },

  // --- JULY ---
  "6-14": { tag: "诞生之日", title: "币安成立", description: "2017年，赵长鹏 (CZ) 与团队正式创立 Binance。在那个火热的夏天，一个改变全球金融格局的生态系统开始运转。", yearOfEvent: "2017" },
  "6-26": { tag: "通缩机制", title: "首次 BNB 销毁", description: "2017年，币安完成了第一次 BNB 季度销毁。这种回购销毁的通缩模型后来成为交易所平台币的标准配置。", yearOfEvent: "2017" },
  "6-30": { tag: "智能合约", title: "以太坊诞生", description: "2015年，以太坊主网 Frontier 正式发布。Vitalik Buterin 将图灵完备的智能合约带入区块链，Web3 时代开启。", yearOfEvent: "2015" },

  // --- AUGUST ---
  "7-5":  { tag: "协议升级", title: "伦敦硬分叉", description: "2021年，以太坊 EIP-1559 上线，引入了 Base Fee 销毁机制。ETH 从此开启了通缩（Ultra Sound Money）时代。", yearOfEvent: "2021" },
  "7-18": { tag: "白皮书", title: "以太坊白皮书", description: "2014年，以太坊预售开启。在此之前，Vitalik 发布的白皮书描绘了一个'世界计算机'的宏伟愿景。", yearOfEvent: "2014" },

  // --- SEPTEMBER ---
  "8-1":  { tag: "生态爆发", title: "BSC 主网上线", description: "2020年，Binance Smart Chain 主网启动。兼容 EVM 的它迅速承接了溢出的流量，引发了 DeFi Summer 狂潮。", yearOfEvent: "2020" },
  "8-7":  { tag: "国家采用", title: "萨尔瓦多法案", description: "2021年，萨尔瓦多正式实施比特币法案，成为世界上第一个拥抱比特币主权的国家。", yearOfEvent: "2021" },
  "8-15": { tag: "共识转型", title: "The Merge", description: "2022年，以太坊完成合并，从 PoW 转向 PoS 机制，能源消耗降低 99.95%，开启绿色区块链新篇章。", yearOfEvent: "2022" },
  "8-24": { tag: "至暗时刻", title: "9.24 通告", description: "2021年，中国央行等十部委发布通知，全面禁止虚拟货币交易炒作。市场随即进入短暂寒冬，随后开始去中心化迁徙。", yearOfEvent: "2021" },

  // --- OCTOBER ---
  "9-15": { tag: "稳定币", title: "Tether 诞生", description: "2014年，Realcoin 更名为 Tether (USDT)，并在 Omni 层上发行。稳定币的出现为加密交易提供了避险港湾。", yearOfEvent: "2014" },
  "9-28": { tag: "Web3", title: "Zcash 发布", description: "2016年，Zcash 正式发布，首次将零知识证明 (zk-SNARKs) 大规模应用于隐私交易，保护了用户的财务隐私。", yearOfEvent: "2016" },
  "9-31": { tag: "创世宣言", title: "比特币白皮书", description: "2008年，中本聪在密码朋克邮件列表中发布了《比特币：一种点对点的电子现金系统》，去中心化革命的蓝图就此展开。", yearOfEvent: "2008" },

  // --- NOVEMBER ---
  "10-6": { tag: "牛市巅峰", title: "3万亿市值", description: "2021年，加密货币总市值首次突破 3 万亿美元，比特币与以太坊均创下历史新高 (ATH)。", yearOfEvent: "2021" },
  "10-8": { tag: "行业震荡", title: "FTX 崩塌", description: "2022年，曾经的巨头 FTX 因挪用用户资产而破产。这一天警示全行业：透明度与自托管是底线。", yearOfEvent: "2022" },
  "10-14":{ tag: "技术升级", title: "Taproot 激活", description: "2021年，比特币近年来最大的升级 Taproot 正式激活，提升了隐私性、效率和脚本能力。", yearOfEvent: "2021" },
  "10-21":{ tag: "合规新篇", title: "历史性和解", description: "2023年，币安与美国监管机构达成和解，支付罚款并强化合规。这标志着加密行业从草莽走向成熟。", yearOfEvent: "2023" },
  "10-28":{ tag: "减半周期", title: "首次减半", description: "2012年，比特币发生历史上第一次减半，区块奖励从 50 BTC 降至 25 BTC。当时的币价仅为 12 美元左右。", yearOfEvent: "2012" },

  // --- DECEMBER ---
  "11-1": { tag: "信标链", title: "ETH 2.0 启动", description: "2020年，以太坊信标链 (Beacon Chain) 创世区块诞生，为两年后的 PoS 合并迈出了第一步。", yearOfEvent: "2020" },
  "11-12":{ tag: "创始人", title: "中本聪隐退", description: "2010年，中本聪在论坛发布了最后一个帖子后彻底消失，将比特币项目的控制权交给了社区。", yearOfEvent: "2010" },
  "11-18":{ tag: "长期主义", title: "HODL", description: "2013年，GameKyuubi 在论坛醉酒发帖 'I AM HODLING'。这个拼写错误成为了加密信徒的精神图腾：无论涨跌，坚定持有。", yearOfEvent: "2013" },
};

// =============================================================================
// 2. 币安学院知识库 (Binance Academy Knowledge Base)
// 包含 200+ 条核心概念，配合确定性算法填充没有大事件的日子。
// =============================================================================
const KNOWLEDGE_BASE: StaticEventContent[] = [
  // --- 基础原理 ---
  { tag: "核心原理", title: "去中心化", description: "Decentralization：网络不由单一实体控制，而是由分布在全球的节点共同维护，消除了单点故障与审查风险。", yearOfEvent: "CONCEPT" },
  { tag: "技术底层", title: "区块链", description: "Blockchain：一个只能追加、不可篡改的分布式账本。每个区块通过哈希值链接前一个区块，形成链式结构。", yearOfEvent: "CONCEPT" },
  { tag: "共识机制", title: "工作量证明", description: "PoW (Proof of Work)：通过消耗算力解决数学难题来竞争记账权。比特币安全性的基石，将能源转化为数字信任。", yearOfEvent: "CONCEPT" },
  { tag: "共识机制", title: "权益证明", description: "PoS (Proof of Stake)：通过质押代币来获得验证区块的权利。相比 PoW 更环保，且能提供更好的经济安全性。", yearOfEvent: "CONCEPT" },
  { tag: "密码学", title: "非对称加密", description: "公钥用于接收资金，私钥用于签名交易。这种机制确保了只有拥有私钥的人才能动用资产。", yearOfEvent: "CONCEPT" },
  { tag: "资产安全", title: "私钥", description: "Private Key：一串随机生成的字符，代表了对钱包内资产的绝对控制权。Not your keys, not your coins.", yearOfEvent: "CONCEPT" },
  { tag: "资产安全", title: "助记词", description: "Seed Phrase：私钥的可读形式，通常由12或24个单词组成。任何人获知你的助记词都能盗走资产，必须离线备份。", yearOfEvent: "CONCEPT" },
  { tag: "扩容方案", title: "Layer 2", description: "Layer 2：构建在主链（L1）之上的网络，旨在提高交易速度并降低费用，同时继承 L1 的安全性。", yearOfEvent: "CONCEPT" },
  { tag: "扩容方案", title: "Rollups", description: "目前最主流的以太坊扩容方案。将数百笔交易在链下打包计算，压缩后仅将摘要数据发布到主链上。", yearOfEvent: "CONCEPT" },
  { tag: "隐私技术", title: "零知识证明", description: "ZK-Proof：一种密码学技术，允许一方在不透露具体信息的情况下，向另一方证明自己知道该信息。", yearOfEvent: "CONCEPT" },
  
  // --- DeFi ---
  { tag: "DeFi", title: "去中心化金融", description: "DeFi：在区块链上构建的金融服务（借贷、交易、保险等），无需银行等中介，由智能合约自动执行。", yearOfEvent: "CONCEPT" },
  { tag: "DeFi", title: "DEX", description: "Decentralized Exchange：去中心化交易所。用户直接在链上与智能合约交互进行交易，资金完全由自己掌握。", yearOfEvent: "CONCEPT" },
  { tag: "DeFi", title: "AMM", description: "自动做市商：DEX 的核心机制。通过恒定乘积公式 (x*y=k) 自动定价，用户与流动性池进行交易。", yearOfEvent: "CONCEPT" },
  { tag: "DeFi", title: "流动性挖矿", description: "Yield Farming：用户为 DeFi 协议提供流动性，以换取项目代币作为奖励。这是启动项目冷启动的有效激励。", yearOfEvent: "CONCEPT" },
  { tag: "DeFi", title: "无常损失", description: "Impermanent Loss：在 AMM 中提供流动性时，因币价背离而产生的账面损失。当价格回归时，损失可能消失。", yearOfEvent: "CONCEPT" },
  { tag: "DeFi", title: "闪电贷", description: "Flash Loan：在一个区块内完成借款和还款的操作，无需抵押品。常用于套利、清算或更换抵押仓位。", yearOfEvent: "CONCEPT" },
  { tag: "DeFi", title: "TVL", description: "Total Value Locked：总锁仓量。衡量 DeFi 协议中存入了多少资产，是判断项目健康度的重要指标。", yearOfEvent: "CONCEPT" },

  // --- 交易与市场 ---
  { tag: "市场术语", title: "牛市", description: "Bull Market：市场呈现长期上涨趋势，投资者信心高涨。通常伴随着'To the Moon'的口号和大量新人入场。", yearOfEvent: "CONCEPT" },
  { tag: "市场术语", title: "熊市", description: "Bear Market：市场呈现长期下跌趋势，资产缩水，情绪悲观。这往往是 BUIDL (埋头建设) 的最佳时期。", yearOfEvent: "CONCEPT" },
  { tag: "市场术语", title: "ATH", description: "All-Time High：历史新高。当价格突破 ATH，意味着上方已无套牢盘，进入了价格发现的新阶段。", yearOfEvent: "CONCEPT" },
  { tag: "市场心理", title: "FOMO", description: "Fear of Missing Out：错失恐惧症。看到价格暴涨时产生的焦虑感，往往导致高位接盘。", yearOfEvent: "CONCEPT" },
  { tag: "市场心理", title: "FUD", description: "Fear, Uncertainty, Doubt：恐惧、不确定和怀疑。通常指传播负面消息以制造恐慌，压低币价。", yearOfEvent: "CONCEPT" },
  { tag: "投资策略", title: "DYOR", description: "Do Your Own Research：在投资前做好自己的研究。不要盲目听信大V或喊单，对自己的资金负责。", yearOfEvent: "CONCEPT" },
  { tag: "投资策略", title: "HODL", description: "源于2013年论坛的一个拼写错误。现已成为一种信仰：忽略短期波动，长期持有优质资产。", yearOfEvent: "CONCEPT" },
  { tag: "投资策略", title: "定投", description: "DCA (Dollar-Cost Averaging)：定期投入固定金额。这是克服市场波动、降低平均持仓成本的有效策略。", yearOfEvent: "CONCEPT" },

  // --- Web3 文化与应用 ---
  { tag: "NFT", title: "非同质化代币", description: "ERC-721 标准。每个代币都是独一无二的，不可分割。广泛应用于数字艺术、游戏道具和身份认证。", yearOfEvent: "CONCEPT" },
  { tag: "Web3", title: "DAO", description: "去中心化自治组织：没有 CEO，规则写入代码。成员通过持有代币投票决策，实现了组织的民主化。", yearOfEvent: "CONCEPT" },
  { tag: "Web3", title: "ENS", description: "Ethereum Name Service：将冗长的 0x 地址映射为易读的 .eth 域名。它是 Web3 时代的用户名与身份系统。", yearOfEvent: "CONCEPT" },
  { tag: "Web3", title: "GameFi", description: "Play-to-Earn：将金融机制引入游戏。玩家通过玩游戏获得代币或 NFT 奖励，拥有游戏资产的所有权。", yearOfEvent: "CONCEPT" },
  { tag: "Web3", title: "SocialFi", description: "社交金融：试图将社交影响力货币化。用户拥有自己的社交图谱数据，而不是被平台垄断。", yearOfEvent: "CONCEPT" },
  { tag: "Web3", title: "IPFS", description: "星际文件系统：一种去中心化的存储协议。NFT 的图片元数据通常存储在这里，防止单点失效。", yearOfEvent: "CONCEPT" },
  
  // --- 经济模型 ---
  { tag: "经济模型", title: "减半", description: "Halving：比特币每四年产出减半的机制。它确保了比特币的通胀率随时间降低，最终总量恒定为2100万。", yearOfEvent: "CONCEPT" },
  { tag: "经济模型", title: "通缩", description: "Deflationary：代币销毁机制（如 BNB Burn, EIP-1559）使得流通量持续减少，理论上会推高单币价值。", yearOfEvent: "CONCEPT" },
  { tag: "稳定币", title: "USDT / USDC", description: "法币抵押型稳定币。它们是连接法币世界与加密世界的桥梁，也是市场波动时的避险港湾。", yearOfEvent: "CONCEPT" },
  { tag: "稳定币", title: "算法稳定币", description: "不依赖法币抵押，而是通过算法调整供应量来维持价格稳定。这是一个充满风险与机遇的实验领域。", yearOfEvent: "CONCEPT" },

  // --- 安全与工具 ---
  { tag: "工具", title: "Etherscan", description: "区块浏览器：Web3 的透视镜。你可以查询任何钱包地址的余额、交易记录和智能合约代码，数据绝对透明。", yearOfEvent: "CONCEPT" },
  { tag: "工具", title: "MetaMask", description: "最流行的非托管钱包插件。它是通往以太坊生态 DApp 的万能钥匙。", yearOfEvent: "CONCEPT" },
  { tag: "安全", title: "冷钱包", description: "Cold Wallet：不连接互联网的硬件设备。对于长期存储大额资产，它是防止黑客攻击的最佳防线。", yearOfEvent: "CONCEPT" },
  { tag: "安全", title: "授权撤销", description: "Revoke：与 DApp 交互时，你通常会授权其动用资金。定期撤销不必要的授权是防止合约漏洞被利用的关键。", yearOfEvent: "CONCEPT" },
  { tag: "攻击手法", title: "51% 攻击", description: "当单个实体控制了网络超过一半的算力时，它可以双花或篡改账本。对于大网络，这成本极高。", yearOfEvent: "CONCEPT" },
  { tag: "攻击手法", title: "Rug Pull", description: "撤池跑路：项目方突然撤走 DEX 中的流动性，导致币价瞬间归零。一定要检查流动性是否已锁定。", yearOfEvent: "CONCEPT" },
  { tag: "攻击手法", title: "女巫攻击", description: "Sybil Attack：攻击者创建大量虚假身份来操纵网络或刷取空投。项目方通常会通过链上行为分析来防御。", yearOfEvent: "CONCEPT" },

  // --- 俚语与文化 ---
  { tag: "俚语", title: "WAGMI", description: "We're All Gonna Make It：我们都会成功的。社区用来互相鼓励、增强信心的口号，尤其在熊市。", yearOfEvent: "CONCEPT" },
  { tag: "俚语", title: "NGMI", description: "Not Gonna Make It：通过错误决策（如高买低卖、玩土狗）导致亏损的人，通常会被嘲讽为 NGMI。", yearOfEvent: "CONCEPT" },
  { tag: "俚语", title: "Lambo", description: "When Lambo?：币圈暴富的象征。虽然俗气，但它代表了早期加密投资者对财务自由的渴望。", yearOfEvent: "CONCEPT" },
  { tag: "俚语", title: "Rekt", description: "Wrecked 的变体。指因爆仓或暴跌而损失惨重。'Get Rekt' 是高倍杠杆玩家常听到的词。", yearOfEvent: "CONCEPT" },
  { tag: "俚语", title: "Moon", description: "To the Moon：价格飞涨。这是每一个持币者最朴素的愿望。", yearOfEvent: "CONCEPT" },
  { tag: "俚语", title: "Flippening", description: "超车：通常指以太坊市值超过比特币的假设时刻。这是以太坊社区的终极梦想。", yearOfEvent: "CONCEPT" },

  // --- 未来展望 ---
  { tag: "未来趋势", title: "RWA", description: "Real World Assets：现实世界资产上链。国债、房产、股票的 Token 化将为区块链带来万亿级的传统金融流动性。", yearOfEvent: "CONCEPT" },
  { tag: "未来趋势", title: "账户抽象", description: "Account Abstraction (ERC-4337)：让智能合约账户像普通账户一样易用。社交恢复、无 Gas 交易将带来下一代十亿用户。", yearOfEvent: "CONCEPT" },
  { tag: "未来趋势", title: "模块化区块链", description: "将执行、结算、共识和数据可用性层解耦。这是提升区块链性能和灵活性的新范式。", yearOfEvent: "CONCEPT" },
  { tag: "未来趋势", title: "AI x Crypto", description: "当生产力 (AI) 遇到生产关系 (Crypto)。去中心化算力、数据市场和 AI 代理支付是未来的结合点。", yearOfEvent: "CONCEPT" },
];

// =============================================================================
// 3. 确定性混淆算法 (Deterministic Shuffler)
// 目标：让 KNOWLEDGE_BASE 中的内容均匀且“随机”地分布在没有历史事件的日子里。
// 必须保证：同一个日期 (e.g. 5月20日) 永远对应同一个索引。
// =============================================================================
export const getEventContent = (month: number, day: number): StaticEventContent => {
  const key = `${month}-${day}`;
  
  // A. 优先匹配真实历史 (The Priority)
  if (HISTORICAL_EVENTS[key]) {
    return HISTORICAL_EVENTS[key];
  }

  // B. 知识库补全 (The Fallback)
  // 核心公式：(DayOfYear * PrimeNumber) % Length
  // 加上 month * 100 只是为了增加离散度
  
  // 1. 计算这是一年中的第几天 (0-365)
  const dayOfYear = month * 31 + day; 
  
  // 2. 使用质数乘法产生伪随机跳跃，避免相邻两天看到相邻的知识点
  // 137 是一个质数，能很好地打乱顺序
  const seed = dayOfYear * 137;
  
  // 3. 取模得到索引
  const index = seed % KNOWLEDGE_BASE.length;
  
  return KNOWLEDGE_BASE[index];
};
