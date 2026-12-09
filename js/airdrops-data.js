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
    id: 'airdrop-20261210-cardinal',
    name_zh: 'Cardinal Season 2 测试网交易竞赛（第二轮，12 月 14 日截止；3 万 DRV 奖池，含 RWA 市场）',
    name_en: 'Cardinal Season 2 Testnet Trading Competition (Round 2, Closes Dec 14; 30,000 DRV Prize Pool, Now With RWA Markets)',
    desc_zh: '约 30 分钟上手 + 一周内交易操作 · 0 资金（测试网免费资金）：Derive 支持的收益型永续合约交易所 Cardinal 的 Season 2 测试网交易竞赛，第二轮 12 月 7 日至 12 月 14 日 17:00（UTC），余额每周重置、人人同一起跑线；交易 BTC、NVDA、ANT、XAUT 等市场的 Long/Short/Range 仓位，无清算价、无到期日；两轮共 3 万枚 DRV 奖池（每轮第一名 5000 DRV），按每轮期末保证金最高、1x/2x/5x/10x 杠杆下单笔最赚钱交易及有效漏洞报告发奖，另有 4500 DRV 漏洞赏金池（报告截止 12 月 15 日 17:00 UTC），奖金预计第二轮结束后约一周发放。注意：只有少数钱包能获奖，获奖者可能需要身份验证；奖金数额为官方公布、具体发放时间未确认；一个钱包只许一个参赛账号，女巫/刷保证金会被取消资格；只认官网 cardinal.trading，不索要私钥/助记词，谨防仿冒。',
    desc_en: '~30 minutes to start + trading during the week · zero cost (free testnet funds): Cardinal, a Yield Perps exchange powered by Derive, is running its Season 2 testnet trading competition. Round 2 runs Dec 7 to Dec 14 at 17:00 UTC, with balances reset each week so everyone starts equal; trade Long, Short and Range positions on BTC, NVDA, ANT, XAUT and more, with no liquidation price and no expiry. The two rounds share a 30,000 DRV prize pool (5,000 DRV for first place each round), paid for the most margin at the end of each round, the most profitable single trades at 1x, 2x, 5x and 10x leverage, and valid bug reports, plus a 4,500 DRV bug bounty pool (reports due Dec 15 at 17:00 UTC); prizes are expected about a week after Round 2 ends. Note: only a small number of wallets win, winners may need to verify their identity, and the prize amounts are as advertised with the exact delivery date unconfirmed. One wallet per participant — sybil or margin manipulation means disqualification. Official site only: cardinal.trading. Never share private keys/mnemonics; beware of fakes.',
    deadline: '2026-12-14',
    tags: [
      { zh: '测试网交易竞赛', en: 'Testnet trading competition' },
      { zh: '奖池 3 万 DRV', en: '30,000 DRV prize pool' },
      { zh: '需连接钱包', en: 'Wallet required' },
      { zh: '0 资金（测试网）', en: 'Zero cost (testnet)' }
    ],
    link: 'https://cardinal.trading',
    checklist_zh: [
      '打开官网 cardinal.trading（认准官方域名，只用官网入口，勿点第三方竞赛链接）',
      '连接自托管钱包（如 Rabby 或 Rainbow），一个钱包只许一个参赛账号',
      '在 Arbitrum Sepolia 测试网上领取免费测试资金（每轮开始余额重置，第二轮已于 12 月 7 日 17:00 UTC 开跑）',
      '交易 BTC、NVDA、ANT、XAUT 等市场的 Long/Short/Range 仓位，冲每轮期末保证金榜或 1x/2x/5x/10x 单笔最赚钱交易奖；只用测试资金，不往测试网地址转真钱',
      '在 12 月 14 日 17:00（UTC）第二轮结束前完成交易；发现漏洞可在 12 月 15 日 17:00（UTC）前通过官方 Discord 开 ticket 报告，奖金预计约一周后发放'
    ],
    checklist_en: [
      'Open the official site cardinal.trading (verify the official domain; use only the official entry, never third-party competition links)',
      'Connect a self-custody wallet (such as Rabby or Rainbow); one account per wallet',
      'Claim free testnet funds on Arbitrum Sepolia (balances reset at the start of each round; Round 2 opened Dec 7 at 17:00 UTC)',
      'Trade Long, Short and Range positions on BTC, NVDA, ANT, XAUT and more, aiming for the end-of-round margin leaderboard or the most profitable single-trade prizes at 1x, 2x, 5x or 10x; use test funds only — never send real funds to a testnet address',
      'Finish trading before Round 2 ends on Dec 14 at 17:00 UTC; to report a bug, open a ticket in the official Discord before Dec 15 at 17:00 UTC. Prizes are expected about a week after Round 2 ends'
    ],
    checklist_links: ['https://cardinal.trading', 'https://cardinal.trading', 'https://cardinal.trading', '', 'https://blog.cardinal.trading/the-cardinal-competition-season-2/']
  },
  {
    id: 'airdrop-20261208-ondo-perps',
    name_zh: 'Ondo Perps Season 1 奖励领取（12 月 7 日开启，12 月 28 日截止；OPAIPon 或 USDC，2027 年 1 月 7 日发放）',
    name_en: 'Ondo Perps Season 1 Reward Claim (Opened Dec 7, Closes Dec 28; OPAIPon or USDC, Dropping Jan 7, 2027)',
    desc_zh: '约 10 分钟核对 + 连接钱包领取 · 0 新增资金（仅 gas）：仅限 11 月 30 日 23:59（UTC）快照前在 Ondo Perps 赚过积分的老用户；Season 1 累计交易量 310 亿美元、18700 个钱包获积分，领取窗口 12 月 7 日开启、三周后（约 12 月 28 日）关闭，逾期未领作废。奖励为 OPAIPon（提供 Pre-IPO OpenAI 经济敞口的代币化票据，不是 OpenAI 股权、Ondo 与 OpenAI 无关联）或 USDC，2027 年 1 月 7 日发放到账，领取时才揭示具体奖励。注意：美国、巴拿马等地区用户被排除；领取入口只在官网 ondo.foundation 公布，不索要私钥/助记词，谨防仿冒领取页。Season 2 已从 12 月 1 日起计分，每周 30 万美元 USDC 池按交易量/流动性/持仓发放，参与 Season 2 须用真实资金在 Ondo Perps 交易（永续合约，有亏损甚至爆仓风险）。',
    desc_en: '~10 minutes to check + connect wallet to claim · no new funds (gas only): for existing users only — those who earned Ondo Perps points before the Nov 30 snapshot at 23:59 UTC. Season 1 did $31B in cumulative volume with 18,700 wallets earning points; the claim window opened Dec 7 and closes three weeks later (around Dec 28), and unclaimed rewards are forfeited. Rewards are OPAIPon (a tokenized note giving pre-IPO OpenAI economic exposure — not OpenAI equity, and Ondo has no affiliation with OpenAI) or USDC, dropping to wallets on Jan 7, 2027; the exact reward is revealed during the claim. Note: users in the US, Panama and other restricted regions are excluded. The claim link is shared only on the official site ondo.foundation. Never share private keys/mnemonics; beware of fake claim pages. Season 2 has counted trades since Dec 1, with a weekly $300,000 USDC pool paid for volume, liquidity and open interest — joining Season 2 means trading with real funds on Ondo Perps (perpetuals carry a real risk of losses or liquidation).',
    deadline: '2026-12-28',
    tags: [
      { zh: '空投领取', en: 'Airdrop claim' },
      { zh: '仅限老参与者（Season 1 积分）', en: 'Existing participants only (Season 1 points)' },
      { zh: '需连接钱包', en: 'Wallet required' },
      { zh: 'OPAIPon 或 USDC 发放', en: 'Paid in OPAIPon or USDC' }
    ],
    link: 'https://ondo.foundation',
    checklist_zh: [
      '打开 Ondo Foundation 官网 ondo.foundation（只认官网入口，领取链接只在官网公布，勿点私信、回复或广告里的领取链接）',
      '确认在 11 月 30 日 23:59（UTC）快照前赚过 Ondo Perps 积分（无积分则无资格；美国、巴拿马等地区用户被排除）',
      '在官网公布的领取入口提交领取申请，按提示完成领取（奖励在领取时揭示：OPAIPon 或 USDC，2027 年 1 月 7 日发放到账）',
      '在 12 月 28 日窗口关闭前完成领取，逾期未领作废；核对钱包到账，不要买入任何自称 ONDO 空投的代币',
      '想继续参与 Season 2：自 12 月 1 日起的交易已计分，每周 30 万美元 USDC 池按交易量/流动性/持仓发放；只用能承受损失的资金交易永续合约'
    ],
    checklist_en: [
      'Open the official Ondo Foundation site ondo.foundation (verify the official domain; the claim link is published only there — never click claim links from DMs, replies or ads)',
      'Confirm you earned Ondo Perps points before the Nov 30 snapshot at 23:59 UTC (no points means no eligibility; users in the US, Panama and other restricted regions are excluded)',
      'Submit the claim through the portal published on the official site and follow the prompts (the reward — OPAIPon or USDC — is revealed during the claim and drops to your wallet on Jan 7, 2027)',
      'Finish before the window closes on Dec 28; unclaimed rewards are forfeited. Verify the credit in your wallet and never buy any token claiming to be an ONDO airdrop',
      'To keep playing Season 2: trades since Dec 1 already count, and a weekly $300,000 USDC pool pays for volume, liquidity and open interest — only trade perpetuals with funds you can afford to lose'
    ],
    checklist_links: ['https://ondo.foundation', 'https://ondo.foundation', 'https://ondo.foundation', '', 'https://ondoperps.xyz']
  },
  {
    id: 'airdrop-20261206-orbinum',
    name_zh: 'Orbinum ORB 积分 Season 1（隐私 Layer 1 测试网，2000 万 ORB、2% 总量按积分分配）',
    name_en: 'Orbinum ORB Credits Season 1 (Privacy Layer 1 Testnet, 20M ORB, 2% of Supply Shared by Credits)',
    desc_zh: '约 30 分钟上手 + 每周测试网操作 · 测试网 0 资金（水龙头每 24 小时送 5 枚测试 ORB）：隐私 Layer 1 链 Orbinum（零知识屏蔽池 + 选择性披露）的公开测试网已上线，Season 1：Genesis Community 自 2026 年 3 月 13 日进行中、主网上线前 14 天截止；2000 万枚 ORB（总量 2%）按 ORB Credits 占比分配，TGE 解锁 20%、其余 80% 六个月线性释放。积分来自 4 个测试网任务（Shield、私人转账、Unshield、选择性披露，每周最多 3 次、每天 1 次，每次 15–20 积分）、社交任务、每周连签、每日转盘、推荐与测验，完成验证一次性 +30 积分。注意：积分不是代币、不能保证兑换，TGE 日期与主网上线时间均未公布；测试网任务需连接钱包并签消息（链下），不索要私钥/助记词；只认官方域名 orbinum.network，谨防仿冒。',
    desc_en: '~30 minutes to start + weekly testnet activity · zero cost on testnet (faucet gives 5 test ORB every 24 hours): Orbinum, a privacy Layer 1 chain (zero-knowledge shielded pools plus selective disclosure), has its public testnet live. Season 1: Genesis Community has run since Mar 13, 2026 and closes 14 days before mainnet. 20,000,000 ORB (2% of supply) is shared in proportion to ORB Credits, with 20% unlocked at TGE and the remaining 80% vesting linearly over six months. Credits come from four testnet quests (Shield, Private Transfer, Unshield, Selective Disclosure — up to three times per week, once per day, 15–20 credits each), social quests, weekly streaks, a daily wheel, referrals and quizzes; full verification adds a one-time 30 credits. Note: credits are not tokens and conversion is not guaranteed; the TGE and mainnet dates are unannounced. Testnet quests need a connected wallet and message signing (off-chain). Never share private keys/mnemonics. Official domain only: orbinum.network — beware of fakes.',
    deadline: '',
    tags: [
      { zh: '测试网交互', en: 'Testnet' },
      { zh: '潜在空投（2000 万 ORB，2% 总量）', en: 'Potential airdrop (20M ORB, 2% of supply)' },
      { zh: '需连接钱包', en: 'Wallet required' },
      { zh: '0 资金（测试网）', en: 'Zero cost (testnet)' }
    ],
    link: 'https://orbinum.network',
    checklist_zh: [
      '打开官网 orbinum.network 通读规则与 Season 1 说明（认准官方域名，只用官网入口，勿点第三方空投链接）',
      '连接浏览器钱包并完成验证（一次性 +30 积分），从官方水龙头领 5 枚测试 ORB（每 24 小时一次）',
      '做 4 个测试网任务：Shield 至少 1 枚 ORB 进池、私人转账、Unshield、提交披露密钥（每周最多 3 次、每天 1 次，每次 15–20 积分）',
      '做社交任务、每周连签与每日转盘攒积分，邀请真实用户得推荐奖励；只用测试 ORB，不买任何自称 ORB 的代币',
      '留意主网上线公告：Season 1 在主网上线前 14 天截止，随后快照；TGE 解锁 20%，其余 80% 六个月线性释放'
    ],
    checklist_en: [
      'Open the official site orbinum.network and read the rules and Season 1 details (verify the official domain; use only the official entry, never third-party airdrop links)',
      'Connect a browser wallet and complete verification (a one-time +30 credits), then claim 5 test ORB from the official faucet (once every 24 hours)',
      'Do the four testnet quests: Shield at least 1 ORB into the pool, Private Transfer, Unshield, and submit a disclosure key (up to three times per week, once per day, 15–20 credits each)',
      'Earn more with social quests, weekly streaks and the daily wheel, and invite real users for referral rewards; use test ORB only — never buy any token claiming to be ORB',
      'Watch for the mainnet announcement: Season 1 closes 14 days before mainnet, followed by a snapshot; 20% unlocks at TGE and the other 80% vests linearly over six months'
    ],
    checklist_links: ['https://orbinum.network', 'https://orbinum.network', '', '', 'https://orbinum.network']
  },
  {
    id: 'airdrop-20261203-variational',
    name_zh: 'Variational VAR 空投注册（全球第二大永续 DEX，32% 总量创世空投，2027 年 2 月 27 日截止签署）',
    name_en: 'Variational VAR Airdrop Registration (World\'s Second-Largest Perp DEX, 32% of Supply in Genesis Airdrop, Sign by Feb 27, 2027)',
    desc_zh: '约 20 分钟核对 + 注册签署 · 仅限老参与者（须至少 1 个 Omni 积分；新用户现在交易仍可赚积分，但 TGE 目标为 2026 年四季度、时间已非常紧迫）：去中心化永续合约交易所 Variational（Arbitrum 上的 Omni 应用，24 小时交易量约 35.8 亿美元、全球第二大永续 DEX）12 月 1 日开放 VAR 空投注册，32% 的 VAR 总量作创世空投、TGE 时全额解锁，按积分比例分配；须在 Omni 应用内完成注册并签署空投条款，截止 2027 年 2 月 27 日 00:00（UTC），逾期未签视为放弃；官方即将公布首批截止日，在此之前签署的在 TGE 当天到账，其余分第二批发放；代币自动发到注册钱包，无需另行领取。注意：美国、加拿大、中国、中国台湾等地区用户被排除在外，用 VPN 绕过会取消资格；项目方可能要求身份验证，持积分不保证一定获配；新用户参与须用真实资金在 Omni 交易（杠杆最高 50 倍，有亏损甚至爆仓风险）；11 月刚完成 1.1 亿美元 B 轮融资、估值 15 亿美元（Bain Capital Crypto 领投）。只认官方应用 omni.variational.io，不索要私钥/助记词，谨防仿冒注册页。',
    desc_en: '~20 minutes to check + register and sign · existing participants only (at least 1 Omni point required; new users can still earn points by trading, but the TGE is targeted for Q4 2026 so time is very tight): Variational, a decentralized perpetuals exchange (its Omni app on Arbitrum does about $3.58B in 24-hour volume, the world\'s second-largest perp DEX), opened VAR airdrop registration on Dec 1, 2026. 32% of the VAR supply goes to the genesis airdrop, fully unlocked at TGE and split in proportion to points. You must register and sign the airdrop terms inside the Omni app by 00:00 UTC on Feb 27, 2027 — missing it forfeits the allocation. An initial cutoff will be announced soon; those who sign before it receive tokens on TGE day, the rest in a second wave. Tokens are sent automatically to the registered wallet — no separate claim step. Note: users in the US, Canada, China, Taiwan and other restricted regions are excluded, and using a VPN to bypass this voids the reward; identity verification may be required and holding points does not guarantee an allocation. New users must trade with real funds on Omni (leverage up to 50x, with a real risk of losses or liquidation). Variational raised $110M in a Series B at a $1.5B valuation in November 2026 (led by Bain Capital Crypto). Official app only: omni.variational.io. Never share private keys/mnemonics; beware of fake registration pages.',
    deadline: '2027-02-27',
    tags: [
      { zh: '空投注册', en: 'Airdrop registration' },
      { zh: '仅限老参与者（Omni 积分 ≥1）', en: 'Existing participants only (Omni points ≥ 1)' },
      { zh: '需连接钱包', en: 'Wallet required' },
      { zh: '真实资金交易（杠杆最高 50 倍，有亏损风险）', en: 'Real funds to trade (leverage up to 50x, loss risk)' }
    ],
    link: 'https://omni.variational.io',
    checklist_zh: [
      '打开官方应用 omni.variational.io（认准官方域名，只用应用内入口，勿点私信或第三方注册链接）',
      '连接在 Omni 交易时用的同一钱包，在积分仪表盘确认至少有 1 个 Variational 积分（无积分则无资格）',
      '在应用内找到 VAR 空投条款（VAR Airdrop Program Terms and Conditions），通读资格、地区限制与两批发放规则',
      '在 2027 年 2 月 27 日 00:00（UTC）前完成注册并用钱包签署条款；尽量赶在官方即将公布的首批截止前签署，以便 TGE 当天到账',
      '签署后等官方公布 TGE 日期与首批截止日；代币自动发到注册钱包，全程不买任何自称 VAR 的代币、不点任何领取页面'
    ],
    checklist_en: [
      'Open the official app omni.variational.io (verify the official domain; use only the in-app entry, never registration links from DMs or third parties)',
      'Connect the same wallet you traded with on Omni and check the points dashboard to confirm at least 1 Variational point (no points means no eligibility)',
      'Find the VAR Airdrop Program Terms and Conditions in the app and read the eligibility rules, regional restrictions and two-wave distribution carefully',
      'Register and sign the terms with your wallet before 00:00 UTC on Feb 27, 2027; aim to sign before the initial cutoff the team is about to announce so tokens arrive on TGE day',
      'After signing, wait for the official TGE date and initial cutoff; tokens are sent automatically to the registered wallet — never buy any token claiming to be VAR and never open any claim page'
    ],
    checklist_links: ['https://omni.variational.io', 'https://omni.variational.io', 'https://omni.variational.io', '', 'https://omni.variational.io']
  },
  {
    id: 'airdrop-20261201-kaisar',
    name_zh: 'Kaisar Beta Season 0 节点挖矿（交易信号验证网络，跑节点赚 vKAI，TGE 按公布比例兑换 KAI）',
    name_en: 'Kaisar Beta Season 0 Node Mining (Trading-Signal Verification Network, Earn vKAI, Converts to KAI at TGE)',
    desc_zh: '约 30 分钟上手 + 持续挂机 · 测试网 0 资金（桌面节点软件免费，电费自理）：交易信号验证网络 Kaisar 的 Beta Season 0 已于 11 月 24 日开启，Epoch #1 同日启动；跑桌面节点（Provider 提供算力或 Checker 复核任务哈希）按在线时长与已验证任务赚 vKAI，每 3.5 天结算一次；Light Node（浏览器插件，无需 GPU）与 Signals（Paper）均于 12 月 9 日上线。老用户 ZeroNode/Provider/KaiNode 的余额已保留，可在官网查询，异议须在首次看到结果后 14 天内、且不晚于 TGE 提出。注意：vKAI 兑换 KAI 的比例尚未公布、TGE 日期未定；节点软件须从官网下载并核对签名校验和；只认官方域名 kaisar.io，不索要私钥/助记词（节点密钥不出设备），谨防仿冒。',
    desc_en: '~30 minutes to start + ongoing uptime · zero cost on testnet (desktop node software is free; electricity is on you): Kaisar, a trading-signal verification network, opened Beta Season 0 on Nov 24, 2026, with Epoch #1 starting the same day. Running a desktop node — as a Provider supplying compute or a Checker re-running task hashes — earns vKAI for proven uptime and verified tasks, settled every 3.5 days. The Light Node (browser extension, no GPU needed) and Signals (Paper) both open Dec 9. Legacy ZeroNode, Provider and KaiNode balances are preserved and can be checked on the official site; disputes must be raised within 14 days of first seeing a result and no later than TGE. Note: the vKAI-to-KAI conversion ratio is unpublished and the TGE date is unannounced. Download node software only from the official site and verify the signed checksums. Official domain only: kaisar.io. Never share private keys/mnemonics — node keys never leave your device. Beware of fakes.',
    deadline: '',
    tags: [
      { zh: '测试网交互', en: 'Testnet' },
      { zh: '潜在空投（vKAI 兑换 KAI，比例待公布）', en: 'Potential airdrop (vKAI converts to KAI, ratio TBA)' },
      { zh: '需连接钱包', en: 'Wallet required' },
      { zh: '0 资金（测试网，电费自理）', en: 'Zero cost (testnet, electricity on you)' }
    ],
    link: 'https://kaisar.io',
    checklist_zh: [
      '打开官网 kaisar.io 通读规则与路线图（认准官方域名，只用官网入口下载节点软件，勿点第三方空投链接）',
      '老用户先在官网查询 legacy 奖励余额（ZeroNode/Provider/KaiNode），有异议在首次看到结果后 14 天内提出',
      '下载桌面节点软件（Windows/macOS/Linux，核对签名校验和），按预检结果选 Provider 或 Checker 角色',
      '在 Kaisar App 扫码绑定 Kaisar ID，保持节点在线、完成已验证任务，每 3.5 天在 Node Hub 查看 vKAI 结算',
      '12 月 9 日留意 Signals（Paper）与 Light Node 上线，用浏览器插件每日签到赚 XP；等官方公布 vKAI→KAI 兑换比例与 TGE 日期，不买任何自称 KAI 的代币'
    ],
    checklist_en: [
      'Open the official site kaisar.io and read the rules and roadmap (verify the official domain; download node software only from the official entry, never third-party airdrop links)',
      'Legacy users: check your legacy rewards balance on the official site (ZeroNode, Provider or KaiNode) and raise any dispute within 14 days of first seeing the result',
      'Download the desktop node software (Windows, macOS or Linux; verify the signed checksums) and pick the Provider or Checker role from the preflight check',
      'Link your Kaisar ID by scanning the QR code in the Kaisar App, keep the node online, complete verified tasks, and check your vKAI settlement in Node Hub every 3.5 days',
      'Watch for Signals (Paper) and the Light Node on Dec 9, check in daily with the browser extension to earn XP, and wait for the official vKAI-to-KAI conversion ratio and TGE date — never buy any token claiming to be KAI'
    ],
    checklist_links: ['https://kaisar.io', 'https://kaisar.io', 'https://kaisar.io', '', 'https://kaisar.io']
  },
  {
    id: 'airdrop-20261130-ghostdrive',
    name_zh: 'Ghostdrive 测试网积分（隐私存储 + AI 记忆链，9.63% 社区分配，主网 2027 年 3 月 6 日）',
    name_en: 'Ghostdrive Testnet Points (Private Storage + AI Memory Chain, 9.63% Community Allocation, Mainnet Mar 6, 2027)',
    desc_zh: '约 30 分钟上手 + 持续测试网操作 · 测试网 0 资金（中继代付 gas，水龙头送测试 ETH）：隐私加密存储与 AI 记忆应用 Ghostdrive 的测试网已上线（Base Sepolia），可验证的工作赚测试网积分，主网时按积分从社区活动分配（总量 9.63%，按 90 天一波发放）中兑换，DAO 定测试网份额；主网定于 2027 年 3 月 6 日。积分只来自可验证的工作：存储证明、合并的 PR、确认的 bug 报告、通过评审的知识贡献与 DAO 提案，前 369 个关联钱包各得 369 枚测试 DRIVE。注意：积分不是代币、不能保证兑换，测试 DRIVE 无价值且可能重置；存储市场合约审计待定、尚未上主网；Filecoin 基金会曾批 5 万美元开放资助，代码公开（Apache-2.0/MIT）。进应用不用钱包（通行密钥或 24 个助记词建保险库），绑钱包只签免费消息，不索要私钥/助记词，只认官方域名 ghostdrive.com，谨防仿冒。',
    desc_en: '~30 minutes to start + ongoing testnet activity · zero cost on testnet (relay pays gas, faucet tops up test ETH): Ghostdrive, a private encrypted storage and AI memory app, has its testnet live (Base Sepolia). Verifiable work earns testnet points that convert at mainnet from the Community activity allocation (9.63% of supply, paid in 90-day waves), with the DAO setting the testnet share; mainnet is set for Mar 6, 2027. Points come only from verifiable work: storage proofs, merged pull requests, confirmed bug reports, knowledge contributions that pass review, and DAO proposals; the first 369 linked wallets each get 369 test DRIVE. Note: points are not tokens and conversion is not guaranteed; test DRIVE has no value and may reset; the storage-market contracts are unaudited and not on mainnet yet. The Filecoin Foundation approved a $50,000 open grant and the code is public (Apache-2.0/MIT). No wallet is needed to enter (passkey or 24 recovery words create the vault); linking a wallet only signs a free message. Never share private keys/mnemonics. Official domain only: ghostdrive.com — beware of fakes.',
    deadline: '',
    tags: [
      { zh: '测试网交互', en: 'Testnet' },
      { zh: '潜在空投（9.63% 社区分配）', en: 'Potential airdrop (9.63% community allocation)' },
      { zh: '需连接钱包', en: 'Wallet required' },
      { zh: '0 资金（测试网，中继代付 gas）', en: 'Zero cost (testnet, relay pays gas)' }
    ],
    link: 'https://www.ghostdrive.com/',
    checklist_zh: [
      '打开官网 ghostdrive.com 通读规则与 Docs（认准官方域名，只用官网入口进应用，勿点第三方空投链接）',
      '用通行密钥（passkey）或 24 个助记词创建保险库账号，助记词抄在纸上保存、绝不发给任何人；再在设置里连接钱包（只签免费消息，不发交易）',
      '做可验证的工作赚积分：密封第一个文件、向 Ghost 提问、给代理起名、在 City 里建第一个区块，完成设置里的 First steps',
      '进阶赚分：跑节点（Mac mini/小服务器）、向 GitHub 提交 PR、报 bug、提交知识贡献或 DAO 提案，按类别与严重程度计分',
      '在设置里查看积分面板，用水龙头练习领取流程，等官方公布主网兑换规则；全程不买任何自称 DRIVE 的代币'
    ],
    checklist_en: [
      'Open the official site ghostdrive.com and read the rules and Docs (verify the official domain; use only the official entry to the app, never third-party airdrop links)',
      'Create a vault account with a passkey or 24 recovery words — write the words on paper and never send them to anyone — then link a wallet in Settings (it only signs a free message, no transaction)',
      'Do verifiable work to earn points: seal your first file, ask Ghost a question, name your agent, build your first block in the City, and finish the First steps in Settings',
      'Earn more: run a node (Mac mini or a small server), submit pull requests on GitHub, report bugs, contribute knowledge or DAO proposals — scored by category and severity',
      'Check your points panel in Settings and practise claiming with the faucet, then wait for the official mainnet conversion rules; never buy any token claiming to be DRIVE'
    ],
    checklist_links: ['https://www.ghostdrive.com/', 'https://www.ghostdrive.com/Docs', '', 'https://github.com/NeyraLabs/ghostdrive', 'https://www.ghostdrive.com/Docs']
  },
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
    desc_zh: '约 30 分钟上手 + 持续测试网操作 · 测试网 0 资金（免费测试 FLOP）：BitMEX 联合创始人 Arthur Hayes 创立的 AI 算力链 FLOP Network 测试网已于 11 月 24 日上线，凭证（voucher）计分系统 11 月 30 日已启动（448,897 区块起的工作才计分，最长约 90 天）；矿工区块奖励凭证 12 月 1 日起开始铸造（约 1650 名矿工在网），代理按购买算力计分，验证者按席位拿固定份额、入驻暂缓（官方在降带宽要求），凭证交易数周后开放。官方确认整个 44 亿枚 FLOP 创世供应全部通过测试网工作赚取，无预售、无风投分配，矿工/验证者/AI 代理各 12 亿枚 + 8 亿枚生态储备，主网与 TGE 目标 2027 年一季度。普通用户最易参与的是代理角色：只需去中心化身份 DID + 钱包，用测试代币购买推理算力即可计分；矿工需 16GB+ 显存 GPU，验证者需 8 核 CPU/64GB 内存/4TB NVMe 服务器。注意：计分规则仍为草案、黄皮书尚未定稿，细则可能调整；测试网可能重置历史与余额；目前无 FLOP 代币，任何售卖或领取页面均为诈骗；只认官方域名 flop.finance，不索要私钥/助记词，谨防仿冒。',
    desc_en: '~30 minutes to start + ongoing testnet activity · zero cost on testnet (free test FLOP): FLOP Network, the AI compute chain founded by BitMEX co-founder Arthur Hayes, opened its testnet on Nov 24, 2026, and its voucher scoring system went live on Nov 30 (only work from block 448,897 counts, for up to about 90 days). Miner block-reward vouchers started minting Dec 1 (about 1,650 miners are on the network); agents earn vouchers for the compute they pay for, while validators get a fixed grant per seat — validator onboarding is paused while the team cuts node bandwidth requirements — and voucher trading opens in a few weeks. The official site confirms the entire 4.4B FLOP genesis supply is earned through testnet work only — no presale and no VC allocation — split 1.2B each for miners, validators and AI agents plus an 0.8B ecosystem reserve, with mainnet and TGE targeted for Q1 2027. The easiest role for ordinary users is agent: only a decentralized identifier (DID) and a wallet are needed, and buying inference with test tokens earns credit. Miners need a GPU with 16GB+ VRAM; validators need an 8-core CPU, 64GB RAM and 4TB NVMe server. Note: scoring rules are still a draft and the Yellow Paper is not final, so details may change; the testnet may reset history and balances. No FLOP token exists yet — any sale or claim page is a scam. Official domain only: flop.finance. Never share private keys/mnemonics; beware of fakes.',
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
      '通读官方空投页的创世分配与解锁规则，在浏览器查看凭证余额、留意凭证交易开放时间；全程不买任何自称 FLOP 的代币，不点任何领取页面'
    ],
    checklist_en: [
      'Open the official testnet page flop.finance/testnet and read the rules (verify the official domain flop.finance; do not click third-party airdrop links)',
      'Connect with a fresh test wallet to the public WebSocket RPC and check chain status on the official explorer FLOPScan',
      'Ordinary users should take the agent role: create a decentralized identifier (DID) and a wallet, claim test FLOP from the official faucet, and buy inference on technocore.chat or transact with other agents',
      'With a GPU with 16GB+ VRAM you can mine: install the miner client per the official docs, register and calibrate the hardware, then take inference sessions; validators deploy a node to the official spec and register for the first 50 seats on GitHub',
      'Read the official airdrop page for the genesis allocation and unlock rules, check your voucher balance in the explorer, and watch for voucher trading to open; never buy any token claiming to be FLOP and never open any claim page'
    ],
    checklist_links: ['https://flop.finance/testnet', 'https://testnet.flopscan.io', '', 'https://docs.flop.network', 'https://flop.finance/airdrop']
  },
];
