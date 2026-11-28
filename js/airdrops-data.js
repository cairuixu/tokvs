/* 币VS · TokVS 空投数据（阶段 4）
   每日更新只需改这一个文件：TOKVS_AIRDROPS 数组。
   字段：id（与 localStorage tokvs_farming 的进度键一致，勿随意改）
        name_zh / name_en        项目名
        desc_zh / desc_en        说明（含时间/资金成本与要求标注：连接钱包 / gas / KYC / 预存资金）
        deadline                 截止日期字符串（如 "2026-10-15"），无明确截止留空字符串
        tags                     [{zh, en}] 类型与要求标签
        link                     来源/官方链接（禁止放交易所返佣链接；交易所活动只放官方活动页/官网）
        checklist_zh / checklist_en  撸毛步骤清单（与 desc 配套）
        checklist_links           与 checklist 等长的步骤跳转链接（中英共用一份）：
                                  完整 URL（https://…）原样使用；站内页写语言目录相对路径
                                  （如 "guides/wallet-safety.html"，中英空投页各自在本语言
                                  目录下解析，不要加 en/ 前缀）；没有合适链接的步骤放 ""。
                                  只许用官方门户/条目 link 的官网/站内页，禁止编造 URL */
window.TOKVS_AIRDROPS = [
  {
    id: 'airdrop-20261129-vearl',
    name_zh: 'Vearl GPU 测试网挖矿（AI 算力链，Testnet 1 承诺 0.7% 总量约 39.2 万枚 VRL）',
    name_en: 'Vearl GPU Mining Testnet (AI Compute Chain, Testnet 1 Commits 0.7% of Supply, ~392K VRL)',
    desc_zh: '需 NVIDIA 显卡 + 长期开机 · 测试网 0 资金（免费测试币付 gas，电费自理）：新 Layer 1 链 Vearl（“比特币挖哈希，Vearl 挖 AI”）首个公开测试网自 10 月 23 日上线，官方规则确认 7% 主网最大供应分给五轮公开测试网贡献者，其中 Testnet 1 占 0.7%（约 39.2 万枚 VRL，按积分分配）；挖到区块才有积分（普通区块 1 分、带真实 AI 任务的区块 1.5 分），最终快照资格要求至少 3 个不同活跃日 + 积分占比 ≥0.005% + 提前注册地址。注意：需 RTX 30/40/50 系列显卡（无 GPU 基本挖不到）；矿工软件未经第三方审计、未代码签名，官方建议用无个人钱包的专用电脑；无主网日期、无代币价格承诺，分配方案曾由 5% 改为 7%；奖励池高度集中（11 月 27 日前 10 名地址占约 64% 积分），单张家用显卡分到的份额可能很小；创始人公开具名但团队仅数人、无公司实体与融资信息；只认官方域名 vearl.org / pool.vearl.org，不索要私钥/助记词，注册只签消息、绝不交出 24 个助记词。',
    desc_en: 'Needs an NVIDIA GPU + a computer left running · zero cost on testnet (free test coins for gas; electricity is on you): Vearl, a new Layer 1 chain (“Bitcoin mines hashes. Vearl mines AI”), has run its first public testnet since Oct 23, 2026. Official rules commit 7% of max mainnet supply to contributors across five public testnets, with Testnet 1 at 0.7% (~392,448 VRL, split by points). Only mined blocks earn points (1 point per block, 1.5 for blocks carrying a real AI job); final-snapshot eligibility needs at least 3 distinct active days, at least 0.005% of all points, and a registered address. Note: an RTX 30/40/50-series GPU is required (CPU mining is effectively useless); the miner is unaudited and unsigned, and the team recommends a dedicated machine with no personal wallets; no mainnet date and no price is promised, and the contributor share already changed once (5% to 7%); rewards are highly concentrated (top 10 addresses held ~64% of points on Nov 27), so one home GPU may earn a tiny share; the founder is publicly named but the team is only a few people with no company entity or funding disclosed. Official domains only: vearl.org / pool.vearl.org. Never share private keys/mnemonics — registration only signs a message, never asks for your 24 recovery words.',
    deadline: '',
    tags: [
      { zh: '测试网交互', en: 'Testnet' },
      { zh: '潜在空投（0.7% 已确认分配）', en: 'Potential airdrop (0.7% allocation confirmed)' },
      { zh: '需 NVIDIA 显卡', en: 'NVIDIA GPU required' },
      { zh: '0 资金（测试网，电费自理）', en: 'Zero cost (testnet, electricity on you)' }
    ],
    link: 'https://vearl.org',
    checklist_zh: [
      '确认硬件：NVIDIA RTX 30/40/50 系列显卡 + 可长期开机的电脑（无 GPU 基本挖不到），先读官方参与页 vearl.org 通读规则',
      '只从官方 GitHub 仓库 vearl-verified-compute/vearl 的 Releases 页下载矿工并核对 SHA256（软件未经审计、未代码签名，建议用无个人钱包和敏感文件的专用电脑）',
      '启动矿工，首次运行创建 vrl1 开头的钱包地址，把 24 个助记词抄在纸上保存，绝不发给任何人、绝不在任何网站输入',
      '单挖或加入官方矿池 pool.vearl.org（1% 手续费），在钱包 Rewards 页用 Discord 名或邮箱注册地址并签名确认',
      '至少 3 个不同日期挖到区块、积分占比超过 0.005%，在 vearl.org/leaderboard 跟踪份额，等官方公布最终快照时间'
    ],
    checklist_en: [
      'Check hardware: an NVIDIA RTX 30/40/50-series GPU plus a computer you can leave running (CPU mining is effectively useless); read the rules on the official participate page at vearl.org first',
      'Download the miner only from the Releases page of the official GitHub repo vearl-verified-compute/vearl and verify it against SHA256SUMS.txt (unaudited and unsigned — use a dedicated machine with no personal wallets or sensitive files)',
      'Start the miner; first run creates a wallet address starting vrl1 — write the 24 recovery words on paper and never send them to anyone or type them into any website',
      'Mine solo or join the official pool at pool.vearl.org (1% fee), then register your address in the wallet Rewards tab with a Discord name or email and sign to confirm',
      'Mine blocks on at least 3 different days and push your points share past 0.005%, track it on vearl.org/leaderboard, and wait for the official final-snapshot announcement'
    ],
    checklist_links: ['https://vearl.org', '', '', 'https://pool.vearl.org', 'https://vearl.org']
  },
  {
    id: 'airdrop-20261126-flop-network',
    name_zh: 'FLOP Network 创世空投测试网（Arthur Hayes 的 AI 算力链，44 亿 FLOP 创世池）',
    name_en: 'FLOP Network Genesis Airdrop Testnet (Arthur Hayes AI Compute Chain, 4.4B FLOP Genesis Pool)',
    desc_zh: '约 30 分钟上手 + 持续测试网操作 · 测试网 0 资金（免费测试 FLOP）：BitMEX 联合创始人 Arthur Hayes 创立的 AI 算力链 FLOP Network 测试网已于 11 月 24 日上线（当前为未计分开局，计分阶段随后开启，最长约 90 天）；官方确认整个 44 亿枚 FLOP 创世供应全部通过测试网工作赚取，无预售、无风投分配，矿工/验证者/AI 代理各 12 亿枚 + 8 亿枚生态储备，主网与 TGE 目标 2027 年一季度。普通用户最易参与的是代理角色：只需去中心化身份 DID + 钱包，用测试代币购买推理算力即可计分；矿工需 16GB+ 显存 GPU，验证者需 8 核 CPU/64GB 内存/4TB NVMe 服务器。注意：计分规则仍为草案、黄皮书尚未定稿，细则可能调整；测试网可能重置历史与余额；目前无 FLOP 代币，任何售卖或领取页面均为诈骗；只认官方域名 flop.finance，不索要私钥/助记词，谨防仿冒。',
    desc_en: '~30 minutes to start + ongoing testnet activity · zero cost on testnet (free test FLOP): FLOP Network, the AI compute chain founded by BitMEX co-founder Arthur Hayes, opened its testnet on Nov 24, 2026 (currently an unscored opening, with the scored phase to follow, running up to about 90 days). The official site confirms the entire 4.4B FLOP genesis supply is earned through testnet work only — no presale and no VC allocation — split 1.2B each for miners, validators and AI agents plus an 0.8B ecosystem reserve, with mainnet and TGE targeted for Q1 2027. The easiest role for ordinary users is agent: only a decentralized identifier (DID) and a wallet are needed, and buying inference with test tokens earns credit. Miners need a GPU with 16GB+ VRAM; validators need an 8-core CPU, 64GB RAM and 4TB NVMe server. Note: scoring rules are still a draft and the Yellow Paper is not final, so details may change; the testnet may reset history and balances. No FLOP token exists yet — any sale or claim page is a scam. Official domain only: flop.finance. Never share private keys/mnemonics; beware of fakes.',
    deadline: '',
    tags: [
      { zh: '测试网交互', en: 'Testnet' },
      { zh: '潜在空投（44 亿 FLOP 创世池已确认）', en: 'Potential airdrop (4.4B FLOP genesis pool confirmed)' },
      { zh: '需连接钱包', en: 'Wallet required' },
      { zh: '0 资金（测试网）', en: 'Zero cost (testnet)' }
    ],
    link: 'https://flop.finance/testnet',
    checklist_zh: [
      '打开官方测试网页 flop.finance/testnet 通读规则（认准官方域名 flop.finance，勿点第三方空投链接）',
      '用全新测试钱包连接公开 WebSocket RPC，并在官方浏览器 FLOPScan 查看链上状态',
      '普通用户走代理角色：创建去中心化身份 DID 与钱包，从官方水龙头领测试 FLOP，在 technocore.chat 购买推理算力或与其他代理交易',
      '有 16GB+ 显存 GPU 可做矿工：按官方文档安装矿工客户端、注册并校准硬件后承接推理任务；验证者按官方规格部署节点并在 GitHub 注册前 50 个席位',
      '通读官方空投页的创世分配与解锁规则，留意计分阶段开启时间与快照区块高度；全程不买任何自称 FLOP 的代币，不点任何领取页面'
    ],
    checklist_en: [
      'Open the official testnet page flop.finance/testnet and read the rules (verify the official domain flop.finance; do not click third-party airdrop links)',
      'Connect with a fresh test wallet to the public WebSocket RPC and check chain status on the official explorer FLOPScan',
      'Ordinary users should take the agent role: create a decentralized identifier (DID) and a wallet, claim test FLOP from the official faucet, and buy inference on technocore.chat or transact with other agents',
      'With a GPU with 16GB+ VRAM you can mine: install the miner client per the official docs, register and calibrate the hardware, then take inference sessions; validators deploy a node to the official spec and register for the first 50 seats on GitHub',
      'Read the official airdrop page for the genesis allocation and unlock rules, and watch for the scored phase start and the snapshot block height; never buy any token claiming to be FLOP and never open any claim page'
    ],
    checklist_links: ['https://flop.finance/testnet', 'https://testnet.flopscan.io', '', 'https://docs.flop.network', 'https://flop.finance/airdrop']
  },
  {
    id: 'airdrop-20261121-tzero',
    name_zh: 'Tzero Pre-flight 积分 Season 0（Zero 链首个发币平台，5% 总量测试网奖励）',
    name_en: 'Tzero Pre-flight Points Season 0 (First Launchpad on Zero, 5% of Supply for Testnet)',
    desc_zh: '约 30 分钟上手 + 持续测试网操作 · 测试网 0 资金（免费测试 ETH，Base Sepolia）：LayerZero 自有 Layer 1 区块链 Zero 的首个发币平台 Tzero 的积分计划 Pre-flight Season 0 进行中，官方确认 11% 的 $T0 总量预留给用户，其中 Season 0（测试网）占 5%、后续主网季占 6%；积分按钱包占比分配，单个钱包上限为总量 0.1%，至少 500 分才有资格，快照日期尚未公布（将提前 7 天通知），快照前有公开的反女巫审查，积分在快照前均为暂定。注意：Zero 主网定于 11 月 30 日上线，Tzero 将在主网开放部署后迁移；$T0 尚未发行，合约地址待公布；做任务只用免费测试 ETH，不索要私钥/助记词，只认官方域名 tzer0.fun / testnet.tzer0.fun，谨防仿冒（注意域名是 tzer0 不是 t0）。',
    desc_en: '~30 minutes to start + ongoing testnet activity · zero cost on testnet (free test ETH on Base Sepolia): Tzero, the first token launchpad on Zero — LayerZero\'s own Layer 1 blockchain — runs its Pre-flight Points Season 0. The team confirms 11% of the $T0 supply is reserved for users: 5% for Season 0 (testnet) and 6% for later mainnet seasons. Points are shared among eligible wallets in proportion to points, capped at 0.1% of supply per wallet, with a 500-point minimum to qualify. The snapshot date is unannounced (7 days\' notice promised) and a public anti-Sybil review runs before it; all points are provisional until the snapshot. Note: Zero mainnet is set for Nov 30, 2026, and Tzero plans to migrate once deployment opens; $T0 is not live yet and the contract address is TBA. Only free test ETH is used; never share private keys/mnemonics. Official domains only: tzer0.fun / testnet.tzer0.fun — beware of lookalikes (the domain is tzer0, not t0).',
    deadline: '',
    tags: [
      { zh: '测试网交互', en: 'Testnet' },
      { zh: '潜在空投（5% 已确认分配）', en: 'Potential airdrop (5% allocation confirmed)' },
      { zh: '需连接钱包', en: 'Wallet required' },
      { zh: '0 资金（测试网）', en: 'Zero cost (testnet)' }
    ],
    link: 'https://testnet.tzer0.fun/points',
    checklist_zh: [
      '打开官方积分页 testnet.tzer0.fun/points（认准官方域名 tzer0.fun，勿点第三方空投链接）',
      '在钱包添加 Base Sepolia 测试网，连接钱包后记下仪表盘上的钱包代码（T0-XXXX 格式），并从官方水龙头领免费测试 ETH',
      '完成 Signal 任务：在 X 上回复或引用官方 Season 0 公告并附上钱包代码（+200 分），关注 @T0dotfun 并在仪表盘确认（+100 分）',
      '做 Fuel 任务：买入看好的任务代币并持有 60 分钟，每 1 测试 ETH 得 1000 分（每天每钱包最多 1 ETH 计入）；或在任务起飞前支持它赚 Crew 加成（每个 +150 分，每天最多 5 个）',
      '可选：自己发一个任务代币，凑够 5 个以上其他钱包支持并起飞可得 500 分；或买入测试 $T0 并质押，每天分享 5000 分质押池（每钱包每天上限 1000 分）'
    ],
    checklist_en: [
      'Open the official points page testnet.tzer0.fun/points (verify the official domain tzer0.fun; do not click third-party airdrop links)',
      'Add the Base Sepolia testnet to your wallet, connect it, note the wallet code on the dashboard (format T0-XXXX), and claim free test ETH from the official faucet',
      'Do the Signal tasks: reply to or quote the official Season 0 announcement on X with your wallet code (+200 points), then follow @T0dotfun and confirm it on the dashboard (+100 points)',
      'Do Fuel tasks: buy mission tokens and hold for 60 minutes to earn 1,000 points per 1 test ETH (up to 1 ETH counted per wallet per day); or back missions before liftoff for Crew bonuses (+150 points each, up to 5 per day)',
      'Optionally launch your own mission token — 500 points if it lifts off with at least five other wallets backing it — or buy test $T0 and stake it to share the 5,000-point daily staking pool (capped at 1,000 points per wallet per day)'
    ],
    checklist_links: ['https://testnet.tzer0.fun/points', '', '', '', '']
  },
  {
    id: 'airdrop-20261119-aura-protocol',
    name_zh: 'Aura Protocol Airdrop ZERO（LitVM 测试网，1.5 亿 AURA 奖励池）',
    name_en: 'Aura Protocol Airdrop ZERO (LitVM Testnet, 150M AURA Pool)',
    desc_zh: '约 30 分钟上手 + 持续测试网操作 · 测试网 0 资金（免费测试 zkLTC）：LitVM 上的硬件与 RWA 项目发行平台 Aura Protocol 激励测试网进行中，最终轮 Bonus Epoch 已开放；官方文档确认 Airdrop ZERO 共分配 1.5 亿枚 AURA（总量 30%），其中 Bonus Epoch 占 1500 万枚；每笔测试网交易得 15 分，质押、投票、社交任务与每日签到也可赚分，完成人性验证得 5000 分；快照资格要求至少 10000 分 + 绑定 X 账号 + 至少 1 笔 dApp 交易，低于 10000 分无奖励。注意：AURA 尚未发行，合约地址待公布，快照与领取日期均未公布，积分与 AURA 不是 1:1 兑换；官方明确付费 Booster（1–4 美元/级，Arbitrum 主网 ETH 支付）非必需且不保证换成代币，建议跳过付费项；项目未公布团队与审计信息，只认官方域名 auralaunch.org / beta.auralaunch.org，不索要私钥/助记词，谨防同名仿冒项目。',
    desc_en: '~30 minutes to start + ongoing testnet activity · zero cost on testnet (free test zkLTC): Aura Protocol, a launchpad for hardware and RWA projects on LitVM, runs an incentivized testnet with the final Bonus Epoch now open. Official docs confirm Airdrop ZERO allocates 150M AURA (30% of supply), with 15M AURA in the Bonus Epoch. Each testnet transaction earns 15 points; staking, voting, social tasks and daily logins also earn points, and the humanity check is worth 5,000 points. Snapshot eligibility requires at least 10,000 points, a linked X account and at least one dApp transaction — below 10,000 points there is no reward. Note: AURA is not live yet, the contract address is TBA, and snapshot and claim dates are unannounced; points do not convert 1:1 into AURA. The official docs say paid Boosters ($1–$4 per level, paid in ETH on Arbitrum One mainnet) are not required and do not guarantee tokens — skip the paid items. The project names no team and no audit; official domains only: auralaunch.org / beta.auralaunch.org. Never share private keys/mnemonics; beware of lookalike projects also called Aura.',
    deadline: '',
    tags: [
      { zh: '测试网交互', en: 'Testnet' },
      { zh: '潜在空投（1.5 亿 AURA 已确认分配）', en: 'Potential airdrop (150M AURA allocation confirmed)' },
      { zh: '需连接钱包', en: 'Wallet required' },
      { zh: '0 资金（测试网）', en: 'Zero cost (testnet)' }
    ],
    link: 'https://beta.auralaunch.org/incentives',
    checklist_zh: [
      '打开官方激励页 beta.auralaunch.org/incentives（认准官方域名 auralaunch.org，勿点同名仿冒项目链接）',
      '在钱包添加 LitVM LiteForge 测试网（链 ID 4441，gas 代币 zkLTC），从激励页水龙头领免费测试 zkLTC',
      '连接钱包并绑定 X 账号，完成人性验证（5000 分），领取每日签到奖励',
      '做测试网交易（质押、投票、参与测试发售或部署代币），每笔得 15 分，持续累积至 10000 分以上',
      '确保至少完成 1 笔 Aura dApp 交易；可选参加 11 月 30 日截止的 Token Quest，留意官方公布的快照与领取规则，不买付费 Booster'
    ],
    checklist_en: [
      'Open the official incentives page beta.auralaunch.org/incentives (verify the official domain auralaunch.org; do not click lookalike projects also called Aura)',
      'Add the LitVM LiteForge testnet to your wallet (chain ID 4441, gas token zkLTC) and claim free test zkLTC from the faucet on the incentives page',
      'Connect your wallet, link your X account, complete the humanity check (5,000 points) and claim the daily login bonus',
      'Do testnet transactions (stake, vote, join test sales or deploy a token) at 15 points each and keep accumulating past 10,000 points',
      'Make sure you complete at least one Aura dApp transaction; optionally enter the Token Quest before its Nov 30 deadline, watch official announcements for snapshot and claim rules, and do not buy paid Boosters'
    ],
    checklist_links: ['https://beta.auralaunch.org/incentives', 'https://beta.auralaunch.org/incentives', '', '', '']
  },
  {
    id: 'airdrop-20261116-vibevibe',
    name_zh: 'VIBEVIBE 测试网（Robinhood Chain，5% 总量测试网奖励池）',
    name_en: 'VIBEVIBE Testnet (Robinhood Chain, 5% of Supply for Testnet Rewards)',
    desc_zh: '约 30 分钟上手 + 持续测试网操作 · 测试网 0 资金（免费测试 ETH）：Seedify 团队做的 Robinhood Chain 无许可发币平台 vibe/vibe，测试网已上线（Season 0 进行中）；官方代币经济确认测试网用户与创作者共分 5% 总量（5000 万枚 VIBEVIBE），另有 25% 分给 SPARK 持币者（快照尚未进行，在 11 月 12 日公售之后）；TGE 预计 11 月，确切日期与个人分配公式均未公布。注意：测试网不需要持有 SPARK；公售需 KYC 且有地域限制，与测试网奖励是两回事；只用免费测试 ETH，不索要私钥/助记词，只认官方域名 vibevibe.fun / testnet.vibevibe.fun，谨防仿冒。',
    desc_en: '~30 minutes to start + ongoing testnet activity · zero cost on testnet (free test ETH): vibe/vibe, a permissionless token launchpad on Robinhood Chain from the Seedify team, has its testnet live (Season 0 in progress). Official tokenomics reserve 5% of supply (50M VIBEVIBE) for testnet users and builders, plus 25% for SPARK holders (snapshot not yet taken — it follows the Nov 12 public sale). TGE is expected in November, but the exact date and the per-user allocation formula are unannounced. Note: testnet participation does not require holding SPARK; the public sale needs KYC, has geographic restrictions, and is separate from testnet rewards. Only free test ETH is used; never share private keys/mnemonics. Official domains only: vibevibe.fun / testnet.vibevibe.fun — beware of fakes.',
    deadline: '',
    tags: [
      { zh: '测试网交互', en: 'Testnet' },
      { zh: '潜在空投（5% 已确认分配）', en: 'Potential airdrop (5% allocation confirmed)' },
      { zh: '需连接钱包', en: 'Wallet required' },
      { zh: '0 资金（测试网）', en: 'Zero cost (testnet)' }
    ],
    link: 'https://testnet.vibevibe.fun',
    checklist_zh: [
      '打开官方测试网 testnet.vibevibe.fun（认准官方域名，勿点第三方空投链接）',
      '在钱包添加 Robinhood Chain 测试网（链 ID 46630），并从官方水龙头领免费测试 ETH',
      '用全新测试钱包连接测试网，体验发币、交易与项目创建功能',
      '参与 Season 0 活动，留意官方排行榜与毕业空投注册（vibevibe.fun/airdrops）',
      '留意官方公布的 TGE 日期与个人分配规则，不轻信非官方代币合约'
    ],
    checklist_en: [
      'Open the official testnet testnet.vibevibe.fun (verify the official domain; do not click third-party airdrop links)',
      'Add the Robinhood Chain Testnet (chain ID 46630) to your wallet and claim free test ETH from the official faucet',
      'Connect with a fresh test wallet and try token launches, trading and project creation',
      'Take part in Season 0 and watch the official leaderboards and graduation-airdrop registration (vibevibe.fun/airdrops)',
      'Watch official announcements for the TGE date and per-user allocation rules — do not trust unofficial token contracts'
    ],
    checklist_links: ['https://testnet.vibevibe.fun', 'https://faucet.testnet.chain.robinhood.com', '', 'https://vibevibe.fun/airdrops', '']
  },
  {
    id: 'airdrop-20261112-grass-stage2',
    name_zh: 'Grass Stage 2 USDC 领取（仅限老参与者，2027 年 1 月 22 日截止）',
    name_en: 'Grass Stage 2 USDC Claim (Existing Participants Only, Closes Jan 22, 2027)',
    desc_zh: '约 10 分钟核对 + 连接钱包领取 · 0 新增资金（仅 Solana gas + 每笔 0.15 美元 Turnkey 手续费）：仅限 2024 年 10 月 14 日至 2026 年 6 月 8 日期间分享带宽赚过 Network Points（Epoch 1–19，须大于 0 分）的老用户；奖励按每 Network Point 0.0049 USDC 折算，以 USDC（Solana）发放，不新增发 GRASS 代币，持有 GRASS 不影响资格；领取窗口 2026 年 7 月 22 日至 2027 年 1 月 22 日，逾期未领作废，且全部领完可能提前关闭。注意：新用户无法参与；只认官方仪表盘 app.grass.io/dashboard（奖励条款指定的唯一领取站），不索要私钥/助记词，谨防仿冒领取站。',
    desc_en: '~10 minutes to check + connect wallet to claim · no new funds (Solana gas only + a $0.15 Turnkey fee per transaction): for existing Grass users only — those who earned Network Points (Epochs 1–19, more than 0 points) by sharing bandwidth between Oct 14, 2024 and Jun 8, 2026. Rewards convert at $0.0049 USDC per Network Point and pay out in USDC on Solana; no new GRASS is minted and holding GRASS does not affect eligibility. The claim window runs Jul 22, 2026 to Jan 22, 2027; unclaimed rewards expire and the window may close early once all allocations are claimed. Note: new users cannot join. Official dashboard only: app.grass.io/dashboard — the only claim site named in the Rewards Terms. Never share private keys/mnemonics; beware of fake claim sites.',
    deadline: '2027-01-22',
    tags: [
      { zh: '空投领取', en: 'Airdrop claim' },
      { zh: '仅限老参与者', en: 'Existing participants only' },
      { zh: '需连接钱包', en: 'Wallet required' },
      { zh: 'USDC 发放', en: 'Paid in USDC' }
    ],
    link: 'https://app.grass.io/dashboard',
    checklist_zh: [
      '直接在浏览器输入 app.grass.io/dashboard 打开官方仪表盘（勿点私信、回复或广告里的领取链接）',
      '登录 Stage 2 分享带宽时用的同一 Grass 账号，核对 USDC 分配额',
      '确认分配额与到账钱包（Solana），提交领取并支付少量 gas 与 0.15 美元 Turnkey 手续费',
      '在仪表盘核对 USDC 到账，不要买入 GRASS——持币不影响本次领取资格',
      '在 2027 年 1 月 22 日前完成领取，窗口可能提前关闭，不要拖到最后一天'
    ],
    checklist_en: [
      'Type app.grass.io/dashboard into your browser to open the official dashboard (never click claim links from DMs, replies or ads)',
      'Sign in with the same Grass account you used to share bandwidth in Stage 2 and check your USDC allocation',
      'Confirm the allocation and the receiving wallet (Solana), then submit the claim and pay the small gas fee plus the $0.15 Turnkey fee',
      'Verify the USDC credit on the dashboard — do not buy GRASS, as holding it does not affect this claim',
      'Finish before Jan 22, 2027; the window may close early, so do not leave it to the last day'
    ],
    checklist_links: ['https://app.grass.io/dashboard', '', '', '', '']
  },
  {
    id: 'airdrop-20261111-standx',
    name_zh: 'StandX DUSD 空投领取（取消发币，改发稳定币 DUSD，12 月 31 日截止）',
    name_en: 'StandX DUSD Airdrop Claim (Token Cancelled, Paid in DUSD Stablecoin, Closes Dec 31)',
    desc_zh: '约 10 分钟核对 + 连接钱包领取 · 0 新增资金（仅 gas）：仅限 StandX 老参与者——在 StandX 攒过积分或通过 Kaito 计划获分配的用户；项目 10 月 15 日宣布取消发币、改为一次性发放 DUSD 稳定币（无锁仓），领取窗口 11 月 2 日至 12 月 31 日 08:00（UTC），逾期未领作废；最终提现与 DUSD 赎回截止 2027 年 1 月 31 日。注意：新用户无法参与，分配额以官方查询页为准，官方明确不会通过私信索要助记词、不收解锁费；只认官方域名 standx.com，不索要私钥/助记词，谨防仿冒领取站。',
    desc_en: '~10 minutes to check + connect wallet to claim · no new funds (gas only): for existing StandX participants only — users who earned StandX points or received an allocation through the Kaito program. The project announced on Oct 15 it will not launch a token and will instead pay a one-time DUSD stablecoin distribution with no lockup; the claim window runs Nov 2 to Dec 31, 08:00 UTC, and unclaimed allocations expire. Final withdrawals and DUSD redemptions end Jan 31, 2027. Note: new users cannot join; amounts follow the official checker. The team will never DM you for a seed phrase or charge a fee to unlock a claim. Official domain only: standx.com, never share private keys/mnemonics; beware of fake claim sites.',
    deadline: '2026-12-31',
    tags: [
      { zh: '空投领取', en: 'Airdrop claim' },
      { zh: '仅限老参与者', en: 'Existing participants only' },
      { zh: '需连接钱包', en: 'Wallet required' },
      { zh: '0 新增资金', en: 'No new funds' }
    ],
    link: 'https://standx.com/airdrop',
    checklist_zh: [
      '直接在浏览器输入 standx.com/airdrop 打开官方领取页（勿点私信、回复或广告里的领取链接）',
      '连接在 StandX 活动时用的同一钱包（BNB Chain 或 Solana），核对 DUSD 分配额',
      '在 12 月 31 日 08:00（UTC）前提交领取，确认 DUSD 到账',
      '如需换回 USDT，按官方门户指引在 2027 年 1 月 31 日前完成赎回申请',
      '全程不向任何人提供助记词/私钥，不付任何“解锁费”'
    ],
    checklist_en: [
      'Type standx.com/airdrop into your browser to open the official claim page (never click claim links from DMs, replies or ads)',
      'Connect the same wallet you used on StandX (BNB Chain or Solana) and check your DUSD allocation',
      'Submit the claim before Dec 31, 08:00 UTC and confirm the DUSD credit',
      'To convert back to USDT, follow the official portal and submit the redemption request before Jan 31, 2027',
      'Never share your seed phrase or private key with anyone, and never pay any “unlock fee”'
    ],
    checklist_links: ['https://standx.com/airdrop', '', '', '', '']
  },
  {
    id: 'airdrop-20261105-incentiv',
    name_zh: 'Incentiv 主网 Epoch 0 XP 活动（$CENT 空投积分）',
    name_en: 'Incentiv Mainnet Epoch 0 XP Campaign ($CENT Airdrop Points)',
    desc_zh: '约 30 分钟上手 + 持续链上操作 · 主网操作可能产生 gas/桥接成本：EVM 兼容 PoW Layer 1 Incentiv 的主网 XP 活动 Epoch 0 进行中，在官方 Portal 创建主网钱包、做链上转账/兑换/桥接等 UserOps 赚 XP，活动期间符合条件的新 UserOps XP 享 3 倍加成；XP 路线需至少 1000 XP 才有资格，初始分配池为用户类别 8500 万枚 $CENT（含 XP、测试网与社区贡献，不只面向新参与者）。注意：达标不保证获得分配，个人分配额与领取日期尚未公布，奖励按 3 个月锁仓 + 12 个月线性释放；已在交易所交易的 CENT 与 Epoch 0 空投分配是两回事。需连接/创建主网钱包，只认官方域名 portal.incentiv.io / docs.incentiv.io，不索要私钥/助记词。',
    desc_en: '~30 minutes to start + ongoing on-chain activity · mainnet activity may incur gas/bridge costs: EVM-compatible PoW Layer 1 Incentiv\'s mainnet XP campaign Epoch 0 is live — create a mainnet wallet in the official Portal and earn XP from on-chain transfers, swaps, bridging and other UserOps, with a temporary 3x boost on eligible new UserOps XP. The XP route requires at least 1,000 XP to qualify; the initial Users-category pool is 85M $CENT (covering XP, testnet and community contributions, not only new participants). Note: qualifying does not guarantee an allocation, individual amounts and claim dates are unannounced, and rewards vest over a 3-month cliff plus 12 months linear; CENT already trading on exchanges is separate from Epoch 0 airdrop allocations. Wallet connection/creation required; official domains only: portal.incentiv.io / docs.incentiv.io, never share private keys/mnemonics.',
    deadline: '2026-11-30',
    tags: [
      { zh: '积分计划', en: 'Points program' },
      { zh: '主网交互', en: 'Mainnet activity' },
      { zh: '需连接钱包', en: 'Wallet required' },
      { zh: '可能产生 gas/桥接成本', en: 'Possible gas/bridge costs' }
    ],
    link: 'https://portal.incentiv.io/',
    checklist_zh: [
      '打开官方 Portal portal.incentiv.io（认准官方域名，勿点第三方空投链接）',
      '创建主网钱包并连接社交账号，查看 XP 与徽章面板',
      '做链上 UserOps（转账、兑换、桥接等）赚 XP，争取 3 倍加成期内的操作',
      '累积至少 1000 XP 以满足 XP 路线资格门槛，并留意 Mystery Box 与成就任务',
      '11 月 30 日 10:00（UTC）截止前完成操作，之后按官方公告等分配与领取规则'
    ],
    checklist_en: [
      'Open the official Portal portal.incentiv.io (verify the official domain; do not click third-party airdrop links)',
      'Create a mainnet wallet, connect social accounts, and check your XP and badges panel',
      'Do on-chain UserOps (transfers, swaps, bridging) to earn XP, using the 3x boost window while it lasts',
      'Reach at least 1,000 XP to meet the XP-route qualification threshold, and check Mystery Boxes and achievement tasks',
      'Finish activity before the Nov 30, 10:00 UTC deadline, then wait for official allocation and claim rules'
    ],
    checklist_links: ['https://portal.incentiv.io/', '', '', '', '']
  },
];
