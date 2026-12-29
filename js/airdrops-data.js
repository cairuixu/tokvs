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
    id: 'airdrop-20261230-titan-exchange',
    name_zh: 'Titan Exchange 测试网周积分（Canton 永续 DEX，领 10,000 测试 USDCx 交易，首单 250 分）',
    name_en: 'Titan Exchange Testnet Weekly Points (Canton Perps DEX; Claim 10,000 Test USDCx and Trade, 250 Points for Your First Trade)',
    desc_zh: '约 15 分钟上手 + 每周几次小额测试交易 · 0 资金（测试网，需连接专用钱包并输入邀请码解锁交易，领 10,000 枚无价值测试 USDCx，不要求存款）：Titan 是建在 Canton Network 上的永续合约 DEX（匿名订单簿+暗池），公开测试网已上线，积分按周发放——注册并完成首笔交易 250 分，之后按每周交易量、盈亏与邀请计分，12 月 24 日刚发过一轮积分，团队称主网详细更新在 1 月。注意：官方未公布代币、空投份额与积分兑换比例，积分只当早期使用记录、可能一文不值；测试网目前邀请制，没有邀请码就先等公开开放，不要买码、不要用陌生人的推荐链接注册；只认官网 titanx.cc 与文档 docs.titanx.cc，不索要私钥/助记词，任何要求转入真实 USDC/USDT 激活水龙头的都是诈骗。无公布截止日。',
    desc_en: '~15 minutes to set up + a few small test trades weekly · zero cost (testnet; a dedicated wallet and an invite code to unlock trading required, claim 10,000 worthless test USDCx, no deposit): Titan is a perpetual futures DEX on Canton Network (anonymised order book plus dark pools) with a live public testnet and weekly points — 250 points for signing up and placing your first trade, then weekly scoring on volume, PnL and referrals; points were last distributed on Dec. 24 and the team says detailed mainnet updates come in January. Note: no token, airdrop share or points conversion is announced, so treat points as an early-use record that may be worth nothing. The testnet is invite-only for now; without a code, wait for public access rather than buying one or registering through a stranger referral link. Official domains only: titanx.cc and docs.titanx.cc. Never share private keys/mnemonics; anyone asking you to send real USDC/USDT to activate the faucet is a scammer. No announced deadline.',
    deadline: '',
    tags: [
      { zh: '测试网积分', en: 'Testnet points' },
      { zh: '需连钱包 + 邀请码', en: 'Wallet + invite code required' },
      { zh: '0 资金（测试 USDCx）', en: 'Zero cost (test USDCx)' },
      { zh: '未确认空投', en: 'Airdrop unconfirmed' }
    ],
    link: 'https://docs.titanx.cc/docs/getting-started/first-trade',
    checklist_zh: [
      '先读官方文档 docs.titanx.cc 的首单指南，确认测试网地址 testnet.titanx.cc、测试 USDCx 无价值且不带入主网，积分兑换未公布',
      '打开测试网，用与真实资产隔离的专用钱包连接（签名登录）；页面要求邀请码时只用官方渠道给的码，没有就等公开开放，不要买码',
      '点 Claim testnet tokens 领 10,000 测试 USDCx，等余额到账；全程不转入任何真实资金',
      '在 Trade 页选 BTC-USDCX 等市场，用最低杠杆下小额市价/限价单完成首笔交易（注册+首单共 250 分），再平仓',
      '之后每周做几次不同市场的小额测试交易（按交易量/盈亏计周积分），在面板看积分与排名；官方未公布兑换规则，不要为刷量多号操作'
    ],
    checklist_en: [
      'Read the first-trade guide at docs.titanx.cc first, confirming the testnet address (testnet.titanx.cc), that test USDCx has no value and does not carry to mainnet, and that no points conversion is announced',
      'Open the testnet and connect a dedicated wallet kept separate from real assets (signature sign-in); if an invite code is asked for, use only one from official channels — without one, wait for public access and never buy a code',
      'Click Claim testnet tokens for 10,000 test USDCx and wait for the balance to land; never send in any real funds',
      'On the Trade page pick a market such as BTC-USDCX and place a small market or limit order at the lowest leverage to complete your first trade (250 points for sign-up plus first trade), then close it',
      'Trade small across different markets a few times each week (weekly points follow volume and PnL) and check points and rank on the dashboard; no conversion rules are announced, so do not multi-account to farm volume'
    ],
    checklist_links: ['https://docs.titanx.cc/docs/getting-started/first-trade', '', '', '', '']
  },
  {
    id: 'airdrop-20261229-kenomic',
    name_zh: 'Kenomic 测试网积分（AI 设计/发射测试代币赚分：发射一次 500 分、首个设计 100 分，免费测试资金）',
    name_en: 'Kenomic Testnet Points (Design and Launch Test Tokens with AI: 500 Points per Launch, 100 for Your First Design, Free Test Funds)',
    desc_zh: '约 20 分钟上手 + 每周几分钟 · 0 资金（测试网，需连接专用钱包，gas 为水龙头免费测试 ETH，交易用无价值的 K2USD 测试美元，不要求存款）：Kenomic 是用 AI 智能体 Keni 设计、模拟、发射和管理代币的平台，现运行于 Base/Arbitrum/Ethereum Sepolia 测试网，主网计划 2027 年。积分规则：连钱包 50 分、保存首个代币设计 100 分、与 Keni 聊天每 5 条 10 分（每天最多 3 次）、重跑模拟 50 分（每天最多 5 次）、测试网发射代币 500 分/个（每天最多 3 个）、用 K2USD 首次交易每个新代币 50 分，连续活跃 4 周另奖 200 分；绑邮箱与 X 账号可提升倍率（最高 3 倍，X 账号须满 3 个月）。注意：官方未公布代币、空投份额、积分兑换比例与截止日，积分只当早期使用记录、可能一文不值；不要为追分购买付费模拟额度；只认官网 kenomic.ai 与 app.kenomic.ai，不索要私钥/助记词，任何声称可领取 Kenomic 代币的都是诈骗。无公布截止日。',
    desc_en: '~20 minutes to set up + a few minutes weekly · zero cost (testnet; a dedicated wallet required, gas is free test ETH from the faucet and trades use worthless K2USD test dollars, no deposit): Kenomic is a platform for designing, simulating, launching and managing tokens with its AI agent Keni, live on Base, Arbitrum and Ethereum Sepolia testnets with mainnet planned for 2027. Points: connect a wallet 50, save your first token design 100, chat with Keni 10 per five messages (up to 3x daily), re-run a simulation 50 (up to 5x daily), launch a testnet token 500 each (up to 3 daily), first K2USD trade on each new token 50, plus 200 for four active weeks in a row; linking email and X raises the multiplier (up to 3x, X account must be at least three months old). Note: no token, airdrop share, points conversion or end date is announced — treat points as an early-use record that may be worth nothing; never buy paid simulation credits to chase points; only trust kenomic.ai and app.kenomic.ai, never share a seed phrase, and any site claiming a Kenomic token claim is a scam. No announced deadline.',
    deadline: '',
    tags: [{zh: '测试网积分', en: 'Testnet points'}, {zh: '零资金', en: 'Zero cost'}, {zh: '需连钱包', en: 'Wallet required'}, {zh: '未确认空投', en: 'Airdrop unconfirmed'}],
    link: 'https://app.kenomic.ai/points',
    checklist_zh: [
      '从官网 kenomic.ai 进入 app.kenomic.ai，准备一个与真实资产隔离的专用钱包连接（签名登录），切到 Sepolia 测试网',
      '在应用内领免费测试 ETH 作 gas，并铸造 50,000 K2USD 测试美元（每天可领一次）；可选绑邮箱与 X 账号提升积分倍率',
      '和 Keni 聊天或用设计表单做出第一个代币设计并保存（+100 分），跑一次模拟（+50 分）',
      '把代币发射到测试网（+500 分/个，每天最多 3 个；预售可选、不加分），再用 K2USD 交易别人发射的代币（每个首笔 +50 分）',
      '每周至少做一次设计/模拟/发射保持活跃（连 4 周 +200 分），在 Points 页看积分与排名；官方未公布兑换规则，不要买付费额度追分'
    ],
    checklist_en: [
      'Enter app.kenomic.ai from the official kenomic.ai site and connect a dedicated wallet kept separate from real assets (signature sign-in), switched to a Sepolia testnet',
      'Claim free test ETH for gas in the app and mint 50,000 K2USD test dollars (once daily); optionally link email and X to raise your points multiplier',
      'Design your first token with Keni or the design form and save it (+100 points), then run a simulation (+50)',
      'Launch the token on testnet (+500 each, up to 3 daily; a presale is optional and pays no extra), then trade tokens others launched with K2USD (+50 for the first trade on each)',
      'Stay active weekly with a design, simulation or launch (four weeks in a row pays +200) and check points and rank on the Points page; no conversion rules are announced, so never buy paid credits to chase points'
    ],
    checklist_links: ['https://app.kenomic.ai/points', '', '', '', 'https://app.kenomic.ai/points']
  },
  {
    id: 'airdrop-20261228-mmix-mistvale',
    name_zh: 'MMIX Mistvale 测试网积分（每天建造/升级一块地得 100 分，需连钱包 + X 账号领免费测试 gas）',
    name_en: 'MMIX Mistvale Testnet Points (Build or Upgrade One Plot Daily for 100 Points; Wallet + X Account and Free Testnet Gas)',
    desc_zh: '约 10–15 分钟上手 + 每天几分钟 · 0 资金（测试网，需连接专用钱包并绑定 X 账号，测试 gas 免费，不要求存款）：MMIX 是计划 2027 年上线主网的 Layer 1（项目 FAQ 称 EVM 兼容），Mistvale 是其测试网上的建造小游戏——山坡上 9 块地，每天可建造或升级一块得 100 积分，旅馆/别墅接待客人每日产出客人积分，餐厅、泳池、水疗、寺庙等设施提高客人收益，客人积分最多可积存 3 天，首次建造得 Settler 徽章。新用户先到官方 Community Hub（hub.mmix.io）连接钱包与 X 账号、领取免费测试 gas，再用同一钱包进 Mistvale。注意：官方未公布积分兑换比例、个人额度、领取方式与截止日，FAQ 只说奖励计划细节将在主网前公布——积分不保证换成代币，只当免费体验；绑定 X 会把社交身份与钱包关联，只用与真实资产隔离的专用钱包；只认官网 mistvale.mmix.io 与 hub.mmix.io，不索要私钥/助记词，任何卖 MMIX 代币或声称可领取的都是诈骗。无公布截止日，限 18 岁以上。',
    desc_en: '~10-15 minutes to set up + a few minutes daily · zero cost (testnet; a dedicated wallet linked to an X account required, testnet gas is free, no deposit): MMIX is a Layer 1 targeting a 2027 mainnet launch (EVM-compatible per the project FAQ), and Mistvale is a building game on its testnet — nine plots on a hillside, one build or upgrade per day for 100 points, tents and villas hosting guests who earn guest points daily, amenities such as a restaurant, pool, spa and temple raising guest earnings, guest points bankable for up to three days, and a Settler badge for your first build. New users start at the official Community Hub (hub.mmix.io) to connect a wallet and X account and claim free testnet gas, then enter Mistvale with the same wallet. Note: no points conversion rate, personal allocation, claim route or closing date has been announced — the FAQ says reward-programme details will come before launch — so points are not guaranteed to become tokens; treat it as a free trial. Linking X ties a social identity to your wallet, so use a dedicated wallet kept separate from real assets. Official domains only: mistvale.mmix.io and hub.mmix.io. Never share private keys/mnemonics; anyone selling MMIX tokens or claiming a claim is open is a scammer. No closing date announced; 18+ only.',
    deadline: '',
    tags: [
      { zh: '测试网积分', en: 'Testnet points' },
      { zh: '需连钱包 + X 账号', en: 'Wallet + X account required' },
      { zh: '0 资金（免费测试 gas）', en: 'Zero cost (free testnet gas)' }
    ],
    link: 'https://mistvale.mmix.io/',
    checklist_zh: [
      '打开官方 Mistvale 页面 mistvale.mmix.io 通读规则（认准 mmix.io 官方域名，勿点第三方空投链接），确认积分兑换与截止日均未公布、不承诺空投',
      '按页面指引到官方 Community Hub（hub.mmix.io），用与真实资产隔离的专用钱包连接并绑定 X 账号，领取免费测试 gas；绝不输入私钥/助记词',
      '用同一钱包回到 Mistvale，点选一块地查看可建造项目，完成首次建造领取 Settler 徽章（100 积分）',
      '之后每天建造或升级一块地（100 积分），优先旅馆/别墅与增益设施让客人积分每日产出；客人积分最多积存 3 天，别长期不收',
      '留意官方 Hub 与 FAQ 的奖励计划公告（主网计划 2027 年）；全程不转入真实资金、不买任何自称 MMIX 的代币'
    ],
    checklist_en: [
      'Open the official Mistvale page at mistvale.mmix.io and read the rules (verify the mmix.io domain; never use third-party airdrop links), noting no points conversion or closing date is announced and no airdrop is promised',
      'Follow the page to the official Community Hub (hub.mmix.io), connect a dedicated wallet kept separate from real assets, link your X account and claim free testnet gas; never enter private keys/mnemonics',
      'Return to Mistvale with the same wallet, tap a plot to see what it can become, and complete your first build to earn the Settler badge (100 points)',
      'Build or upgrade one plot daily (100 points), favouring lodging and amenity builds so guest points accrue every day; guest points bank for at most three days, so do not leave them uncollected',
      'Watch the official Hub and FAQ for reward-programme announcements (mainnet planned for 2027); never send real funds or buy any token claiming to be MMIX'
    ],
    checklist_links: ['https://mistvale.mmix.io/', 'https://hub.mmix.io/', 'https://mistvale.mmix.io/', '', '']
  },
  {
    id: 'airdrop-20261226-qms-network',
    name_zh: 'QMS Network Testnet 2 + Discord Quanta 积分（抗量子 L1，领测试币兑换/加流动性，月榜前 20 有奖励）',
    name_en: 'QMS Network Testnet 2 + Discord Quanta Points (Post-Quantum Layer 1; Faucet, Swaps and Liquidity, Monthly Top 20 Rewarded)',
    desc_zh: '约 15 分钟上手 + 按 Discord 挑战持续参与 · 0 资金（公开测试网，需新建专用测试钱包、加入官方 Discord，不要求存款）：QMS Network 是面向后量子时代的 EVM 兼容 Layer 1，Testnet 2 于 2026 年 12 月 2 日上线（Chain ID 19480，主网目标 2027 年一至二季度），DWF Labs 领投 250 万美元 pre-seed。玩法：把 QMS 测试网加进钱包，从官方水龙头领测试 QMS（每次 10 枚、24 小时最多 4 次），在 QWAP 上兑换与加流动性，再到官方 Discord 按公告做 Quanta 积分挑战（先绑定钱包再开始）；Quanta 月榜前 20 名有奖励，但奖励内容未公布。注意：官方明确未宣布任何空投或代币，条款写明测试网参与不赋予主网代币权利、奖励由项目方酌情决定且可取消，测试 QMS 无价值且测试网可能重置——只当免费体验，别投入真金；只认官网 qms.finance 与文档 docs.qms.finance，不索要私钥/助记词，任何卖 QMS 或声称可领取的都是诈骗。无公布截止日，限 18 岁以上。',
    desc_en: '~15 minutes to set up + ongoing Discord challenges · zero cost (public testnet; a fresh dedicated test wallet and the official Discord required, no deposit): QMS Network is an EVM-compatible Layer 1 built for the post-quantum era; Testnet 2 opened Dec. 2, 2026 (Chain ID 19480, mainnet targeted for Q1-Q2 2027) and DWF Labs led a $2.5M pre-seed round. How it works: add the QMS testnet to your wallet, claim test QMS from the official faucet (10 per request, up to four requests per 24 hours), swap and add liquidity on QWAP, then join the official Discord and follow its Quanta points challenges (submit your wallet before you start); the monthly Quanta top 20 receive rewards, but what they are has not been disclosed. Note: QMS has announced no airdrop or token, and its terms state testnet use grants no right to mainnet tokens, with rewards discretionary and cancellable; test QMS has no value and the testnet may reset — treat it as a free trial and never put real money in. Official domains only: qms.finance and docs.qms.finance. Never share private keys/mnemonics; anyone selling QMS or claiming a claim is open is a scammer. No closing date announced; 18+ only.',
    deadline: '',
    tags: [
      { zh: '测试网交互', en: 'Testnet tasks' },
      { zh: 'Discord 积分（Quanta）', en: 'Discord points (Quanta)' },
      { zh: '需新建测试钱包 + Discord', en: 'Fresh test wallet + Discord required' },
      { zh: '0 资金（测试币）', en: 'Zero cost (test tokens)' }
    ],
    link: 'https://qms.finance/news/welcome-to-qms-testnet-2',
    checklist_zh: [
      '打开官网 qms.finance 的 Testnet 2 公告通读规则（认准 qms.finance 官方域名，勿点第三方空投链接），确认官方未承诺空投、奖励酌情发放',
      '准备一个空的专用测试钱包，按官方文档 docs.qms.finance 添加 QMS 测试网（Chain ID 19480，RPC https://rpc.testnet.qms.finance），绝不用存有真实资产的钱包',
      '从官方水龙头 faucet.testnet.qms.finance 领测试 QMS（每次 10 枚、24 小时最多 4 次）；只填公开地址，绝不填私钥/助记词',
      '在 QWAP 上用测试币做兑换与加流动性，在官方浏览器 testnet.qmsscan.io 核对交易；测试币无价值，勿向任何人购买',
      '加入官方 Discord，先按公告绑定钱包，再做当期 Quanta 挑战并留意月榜前 20 奖励公告；全程不转入真实资金、不买任何自称 QMS 的代币'
    ],
    checklist_en: [
      'Read the Testnet 2 announcement at the official site qms.finance (verify the qms.finance domain; never use third-party airdrop links), noting no airdrop is promised and rewards are discretionary',
      'Prepare an empty dedicated test wallet and add the QMS testnet following the official docs at docs.qms.finance (Chain ID 19480, RPC https://rpc.testnet.qms.finance); never use a wallet holding real assets',
      'Claim test QMS from the official faucet at faucet.testnet.qms.finance (10 per request, up to four per 24 hours); enter only your public address, never private keys/mnemonics',
      'Swap test tokens and add liquidity on QWAP, then verify the transactions in the official explorer at testnet.qmsscan.io; test tokens have no value — never buy them from anyone',
      'Join the official Discord, submit your wallet as the announcements direct before starting, then do the current Quanta challenges and watch for the monthly top-20 reward posts; never send real funds or buy any token claiming to be QMS'
    ],
    checklist_links: ['https://qms.finance/news/welcome-to-qms-testnet-2', '', '', '', '']
  },
  {
    id: 'airdrop-20261225-gate-strato-launchpool',
    name_zh: 'Gate Launchpool 第 391 期 STRATO（质押 BTC/ETH/STRATO 分 143,670 枚，1 月 13 日截止）',
    name_en: 'Gate Launchpool #391 STRATO (Stake BTC, ETH or STRATO to Share 143,670 STRATO, Closes Jan 13)',
    desc_zh: '约 10 分钟操作 + 资金占用至 1 月 13 日 · 需预存资金质押（交易所活动，需 Gate 账号与身份验证 KYC）：Gate Launchpool 第 391 期 Strato（STRATO，面向实物资产的 Layer 1），挖矿期 2026 年 12 月 23 日 04:00 至 2027 年 1 月 13 日 04:00（UTC），质押 BTC、ETH 或 STRATO 按小时分共 143,670 枚 STRATO（BTC 池 57,468 枚、ETH 池 57,468 枚、STRATO 池 28,734 枚），奖励每小时发放到现货账户、100% 解锁。注意：这是需预存真实资金的交易所活动，不是免费空投——质押的币价涨跌自担，STRATO 是早期项目、价格波动可能很大；质押上限由 60 天总交易量决定，英国等受限地区不可参加。先算清奖池与占用资金再质押。只认 Gate 官方公告页，不索要私钥/助记词，谨防仿冒活动页。',
    desc_en: '~10 minutes to join + funds locked until Jan 13 · pre-funded staking required (exchange campaign; Gate account and identity verification/KYC required): Gate Launchpool project #391 is Strato (STRATO), a Layer 1 for real-world assets. The mining period runs Dec 23, 2026 at 04:00 UTC to Jan 13, 2027 at 04:00 UTC; stake BTC, ETH or STRATO to share 143,670 STRATO in total (57,468 in the BTC pool, 57,468 in the ETH pool, 28,734 in the STRATO pool), paid hourly to your spot account and 100% unlocked. Note: this is an exchange campaign that needs real funds deposited, not a free airdrop — price moves on staked coins are yours to bear, and STRATO is an early-stage project whose price can swing hard. Staking caps depend on your 60-day total trading volume, and restricted locations including the United Kingdom cannot take part. Do the maths on pool size versus locked funds before staking. Official Gate announcement only. Never share private keys/mnemonics; beware of fake campaign pages.',
    deadline: '2027-01-13',
    tags: [
      { zh: '交易所活动（Gate Launchpool）', en: 'Exchange campaign (Gate Launchpool)' },
      { zh: '需预存资金质押', en: 'Pre-funded staking required' },
      { zh: '需 KYC 身份验证', en: 'KYC identity verification required' },
      { zh: '奖池 143,670 STRATO', en: '143,670 STRATO prize pool' }
    ],
    link: 'https://www.gate.io/announcements/article/103442',
    checklist_zh: [
      '打开 Gate 官方公告页通读第 391 期 STRATO 规则（认准 Gate 官方域名，只用官网入口，勿点第三方活动链接）',
      '登录 Gate 账号并完成身份验证（KYC）；英国等受限地区不可参加',
      '确认接受资金占用与币价风险：质押 BTC、ETH 或 STRATO 至 1 月 13 日 04:00（UTC），总奖池 143,670 枚 STRATO，早期项目价格波动可能很大',
      '在 Launchpool 页面选池并点 Participate 质押（最低 0.000001 BTC / 0.00003 ETH / 1 STRATO）；质押上限由 60 天总交易量决定',
      '每小时在现货账户查收 STRATO 奖励，1 月 13 日挖矿结束后按官方规则赎回质押资产；全程不输入私钥/助记词'
    ],
    checklist_en: [
      'Open the official Gate announcement and read the #391 STRATO rules (verify the official Gate domain; use only the official entry, never third-party campaign links)',
      'Log in to your Gate account and complete identity verification (KYC); restricted locations including the United Kingdom cannot take part',
      'Confirm you accept the lock-up and price risk: BTC, ETH or STRATO stays staked until Jan 13 at 04:00 UTC, the whole pool is 143,670 STRATO, and an early-stage token can swing hard',
      'Pick a pool on the Launchpool page and click Participate to stake (minimums: 0.000001 BTC, 0.00003 ETH or 1 STRATO); staking caps depend on your 60-day total trading volume',
      'Check the hourly STRATO rewards in your spot account and redeem the staked assets under the official rules after mining ends on Jan 13; never enter private keys/mnemonics'
    ],
    checklist_links: ['https://www.gate.io/announcements/article/103442', '', 'https://www.gate.io/announcements/article/103442', '', '']
  },
  {
    id: 'airdrop-20261224-iceroot',
    name_zh: 'IceRoot 公开测试网（抗量子 L1，领测试 tROOT 转账体验，草案预留 10% 给测试网与上线参与）',
    name_en: 'IceRoot Public Testnet (Post-Quantum Layer 1; Claim Test tROOT and Try Transfers, With a Draft 10% Reserved for Testnet and Launch Participation)',
    desc_zh: '约 15–20 分钟上手 · 0 资金（公开测试网，需新建专用测试钱包、加入官方 Discord 领测试币，不要求存款）：IceRoot 是 Mono Labs 开发的抗量子 Layer 1（ML-DSA-65 签名、无智能合约、原生数字资产），公开测试网 2026 年 12 月 11 日上线（Chain ID 17668，地址以 tice1 开头），主网目标 2027 年 2 月 5 日（须先过测试与独立审计）。官方草案拟在创世发行 1 亿枚 ROOT，其中 1000 万枚（10%）预留给测试网与上线参与，另有 5 万枚社区奖励池（每 7 天最多发 5000 枚）与 GitHub 赏金；但参与计分、个人上限、地址绑定与截止日均未公布，奖励属酌情发放、不保证人人有份。玩法：装官方钱包选 Public Testnet，在官方 Discord 的 #faucet 频道发「testnet 10 你的地址」领测试 tROOT（每人每月上限 100 枚），再向第二个测试地址转账并在浏览器核对。注意：ROOT 尚未上线、测试 tROOT 无价值且不结转，项目无已公布审计，只用新建的空钱包、绝不导入存有真实资产的钱包助记词；只认官网 iceroot.com 与文档 docs.iceroot.com，不索要私钥/助记词，任何卖 ROOT 或声称可领取的都是诈骗。无公布截止日，限 18 岁以上。',
    desc_en: '~15-20 minutes to set up · zero cost (public testnet; a fresh dedicated test wallet and the official Discord faucet required, no deposit): IceRoot is a post-quantum Layer 1 from Mono Labs (ML-DSA-65 signatures, no smart contracts, native digital assets) whose public testnet opened Dec. 11, 2026 (Chain ID 17668, addresses start with tice1), with mainnet targeted for Feb. 5, 2027 subject to testing and independent audits. The draft genesis plan issues 100M ROOT with 10M (10%) reserved for testnet and launch participation, plus a 50,000 ROOT community rewards pool (at most 5,000 per seven days) and GitHub bounties; but scoring, per-person caps, address binding and deadlines are unpublished and rewards are discretionary, so nothing is guaranteed. How it works: install the official wallet, select Public Testnet, post "testnet 10 <your address>" in the official Discord #faucet channel for test tROOT (up to 100 per person per month), then send some to a second testnet address and verify it in the explorer. Note: ROOT is not live, test tROOT has no value and does not carry over, and no audit has been published — use a brand-new empty wallet and never import the recovery phrase of a wallet holding real assets. Official domains only: iceroot.com and docs.iceroot.com. Never share private keys/mnemonics; anyone selling ROOT or claiming a claim is open is a scammer. No closing date announced; 18+ only.',
    deadline: '',
    tags: [
      { zh: '测试网交互', en: 'Testnet tasks' },
      { zh: '潜在空投（草案预留 10%）', en: 'Potential airdrop (10% draft pool)' },
      { zh: '需新建测试钱包 + Discord', en: 'Fresh test wallet + Discord required' },
      { zh: '0 资金（测试币）', en: 'Zero cost (test tokens)' }
    ],
    link: 'https://docs.iceroot.com/getting-started/introduction/',
    checklist_zh: [
      '打开官方文档 docs.iceroot.com 通读测试网说明（认准 iceroot.com 官方域名，勿点第三方空投链接），确认 ROOT 未上线、奖励不保证',
      '从官网 iceroot.com 下载页装官方钱包（核对发布者为 Mono Labs R&D LLC），新建一个空的专用测试钱包，绝不导入真实钱包的助记词',
      '在钱包设置里选择 Public Testnet（Chain ID 17668），复制以 tice1 开头的收款地址',
      '加入官方 Discord，在 #faucet 频道发「testnet 10 你的地址」领测试 tROOT（每月上限 100 枚）；只发公开地址，绝不发私钥/助记词',
      '向自己的第二个测试地址转一小笔 tROOT 并在官方浏览器核对到账；留意官方公布的参与计分与地址绑定规则，不买任何自称 ROOT 的代币'
    ],
    checklist_en: [
      'Read the testnet guide at the official docs, docs.iceroot.com (verify the iceroot.com domain; never use third-party airdrop links), noting ROOT is not live and rewards are not guaranteed',
      'Install the official wallet from the downloads page at iceroot.com (check the publisher is Mono Labs R&D LLC) and create a fresh, empty test wallet; never import the recovery phrase of a real wallet',
      'Select Public Testnet in the wallet settings (Chain ID 17668) and copy your receiving address starting with tice1',
      'Join the official Discord and post "testnet 10 <your address>" in the #faucet channel for test tROOT (up to 100 per month); share only your public address, never private keys/mnemonics',
      'Send a small amount of tROOT to a second testnet address of yours and verify it in the official explorer; watch for official scoring and address-binding rules, and never buy any token claiming to be ROOT'
    ],
    checklist_links: ['https://docs.iceroot.com/getting-started/introduction/', '', '', '', '']
  },
  {
    id: 'airdrop-20261222-inaya-network',
    name_zh: 'Inaya Network Genesis 空投（BNB 测试网加密存储，上传文件赚 INAYA，白皮书预留总量 3.3%）',
    name_en: 'Inaya Network Genesis Airdrop (Encrypted Storage on BNB Chain Testnet; Upload Files to Earn INAYA From a Whitepaper Pool of 3.3% of Supply)',
    desc_zh: '约 15 分钟上手 + 上传 30 个测试文件 · 0 资金（BNB Chain 测试网，需连接专用测试钱包、领免费测试币付 gas，不要求存款）：Inaya Network 是客户端加密的去中心化存储项目，目前只在 BNB Chain 测试网运行。白皮书预留 100 万枚 INAYA（固定总量 3000 万枚的 3.33%）作 Genesis 空投，称测试网奖励在 TGE 时按资格与反女巫检查兑换为主网分配；应用内每成功上传一个文件记 0.01 INAYA、每钱包上限 0.3 INAYA（即 30 次上传封顶），贡献者表单与推荐另有份额（推荐奖励需经 Didit 做 KYC，不想实名就只做上传）。注意：TGE 日期、兑换比例、领取日期与快照均未公布，代币尚未上线、测试 INAYA 无价值，不保证最终有收益；项目未经独立安全审计，只上传无意义的测试文件、绝不传真实资料；只认官网 inayanetwork.com，不索要私钥/助记词，任何卖 INAYA 或白名单的都是诈骗。无公布截止日。',
    desc_en: '~15 minutes to set up + 30 test-file uploads · zero cost (BNB Chain Testnet; a dedicated test wallet required, free test tokens cover gas, no deposit): Inaya Network is a client-side-encrypted decentralized storage project currently live only on BNB Chain Testnet. Its whitepaper reserves 1,000,000 INAYA (3.33% of the fixed 30,000,000 supply) for the Genesis Airdrop and says testnet rewards convert to mainnet allocations at TGE subject to eligibility and anti-Sybil checks; each successful upload records 0.01 INAYA up to a 0.3 INAYA per-wallet cap (30 uploads fill it), with contributor forms and referrals taking separate shares (referral rewards require Didit KYC — skip referrals if you do not want identity checks). Note: no TGE date, conversion rate, claim date or snapshot has been announced, the token is not live and test INAYA has no value, so no payout is guaranteed. The project has no independent security audit: upload only dummy files, never real data. Official site only: inayanetwork.com. Never share private keys/mnemonics; anyone selling INAYA or whitelist spots is a scam. No end date has been announced.',
    deadline: '',
    tags: [
      { zh: '测试网交互', en: 'Testnet tasks' },
      { zh: '潜在空投（白皮书预留 3.3%）', en: 'Potential airdrop (3.3% whitepaper pool)' },
      { zh: '需连接测试钱包', en: 'Test wallet required' },
      { zh: '0 资金（测试币）', en: 'Zero cost (test tokens)' }
    ],
    link: 'https://www.inayanetwork.com/',
    checklist_zh: [
      '先看官网 inayanetwork.com 与白皮书（认准官方域名，勿点第三方空投链接），确认接受 TGE 与兑换比例未公布、可能零收益',
      '准备一个空的专用测试钱包并切换到 BNB Chain 测试网（Chain ID 97），绝不用存有真实资产的钱包',
      '在官网连接钱包完成免费签名注册，领测试 INAYA 与测试 mUSDT（每次 500 测试 INAYA + 100 测试 mUSDT）',
      '上传 30 个无意义的测试文件（每次记 0.01 INAYA、钱包上限 0.3 INAYA），在 Genesis Airdrop 页确认进度封顶；绝不上传真实资料',
      '可选：填贡献者表单；推荐奖励需 Didit KYC，不想实名就跳过。等官方公布 TGE 与领取安排，全程不输入私钥/助记词'
    ],
    checklist_en: [
      'Read the official site inayanetwork.com and its whitepaper first (verify the official domain; never use third-party airdrop links) and accept that the TGE and conversion rate are unannounced and the payout may be zero',
      'Prepare an empty dedicated test wallet and switch it to BNB Chain Testnet (Chain ID 97); never use a wallet holding real assets',
      'Connect the wallet on the official site, sign up with the free signature and claim test INAYA and test mUSDT (500 test INAYA + 100 test mUSDT per request)',
      'Upload 30 dummy test files (0.01 INAYA each, 0.3 INAYA wallet cap) and confirm the cap on the Genesis Airdrop tab; never upload real data',
      'Optional: submit a contributor form; referral rewards require Didit KYC, so skip them if you do not want identity checks. Wait for official TGE and claim announcements; never enter private keys/mnemonics'
    ],
    checklist_links: ['https://www.inayanetwork.com/', '', 'https://www.inayanetwork.com/', '', '']
  },
  {
    id: 'airdrop-20261221-ghostdrive',
    name_zh: 'Ghostdrive 激励测试网积分（加密存储/AI 记忆，节点/知识/治理赚积分，官方称主网从社区分配兑换）',
    name_en: 'Ghostdrive Incentivised Testnet Points (Encrypted Storage and AI Memory; Nodes, Knowledge and Governance Earn Points the Project Says Convert From the Community Allocation at Mainnet)',
    desc_zh: '约 10 分钟上手 + 持续贡献 · 0 资金（测试网，需连接专用测试钱包、无 gas、不要求存款）：Ghostdrive 是加密存储与 AI 记忆应用，激励测试网 2026 年 11 月 6 日上线，公开主网目标 2027 年 3 月 6 日（须先过外部审计）。只认可核实工作：节点在线 10 分/天、被采纳的 bug 报告 50/200/1000 分、合并的代码 PR 100–500 分、通过审核的知识贡献 150 分、成立的 DAO 提案 100 分，邀请得被邀请人积分的 3.69%（180 天、每月上限 369 分）；注册、关注、转发不计分。官方称积分主网时从社区活动分配（DRIVE 总量 3.69 亿枚的 9.63%、约 3553 万枚、90 天一波）经领取树兑换，但 DAO 尚未决定测试网份额、未公布兑换比例，官方明说积分不是代币、不保证有价值，测试 DRIVE 无价值且可能重置。注意：跑节点需一台常开电脑或小服务器、是时间与电费成本，新手先做知识贡献与 DAO 投票；应用会显示 24 个恢复词，离线抄下、绝不发给任何人或输入其他网站；只认官网 ghostdrive.com，不索要存款，任何卖测试币或白名单的都是诈骗。无公布截止日。',
    desc_en: '~10 minutes to set up + ongoing contributions · zero cost (testnet; a dedicated test wallet required, no gas, no deposit): Ghostdrive is an encrypted storage and AI-memory app whose incentivised testnet opened Nov. 6, 2026, with public mainnet targeted for Mar. 6, 2027 after an external audit. Only verified work counts: 10 points per day of node uptime, 50/200/1,000 for accepted bug reports by severity, 100-500 for merged code pull requests, 150 for admitted knowledge contributions and 100 for DAO proposals that stand, plus 3.69% of invitees\' verified points for 180 days capped at 369 a month; signing up, following or reposting earns nothing. The project says points convert at mainnet through a claim tree paid from the Community activity allocation (9.63% of the 369M DRIVE supply, about 35.53M, in 90-day waves), but the DAO has not set the testnet share or any conversion rate, and it states plainly that points are not tokens and nothing is guaranteed; test DRIVE has no value and may be reset. Note: running a node needs an always-on computer or small server, a real time and power cost — beginners should start with knowledge contributions and DAO voting. The app shows 24 recovery words: write them down offline and never send them to anyone or type them into another site. Official site only: ghostdrive.com; no deposit is ever required, and anyone selling test tokens or whitelist spots is a scammer. No closing date announced.',
    deadline: '',
    tags: [
      { zh: '测试网积分', en: 'Testnet points' },
      { zh: '需连接钱包', en: 'Wallet required' },
      { zh: '0 资金（测试币）', en: 'Zero cost (test tokens)' }
    ],
    link: 'https://www.ghostdrive.com/News/join-the-testnet-wallet-test-drive-dao',
    checklist_zh: [
      '打开官方测试网指南 ghostdrive.com 通读规则（认准官方域名，只用官网入口，勿点第三方空投链接），确认积分不保证兑换、无需存款',
      '在官网用 passkey 创建 Ghostdrive 保险库，离线抄下应用显示的 24 个恢复词，绝不发给任何人、绝不输入其他网站',
      '完成新手步骤（封存一个测试文件、向 Ghost 提问、铸造 Ghost 名字），再在设置里绑定一个专用测试钱包并指定领取钱包',
      '按官方指南领免费测试 DRIVE 并申请加入 DAO 投票（无 gas、测试币无价值，勿向任何人购买）',
      '选力所能及的可核实贡献持续做：知识贡献、DAO 提案、bug 报告或跑节点（节点需常开设备，先算电费），定期核对积分并留意官方主网与兑换公告'
    ],
    checklist_en: [
      'Open the official testnet guide at ghostdrive.com and read the rules (verify the official domain; official entry points only, never third-party airdrop links), noting points are not guaranteed to convert and no deposit is required',
      'Create your Ghostdrive vault on the official site with a passkey and write down the 24 recovery words offline; never send them to anyone or type them into another site',
      'Finish the onboarding steps (seal a test file, ask Ghost a question, mint a Ghost name), then link a dedicated test wallet in Settings and name your claim wallet',
      'Claim free test DRIVE and apply to join the DAO to vote, following the official guide (no gas; test tokens have no value — never buy them from anyone)',
      'Keep doing verified work you can sustain — knowledge contributions, DAO proposals, bug reports or running a node (a node needs an always-on device, so count the power cost first) — and check your points and official mainnet and conversion announcements regularly'
    ],
    checklist_links: ['https://www.ghostdrive.com/News/join-the-testnet-wallet-test-drive-dao', '', '', 'https://www.ghostdrive.com/News/join-the-testnet-wallet-test-drive-dao', '']
  }
];
