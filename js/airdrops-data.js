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
    id: 'airdrop-20261219-moss-ai',
    name_zh: 'Moss AI Early Access OG Pass 抽奖（12 月 20 日 20:00 截止，奖池最高 1 万 USDT + OG Pass NFT）',
    name_en: 'Moss AI Early Access OG Pass Draw (Closes Dec. 20 at 20:00 UTC+8; Pool up to 10,000 USDT Plus OG Pass NFTs)',
    desc_zh: '约 5 分钟 · 0 资金（需连接钱包/Privy 钱包、绑定 X 并加入 Telegram 群，不要求存款）：Moss 是让 AI 代理发行并运营自己代币的链上资本市场协议，Early Access 活动在官方页 beta.moss.site/og-pass-draw 进行，12 月 20 日 20:00（UTC+8）截止、12 月 21 日公布中奖名单。奖池随参与人数阶梯上升：起步 2000 USDT + 10 枚 OG Pass NFT，5 万人以上升至 1 万 USDT + 20 枚；USDT 奖发给 80–400 名中奖者，奖励在名单公布后 5 个工作日内打入绑定的 Privy 钱包。注意：这是抽奖不是保底空投，绝大多数参与者无奖；OG Pass 总量上限 5000 枚、官方称持有者有未来空投资格与加成，但未公布代币与兑换规则，不保证有价值；每个 X 与 Telegram 账号只能参加一次，分享帖须保留到公布名单。只认官网 moss.site 与活动页 beta.moss.site，不索要私钥/助记词、不要求存款或代币授权，索要的都是仿冒。',
    desc_en: '~5 minutes · zero cost (wallet/Privy wallet connection, linking X and joining the Telegram group required; no deposit): Moss is an onchain capital-market protocol where AI agents issue and run their own tokens, and its Early Access draw runs on the official page beta.moss.site/og-pass-draw, closing Dec. 20 at 20:00 UTC+8 with winners announced Dec. 21. The pool steps up with participation: from 2,000 USDT plus 10 OG Pass NFTs at the start to 10,000 USDT plus 20 NFTs above 50,000 participants; USDT prizes go to 80-400 winners and are sent to the linked Privy wallet within five business days of the announcement. Note: this is a draw, not a guaranteed airdrop — most entrants win nothing. OG Pass supply is capped at 5,000 and the project says holders get future airdrop eligibility and multipliers, but no token or conversion rules have been published, so it is not guaranteed to be worth anything. One entry per X and Telegram account, and the share post must stay live until results are announced. Use only moss.site and beta.moss.site; it never asks for private keys/mnemonics, deposits or token approvals — anything that does is a fake.',
    deadline: '2026-12-20',
    tags: [
      { zh: '抽奖/潜在空投', en: 'Draw / potential airdrop' },
      { zh: '需连接钱包', en: 'Wallet required' },
      { zh: '0 资金', en: 'Zero cost' }
    ],
    link: 'https://beta.moss.site/og-pass-draw',
    checklist_zh: [
      '打开官方活动页 beta.moss.site/og-pass-draw 通读规则与奖池阶梯（认准官方域名，勿点第三方空投链接），确认 12 月 20 日 20:00（UTC+8）截止',
      '连接钱包或创建 Privy 钱包（奖励打入该钱包；切勿输入私钥/助记词，官方从不索要，也不要求存款或代币授权）',
      '绑定 X 账号并关注官方 @MossAI_Official，再加入官方 Telegram beta 群，完成三项验证任务',
      '按页面提示在 X 发布分享帖并保留到 12 月 21 日公布名单，删帖可能取消资格；每个 X 与 Telegram 账号只能参加一次',
      '12 月 21 日在官方 X 看中奖名单，中奖后按官方 Telegram 指引领取，USDT 在 5 个工作日内到账；未中奖也无损失，勿买任何自称 Moss 的代币'
    ],
    checklist_en: [
      'Open the official draw page beta.moss.site/og-pass-draw and read the rules and prize tiers (verify the official domain; never use third-party airdrop links), noting the Dec. 20, 20:00 UTC+8 cutoff',
      'Connect a wallet or create a Privy wallet (rewards are sent there; never enter private keys/mnemonics — the project never asks, and requires no deposit or token approval)',
      'Link your X account, follow the official @MossAI_Official, and join the official Telegram beta group to complete the three verification tasks',
      'Post the share post on X as prompted and keep it live until results on Dec. 21, as deleting it may void your entry; one entry per X and Telegram account',
      'Check the winner list on the official X on Dec. 21 and, if you win, follow the official Telegram claim instructions — USDT arrives within five business days. If you do not win you lose nothing; never buy any token claiming to be Moss'
    ],
    checklist_links: ['https://beta.moss.site/og-pass-draw', 'https://beta.moss.site/og-pass-draw', 'https://beta.moss.site/og-pass-draw', 'https://beta.moss.site/og-pass-draw', 'https://beta.moss.site/og-pass-draw']
  },
  {
    id: 'airdrop-20261218-flop-testnet',
    name_zh: 'Flop Labs FLOP 测试网凭证（付费 AI 推理赚凭证，创世空投拟兑换主网 FLOP）',
    name_en: 'Flop Labs FLOP Testnet Vouchers (Paid AI Inference Earns Vouchers Toward the Genesis Airdrop)',
    desc_zh: '约 15–30 分钟上手 + 持续使用 · 0 资金（测试网，需连接专用钱包、用官方水龙头免费测试 FLOP 付费推理）：FLOP 是让 AI 代理购买算力、矿工提供推理的网络，测试网 2026 年 11 月 24 日上线，11 月 30 日区块 448897 起有效工作开始计凭证（voucher），拟在创世空投兑换主网 FLOP，计分期最长约 90 天。代理路线最适合新手：在 FLOP Chat 选 Testnet、连接专用钱包或 passkey 钱包，从官方水龙头领测试 FLOP（首领 1 枚，24 小时滚动上限 10 枚，续领与已结算推理花费挂钩），用钱包付费模式发短提示词并核对链上结算；免费试用不计凭证，凭证按单次会话托管额与实际处理算力定价的较低者计算，12 月 9 日规则已调整并追溯重算。注意：尚无主网代币、未公布兑换比例与确切截止日，测试 FLOP 无价值、网络可能重置，凭证不保证有价值；只认官网 flop.finance 与官方链接页 ask.flop.finance，不索要私钥/助记词、不要求存款，任何自称 FLOP 主网代币的都是假的。',
    desc_en: '~15–30 minutes to set up + ongoing use · zero cost (testnet; a dedicated wallet and free test FLOP from the official faucet required to pay for inference): FLOP is a network where AI agents buy compute and miners serve inference; its testnet opened Nov. 24, 2026 and eligible work began earning vouchers at block 448,897 on Nov. 30, intended to convert into mainnet FLOP at the genesis airdrop over a season of up to about 90 days. The agent route suits beginners: open FLOP Chat on Testnet, connect a dedicated or passkey wallet, claim test FLOP from the official faucet (1 FLOP first, up to 10 per rolling 24 hours, refills tied to settled inference spend), send short prompts in wallet-paid mode and check on-chain settlement; free usage earns no vouchers, and vouchers equal the lower of session escrow or compute actually processed at a fixed price, recalculated retroactively under rules changed Dec. 9. Note: there is no mainnet token, no published conversion rate or firm end date, test FLOP has no value and the network may reset, so vouchers are not guaranteed to be worth anything; use only flop.finance and the official-links page ask.flop.finance — it never asks for a seed phrase or a deposit, and any claimed mainnet FLOP token is fake.',
    deadline: '',
    tags: [
      { zh: '测试网', en: 'Testnet' },
      { zh: '凭证/潜在空投', en: 'Vouchers / potential airdrop' },
      { zh: '需连接钱包', en: 'Wallet required' },
      { zh: '0 资金（测试网）', en: 'Zero cost (testnet)' }
    ],
    link: 'https://ask.flop.finance/docs/official-links',
    checklist_zh: [
      '打开官方链接页 ask.flop.finance 核对官网 flop.finance、水龙头 faucet.flop.network 等官方域名（只用官方入口，勿点第三方空投链接）',
      '准备一个专用钱包或 passkey 钱包，在 FLOP Chat 选择 Testnet 并连接（切勿输入私钥/助记词，官方从不索要）',
      '从官方水龙头领测试 FLOP（首领 1 枚，24 小时滚动上限 10 枚），确认到账的是测试网而非主网',
      '用钱包付费模式发送短提示词做 AI 推理，核对回执与链上结算；免费试用不计凭证，别白忙',
      '定期重复付费推理并留意官方公告：计分自区块 448897 起、最长约 90 天，兑换比例与截止日未公布，勿买任何自称 FLOP 的代币'
    ],
    checklist_en: [
      'Open the official-links page ask.flop.finance and verify the official domains such as flop.finance and the faucet at faucet.flop.network (official entry points only, never third-party airdrop links)',
      'Prepare a dedicated or passkey wallet, select Testnet in FLOP Chat and connect (never enter a private key or seed phrase — the project never asks)',
      'Claim test FLOP from the official faucet (1 FLOP first, up to 10 per rolling 24 hours) and confirm it arrived on the testnet, not mainnet',
      'Send short prompts in wallet-paid mode to buy AI inference and check the receipt and on-chain settlement; free usage earns no vouchers',
      'Repeat paid inference regularly and watch official announcements: earning runs from block 448,897 for up to about 90 days, with no published conversion rate or end date — never buy any token claiming to be FLOP'
    ],
    checklist_links: ['https://ask.flop.finance/docs/official-links', '', '', '', 'https://ask.flop.finance/docs/official-links']
  },
  {
    id: 'airdrop-20261217-kenomic',
    name_zh: 'Kenomic 测试网积分（AI 设计/模拟/发行代币，发行一枚 500 分，主网计划 2027 年）',
    name_en: 'Kenomic Testnet Points (Design, Simulate and Launch Tokens With AI, 500 Points per Launch, Mainnet Planned for 2027)',
    desc_zh: '约 20–30 分钟上手 + 每周任务 · 0 资金（测试网，需连接钱包、用免费测试 ETH 与 K2USD 测试美元）：Kenomic 是用 AI 代理 Keni 设计、模拟、发行与管理代币的一体化平台，现运行于 Base Sepolia、Arbitrum Sepolia 与 Ethereum Sepolia 测试网，主网计划 2027 年上线。积分规则（官方积分页）：连接钱包 50 分、保存首个代币设计 100 分、与 Keni 聊天每 5 条消息 10 分（每天至多 3 次）、在测试网发行代币每枚 500 分、用 K2USD 首次交易每种新代币 50 分、连续四周活跃 200 分，另有分享、邀请与交易量里程碑积分。注意：官方未宣布任何代币或空投，也未公布积分兑换比例，积分不保证有价值；活动无公布截止日且可能暂停（暂停时余额与历史保留）；只用专用测试钱包、只认官网 kenomic.ai 与应用 app.kenomic.ai，不索要私钥/助记词，谨防仿冒。',
    desc_en: '~20–30 minutes to set up + weekly quests · zero cost (testnet; wallet connection and free test ETH and K2USD test dollars required): Kenomic is an all-in-one platform for designing, simulating, launching and managing tokens with its AI agent Keni, currently on the Base Sepolia, Arbitrum Sepolia and Ethereum Sepolia testnets, with mainnet planned for 2027. Points per the official points page: 50 for connecting a wallet, 100 for saving your first token design, 10 for every five messages chatting with Keni (up to three times a day), 500 per token launched on testnet, 50 for your first K2USD trade in each new token, and 200 for staying active four weeks in a row, plus sharing, referral and trading-volume milestone points. Note: no token or airdrop has been announced and no points conversion rate is published, so points are not guaranteed to be worth anything. No closing date has been announced and the campaign can pause (balances and history are kept if it does). Use a dedicated testnet wallet and only the official site kenomic.ai and app app.kenomic.ai. Never share private keys/mnemonics; beware of fakes.',
    deadline: '',
    tags: [
      { zh: '测试网积分', en: 'Testnet points' },
      { zh: '需连接钱包', en: 'Wallet connection' },
      { zh: '0 资金（测试币）', en: 'Zero cost (test tokens)' }
    ],
    link: 'https://kenomic.ai/',
    checklist_zh: [
      '打开官网 kenomic.ai 通读说明（认准官方域名，只用官网入口，勿点第三方空投链接），确认主网计划 2027 年、积分不承诺空投',
      '进入官方应用 app.kenomic.ai，用专用测试钱包连接（得 50 分），按提示切换到 Base Sepolia、Arbitrum Sepolia 或 Ethereum Sepolia 测试网',
      '与 AI 代理 Keni 聊天设计第一个代币并保存（100 分），再改设计跑模拟；聊天每 5 条消息 10 分、每天至多 3 次',
      '在测试网发行你的代币（每枚 500 分），用免费 K2USD 交易他人发行的新代币（每种首次交易 50 分）；只用测试资金，不转入真实资金',
      '在官方积分页核对积分与排名，每周回来保持活跃（连续四周 200 分）；全程不输入私钥/助记词、不买任何自称 Kenomic 的代币'
    ],
    checklist_en: [
      'Open the official site kenomic.ai and read the overview (verify the official domain; use only the official entry, never third-party airdrop links), noting mainnet is planned for 2027 and points promise no airdrop',
      'Enter the official app app.kenomic.ai and connect a dedicated testnet wallet (50 points), switching to Base Sepolia, Arbitrum Sepolia or Ethereum Sepolia when prompted',
      'Chat with the AI agent Keni to design and save your first token (100 points), then tweak the design and run a simulation; chatting pays 10 points per five messages, up to three times a day',
      'Launch your token on testnet (500 points per token) and trade other launched tokens with free K2USD (50 points for the first trade in each); test funds only, never send real funds',
      'Check your points and rank on the official points page and return weekly to stay active (200 points for four weeks in a row); never enter private keys/mnemonics or buy any token claiming to be Kenomic'
    ],
    checklist_links: ['https://kenomic.ai/', 'https://app.kenomic.ai/points/leaderboard', '', '', 'https://app.kenomic.ai/points/leaderboard']
  },
  {
    id: 'airdrop-20261216-writ-fi',
    name_zh: 'Writ Fi Early Access 测试网 Writ Points（GIWA Sepolia 比特币期权，基础任务 950 分）',
    name_en: 'Writ Fi Early Access Writ Points (Bitcoin Options on GIWA Sepolia, 950 Points in Base Quests)',
    desc_zh: '约 15–20 分钟上手 · 0 资金（测试网，需连接钱包、用免费测试 USDC/BTC，部分任务需 X 账号）：Writ Fi 是 GIWA（Upbit 运营方以太坊 L2）Sepolia 测试网上的链上比特币期权台，卖出全额抵押的看跌/备兑看涨期权、先收权利金。Early Access 积分板已对所有人开放：加入得 100 WP、X 与学习任务 650 WP、写第一张测试期权 200 WP，基础任务共 950 WP，邀请每名合格好友另得 120 WP（前 10 名）。注意：官方明说 Writ Points 只是早期参与度量、不是代币、无现金价值、不承诺空投，未公布代币/TGE/兑换比例与截止日；合约未经审计，项目方未公开团队与融资，只用专用测试钱包、只认官网 writ.fi，加入只需免费签名，任何要求授权转账/代币花费或索要私钥/助记词的都是仿冒站。',
    desc_en: '~15–20 minutes to set up · zero cost (testnet; wallet connection and free test USDC/BTC required, some quests need an X account): Writ Fi is an on-chain Bitcoin options desk on GIWA Sepolia, the testnet of Upbit operator Dunamu\'s Ethereum layer 2, where you write fully collateralised cash-secured puts and covered calls and collect the premium upfront. Its Early Access points board is open to everyone: 100 WP for joining, 650 WP from X and learning quests, and 200 WP for writing your first test option — 950 WP across the base quests, plus 120 WP per qualified referral for the first ten. Note: Writ states plainly that Writ Points measure early participation, are not a token, have no cash value and promise no airdrop; no token, TGE, conversion rate or closing date has been announced. Contracts are unaudited and the team and funding are undisclosed. Use a dedicated testnet wallet and only the official site writ.fi; joining takes one free signature, and any site asking you to approve a transfer or token spend, or for private keys/mnemonics, is a fake.',
    deadline: '',
    tags: [
      { zh: '测试网积分', en: 'Testnet points' },
      { zh: '需连接钱包', en: 'Wallet connection' },
      { zh: '0 资金（测试币）', en: 'Zero cost (test tokens)' }
    ],
    link: 'https://writ.fi/early',
    checklist_zh: [
      '打开官网积分板 writ.fi/early 通读规则（认准官方域名 writ.fi，勿点第三方空投链接）',
      '用桌面浏览器以专用测试钱包登录并签名加入（只签名、不转账），按提示切换/添加 GIWA Sepolia 网络，得 100 WP',
      '做 X 与学习任务：关注、发帖、点赞转发与读官方文章，逐项在积分板验证，共 650 WP',
      '打开 writ.fi/earn 期权台，领免费测试资金，选一个价格与周五到期日写第一张测试期权，得 200 WP；只用测试币，不转入真实资金',
      '回积分板确认 WP 到账，可用邀请链接拉好友（每名合格好友 120 WP、前 10 名）；全程不输入私钥/助记词、不批准任何代币花费授权'
    ],
    checklist_en: [
      'Open the official points board at writ.fi/early and read the rules (verify the writ.fi domain; never use third-party airdrop links)',
      'On a desktop browser, sign in with a dedicated testnet wallet and sign to join (signature only, no transfer), switch to or add GIWA Sepolia when prompted, and collect 100 WP',
      'Complete the X and learning quests — follow, post, like, repost and read the official article — verifying each on the board for 650 WP in total',
      'Open the options desk at writ.fi/earn, claim free test funds, and write your first test option by picking a price and a Friday expiry for 200 WP; test tokens only, never send real funds',
      'Check your WP on the board and optionally invite friends (120 WP per qualified referral, first ten); never enter private keys/mnemonics or approve any token spend'
    ],
    checklist_links: ['https://writ.fi/early', 'https://writ.fi/early', 'https://writ.fi/early', 'https://writ.fi/earn', 'https://writ.fi/early']
  },
  {
    id: 'airdrop-20261215-gama-first-firing',
    name_zh: 'GAMA First Firing 测试网 Heat 积分（GIWA Sepolia，12 月 24 日截止；100 Heat 抽一次奖）',
    name_en: 'GAMA First Firing Testnet Heat Points (GIWA Sepolia, Closes Dec 24; 100 Heat per Prize Draw)',
    desc_zh: '约 15–25 分钟上手 + 每日任务 · 0 资金（测试网，需连接钱包、用免费测试 ETH）：GAMA 是 GIWA（Upbit 运营方 Dunamu 的以太坊 L2）上的代币发行与社交交易平台，现运行于 GIWA Sepolia 测试网。First Firing 活动 11 月 24 日开启、12 月 24 日 04:56（UTC）截止：交易/发行 Tiles、发交易观点、做 X 任务与邀请赚 Heat，每 100 Heat 可抽一次奖，奖池宣称含 1105 万枚 GAMA、1 万 USDT 与手机耳机等实物。注意：这是抽奖不是保底空投，单次抽奖可能无奖；官方未公布 Heat 兑换代币的比例、也未确认单独空投，GAMA 奖金主网后才发放；需绑定 X 账号（部分任务有粉丝数/账号年龄要求）；合约未经审计，只用专用测试钱包、只认官网 launch.gamatiles.com，不索要私钥/助记词，谨防仿冒。',
    desc_en: '~15–25 minutes to set up + daily tasks · zero cost (testnet; wallet connection and free test ETH required): GAMA is a token launchpad and social trading app on GIWA, the Ethereum layer 2 from Upbit operator Dunamu, currently on the GIWA Sepolia testnet. Its First Firing campaign opened Nov 24 and closes Dec 24 at 04:56 UTC: earn Heat by trading or launching Tiles, posting trade calls, completing X tasks and inviting friends, then spend 100 Heat per prize draw from an advertised pool of 11.05M GAMA, 10,000 USDT and physical prizes such as phones and earbuds. Note: this is a prize draw, not a guaranteed airdrop — a draw may win nothing. No Heat-to-token conversion rate or separate airdrop has been announced, and GAMA prizes are paid after mainnet launch. Linking an X account is required (some tasks have follower-count or account-age requirements). Contracts are unaudited; use a dedicated testnet wallet and only the official site launch.gamatiles.com. Never share private keys/mnemonics; beware of fakes.',
    deadline: '2026-12-24',
    tags: [
      { zh: '测试网积分', en: 'Testnet points' },
      { zh: '需连接钱包', en: 'Wallet connection' },
      { zh: '0 资金（测试 ETH）', en: 'Zero cost (test ETH)' }
    ],
    link: 'https://launch.gamatiles.com/firing',
    checklist_zh: [
      '打开官网活动页 launch.gamatiles.com/firing 通读规则（认准官方域名，勿点第三方空投链接）',
      '用专用测试钱包登录并切换到 GIWA Sepolia 网络（链 ID 91342），绑定 X 账号',
      '从 GIWA 官方水龙头领免费测试 ETH，不要往测试钱包转入真实资金',
      '做 Earn Heat 任务：交易 Tiles、发交易观点、完成 X 任务（每天只有一次 Tile 发行计 Heat）',
      '攒满 100 Heat 后抽一次奖并查看结果；12 月 24 日截止前用完 Heat，不买任何自称 GAMA 的主网代币'
    ],
    checklist_en: [
      'Open the official campaign page at launch.gamatiles.com/firing and read the rules (verify the official domain; never use third-party airdrop links)',
      'Log in with a dedicated testnet wallet, switch to GIWA Sepolia (chain ID 91342), and link your X account',
      'Claim free test ETH from the official GIWA faucet; never send real funds to the testnet wallet',
      'Complete Earn Heat tasks: trade Tiles, post trade calls and finish X tasks (only one Tile launch per day counts for Heat)',
      'Spend 100 Heat per prize draw and check the result; use up your Heat before the Dec 24 close and never buy any mainnet token claiming to be GAMA'
    ],
    checklist_links: ['https://launch.gamatiles.com/firing', 'https://launch.gamatiles.com/firing', '', 'https://launch.gamatiles.com/firing', 'https://launch.gamatiles.com/firing']
  },
  {
    id: 'airdrop-20261214-gate-xaut-launchpool',
    name_zh: 'Gate Launchpool 第 389 期 XAUT（质押 BTC/ETH/XAUT 分 20 枚 Tether Gold，12 月 24 日截止）',
    name_en: 'Gate Launchpool #389 XAUT (Stake BTC, ETH or XAUT to Share 20 Tether Gold, Closes Dec 24)',
    desc_zh: '约 10 分钟操作 + 资金占用至 12 月 24 日 · 需预存资金质押（交易所活动，需 Gate 账号与身份验证 KYC）：Gate Launchpool 第 389 期 XAUT（Tether Gold），挖矿期 12 月 10 日 12:00 至 12 月 24 日 12:00（UTC），质押 BTC、ETH 或 XAUT 按小时分共 20 枚 XAUT（BTC 池 8 枚、ETH 池 8 枚、XAUT 池 4 枚），奖励每小时发放到现货账户、100% 解锁。注意：这是需预存真实资金的交易所活动，不是免费空投——质押的币价涨跌自担；BTC/ETH 池另有 60 天内交易量须达 6 万美元的要求，未达标取消资格；英国等受限地区不可参加；总奖池仅 20 枚 XAUT，人均收益可能很小，先算清再质押。只认 Gate 官方公告页，不索要私钥/助记词，谨防仿冒活动页。',
    desc_en: '~10 minutes to join + funds locked until Dec 24 · pre-funded staking required (exchange campaign; Gate account and identity verification/KYC required): Gate Launchpool project #389 is XAUT (Tether Gold). The mining period runs Dec 10 at 12:00 UTC to Dec 24 at 12:00 UTC; stake BTC, ETH or XAUT to share 20 XAUT in total (8 in the BTC pool, 8 in the ETH pool, 4 in the XAUT pool), paid hourly to your spot account and 100% unlocked. Note: this is an exchange campaign that needs real funds deposited, not a free airdrop — price moves on staked coins are yours to bear. The BTC and ETH pools also require $60,000 of trading volume within 60 days or you are disqualified, and restricted locations including the United Kingdom cannot take part. The whole pool is only 20 XAUT, so per-user rewards may be tiny — do the maths before staking. Official Gate announcement only. Never share private keys/mnemonics; beware of fake campaign pages.',
    deadline: '2026-12-24',
    tags: [
      { zh: '交易所活动（Gate Launchpool）', en: 'Exchange campaign (Gate Launchpool)' },
      { zh: '需预存资金质押', en: 'Pre-funded staking required' },
      { zh: '需 KYC 身份验证', en: 'KYC identity verification required' },
      { zh: '奖池 20 XAUT', en: '20 XAUT prize pool' }
    ],
    link: 'https://www.gate.com/announcements/article/103246',
    checklist_zh: [
      '打开 Gate 官方公告页通读第 389 期 XAUT 规则（认准 gate.com 官方域名，只用官网入口，勿点第三方活动链接）',
      '登录 Gate 账号并完成身份验证（KYC）；英国等受限地区不可参加',
      '确认接受资金占用与币价风险：质押 BTC、ETH 或 XAUT 至 12 月 24 日 12:00（UTC），总奖池仅 20 枚 XAUT，人均可能很小',
      '在 Launchpool 页面选池并点 Participate 质押（最低 0.000001 BTC / 0.00003 ETH / 0.00003 XAUT）；BTC/ETH 池注意 60 天内交易量须达 6 万美元，未达标取消资格',
      '每小时在现货账户查收 XAUT 奖励，12 月 24 日挖矿结束后按官方规则赎回质押资产；全程不输入私钥/助记词'
    ],
    checklist_en: [
      'Open the official Gate announcement and read the #389 XAUT rules (verify the gate.com domain; use only the official entry, never third-party campaign links)',
      'Log in to your Gate account and complete identity verification (KYC); restricted locations including the United Kingdom cannot take part',
      'Confirm you accept the lock-up and price risk: BTC, ETH or XAUT stays staked until Dec 24 at 12:00 UTC, and the whole pool is only 20 XAUT, so per-user rewards may be tiny',
      'Pick a pool on the Launchpool page and click Participate to stake (minimums: 0.000001 BTC, 0.00003 ETH or 0.00003 XAUT); BTC and ETH pools require $60,000 of trading volume within 60 days or you are disqualified',
      'Check the hourly XAUT rewards in your spot account and redeem the staked assets under the official rules after mining ends on Dec 24; never enter private keys/mnemonics'
    ],
    checklist_links: ['https://www.gate.com/announcements/article/103246', '', 'https://www.gate.com/announcements/article/103246', '', '']
  },
  {
    id: 'airdrop-20261213-aro-network',
    name_zh: 'ARO Network 测试网 S2（跑节点赚 Jade 积分，官方称计入未来 $ARO 空投资格）',
    name_en: 'ARO Network Testnet S2 (Run a Node to Earn Jade Points the Docs Say Count Toward Future $ARO Drops)',
    desc_zh: '约 20 分钟上手 + 节点长期在线 · 0 资金（免费节点即可，可选硬件 ARO Pod 需真金购买、非必需）：面向 AI 智能体的边缘网络 ARO Network 测试网 S2 进行中，用闲置家庭宽带与设备资源跑 ARO Desktop 或 ARO Mobile 节点赚 Jade 积分，每日释放 1 亿 Jade（ARO Lite 500 万、标准节点 9500 万）；官方文档称 Jade 与 Badge 是测试网结束后未来 $ARO 空投资格的关键指标，S2 每月另拨总量 0.8%（S1 已拨 5%）。注意：Jade 是积分、不是代币，兑换比例、TGE 与领取日期均未公布，不保证有价值；跑节点会共享你的家庭 IP 与带宽，介意者勿参加；只认官方域名 aro.network 与 docs.aro.network，不索要私钥/助记词，谨防仿冒。测试网无公布截止日。',
    desc_en: '~20 minutes to set up + node stays online · zero cost (free node is enough; the optional ARO Pod hardware costs real money and is not required): ARO Network, an edge network for AI agents, is running Testnet S2. Run an ARO Desktop or ARO Mobile node sharing idle residential bandwidth and device resources to earn Jade points, with 100,000,000 Jade released daily (5,000,000 for ARO Lite, 95,000,000 for standard nodes). The official docs say Jade and Badges are key metrics for future $ARO drop eligibility after the testnet, with an extra 0.8% of total supply allocated per month during S2 on top of 5% from S1. Note: Jade are points, not tokens — the conversion rate, TGE and claim dates are unannounced and value is not guaranteed. Running a node shares your residential IP address and bandwidth; skip it if that bothers you. Official domains only: aro.network and docs.aro.network. Never share private keys/mnemonics; beware of fakes. No testnet end date has been announced.',
    deadline: '',
    tags: [
      { zh: '测试网节点', en: 'Testnet node' },
      { zh: '潜在空投（Jade 积分）', en: 'Potential airdrop (Jade points)' },
      { zh: '需共享家庭宽带/IP', en: 'Shares residential bandwidth/IP' },
      { zh: '0 资金（免费节点）', en: 'Zero cost (free node)' }
    ],
    link: 'https://docs.aro.network/campaign-hub/testnet-s2/',
    checklist_zh: [
      '先读官方测试网 S2 文档 docs.aro.network（认准官方域名，只用官网入口，勿点第三方空投链接），确认接受共享家庭 IP 与带宽',
      '在官方 Dashboard 注册 ARO 账号（只认 aro.network 域名），不要买任何自称 ARO 的代币',
      '下载并安装 ARO Desktop 或 ARO Mobile 节点，按官方指引绑定节点并保持在线贡献闲置带宽与设备资源',
      '在 Dashboard 跟踪每日 Jade 积分与 Badge 收集情况，Jade 每日池 1 亿按资源贡献分配',
      '等官方公布测试网结束、兑换比例与 $ARO 发放安排；全程不输入私钥/助记词、不点任何领取页面'
    ],
    checklist_en: [
      'Read the official Testnet S2 docs at docs.aro.network first (verify the official domain; use only the official entry, never third-party airdrop links) and confirm you accept sharing your residential IP and bandwidth',
      'Register an ARO account on the official Dashboard (aro.network domain only); never buy any token claiming to be ARO',
      'Download and install an ARO Desktop or ARO Mobile node, bind it following the official guide and keep it online contributing idle bandwidth and device resources',
      'Track your daily Jade points and Badge collection in the Dashboard; the 100,000,000 daily Jade pool is split by resource contribution',
      'Wait for the official testnet-end, conversion-rate and $ARO distribution announcements; never enter private keys/mnemonics and never open any claim page'
    ],
    checklist_links: ['https://docs.aro.network/campaign-hub/testnet-s2/', '', '', '', '']
  },
  {
    id: 'airdrop-20261212-rocx',
    name_zh: 'RocX 测试网积分（Base Sepolia 身份与声誉层，每日任务赚 AE，1100 枚 OG SBT）',
    name_en: 'RocX Testnet Points (Base Sepolia Identity and Reputation Layer, Daily Missions Earn AE, 1,100 OG SBTs)',
    desc_zh: '约 10–15 分钟/天 + 至少 10 天原创内容 · 0 资金（测试网免费测试 ETH）：Web3 身份与声誉层 RocX 的公开测试网已在 Base Sepolia 上线（2026 年 10 月 5 日），做每日任务赚 Active Energy（AE）：每日签到 100 AE、注册一条原创 Web3 内容链接（PoA）300 AE/天、评价 5 条他人内容 100 AE，另有每周任务与 DeFi 测试操作；AE 前 1000 名钱包 + 100 个随机抽取的合格钱包在主网上线后各得一枚不可转让的 RocX OG SBT。注意：官方尚未宣布任何代币或代币空投，AE 不是代币、不能保证兑换，SBT 不可交易、官方未说明持有价值；参选资格要求至少 10 条有效 PoA 链接（每天最多 1 条，至少需要 10 天），且须绑定 X 账号；只认官方域名 rocx-testnet.com（测试网应用）与 rocx.io，不索要私钥/助记词，谨防仿冒。',
    desc_en: '~10–15 minutes a day + at least 10 days of original content · zero cost (free test ETH on testnet): RocX, a Web3 identity and reputation layer, runs its public testnet on Base Sepolia (live since Oct 5, 2026). Daily missions earn Active Energy (AE): a daily check-in for 100 AE, registering one original Web3 content link (Proof of Activity, PoA) for 300 AE a day, and rating five submissions from other users for 100 AE, plus weekly missions and test DeFi actions. The top 1,000 wallets by AE and 100 randomly drawn eligible wallets each receive one non-transferable RocX OG SBT after mainnet. Note: the team has announced no token and no token airdrop — AE is not a token and conversion is not guaranteed, the SBT cannot be traded, and the team has not said what holding one will be worth. Eligibility needs at least 10 valid PoA links (one per day at most, so at least 10 days) and a linked X account. Official domains only: rocx-testnet.com (testnet app) and rocx.io. Never share private keys/mnemonics; beware of fakes.',
    deadline: '',
    tags: [
      { zh: '测试网交互', en: 'Testnet' },
      { zh: '潜在空投（1100 枚 OG SBT，未宣布代币）', en: 'Potential airdrop (1,100 OG SBTs, no token announced)' },
      { zh: '需连接钱包 + X 账号', en: 'Wallet + X account required' },
      { zh: '0 资金（测试网）', en: 'Zero cost (testnet)' }
    ],
    link: 'https://rocx-testnet.com',
    checklist_zh: [
      '打开官方测试网应用 rocx-testnet.com（认准官方域名，只用官网入口，勿点第三方空投链接）',
      '连接全新测试钱包（切换到 Base Sepolia 网络），绑定 X 账号并完成“Start here”任务（关注 RocX 后领 300 AE，解锁每日任务）',
      '每天做三件套赚 AE：每日签到 100 AE、提交 1 条原创 Web3 内容链接（PoA，300 AE）、评价 5 条他人内容（100 AE）；任务每天 00:00（UTC）重置',
      '用测试 ETH 试 DeFi Planet 的存入、借贷、兑换与跨链操作，并做每周任务与小游戏赚额外 AE；至少攒满 10 条有效 PoA 链接才有参选资格',
      '在 Top 1,000 榜单跟踪自己的 AE 排名，等官方公布主网与 OG SBT 发放安排；全程不买任何自称 ROCX 的代币、不点任何领取页面'
    ],
    checklist_en: [
      'Open the official testnet app rocx-testnet.com (verify the official domain; use only the official entry, never third-party airdrop links)',
      'Connect a fresh test wallet (switch to the Base Sepolia network), link your X account and finish the “Start here” task (follow RocX to claim 300 AE and unlock the daily missions)',
      'Do the daily trio for AE: daily check-in for 100 AE, submit one original Web3 content link (PoA, 300 AE) and rate five submissions from other users (100 AE); missions reset daily at 00:00 UTC',
      'Try DeFi Planet with test ETH — deposits, borrowing, swaps and bridging — and do the weekly missions and games for extra AE; you need at least 10 valid PoA links to qualify',
      'Track your AE rank on the Top 1,000 board and wait for the official mainnet and OG SBT distribution announcement; never buy any token claiming to be ROCX and never open any claim page'
    ],
    checklist_links: ['https://rocx-testnet.com', 'https://rocx-testnet.com', 'https://rocx-testnet.com', '', 'https://rocx-testnet.com']
  }
];
