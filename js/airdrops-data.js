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
  },
  {
    id: 'airdrop-20261220-asentum',
    name_zh: 'Asentum 激励测试网 XP（抗量子 L1，每日兑换/加流动性赚 XP，官方称 XP 按主网空投发放）',
    name_en: 'Asentum Incentivised Testnet XP (Post-Quantum Layer 1; Daily Swaps and Liquidity Earn XP the Project Says the Mainnet Airdrop Pays On)',
    desc_zh: '约 15–20 分钟/天 · 0 资金（测试网，需连接原生 ase1 钱包、绑定 X 账号，用免费测试 ASE）：Asentum 是主打抗量子签名的 Layer 1，激励测试网 2026 年 9 月 17 日开启 XP 计分，官方称 XP 是主网空投的发放依据。日常任务：在官方 DEX Auras 兑换每次 25 XP（每日上限 150）、加流动性每次 45 XP（上限 90）、小额转账每次 10 XP（上限 50），另有每日任务与连续活跃倍数；水龙头每 6 小时领 5 枚测试 ASE（以面板倒计时为准）。注意：官方未公布空投池规模、XP 兑换比例、快照与截止日，XP 不保证有价值；12 月 8 日官方曾清退约 8.8 万个刷量账号共 1.03 亿 XP，勿多号刷量。可选的质押倍数需买入主网 ASE 并锁 30 天、是真金风险，新手不要碰；只认官网 asentum.com 与空投面板 airdrop.asentum.com，不索要私钥/助记词，谨防仿冒。',
    desc_en: '~15-20 minutes a day · zero cost (testnet; a native ase1 wallet, a linked X account and free test ASE required): Asentum is a Layer 1 built around post-quantum signatures, and its incentivised testnet started XP scoring on Sept. 17, 2026, with the project stating XP is what the mainnet airdrop pays out on. Daily routine: swaps on the official Auras DEX pay 25 XP each (150 cap), adding liquidity 45 XP each (90 cap) and small transfers 10 XP each (50 cap), plus daily quests and an activity-streak multiplier; the faucet drips 5 test ASE every six hours (trust the dashboard countdown). Note: no airdrop pool size, XP conversion rate, snapshot or closing date has been published, so XP is not guaranteed to be worth anything; on Dec. 8 the project purged about 103M XP from roughly 88,000 accounts flagged for farming, so do not multi-account. The optional staking multiplier requires buying mainnet ASE and locking it for 30 days — real money at real risk, skip it as a beginner. Official domains only: asentum.com and the dashboard at airdrop.asentum.com. Never share private keys/mnemonics; beware of fakes.',
    deadline: '',
    tags: [
      { zh: '测试网积分', en: 'Testnet points' },
      { zh: '需连接钱包 + X 账号', en: 'Wallet + X account required' },
      { zh: '0 资金（测试币）', en: 'Zero cost (test tokens)' }
    ],
    link: 'https://www.asentum.com/roadmap',
    checklist_zh: [
      '打开官网 asentum.com 路线图页确认激励测试网状态（认准官方域名，只用官网入口，勿点第三方空投链接）',
      '进入官方空投面板 airdrop.asentum.com 注册并绑定 X 账号（水龙头验证需要，另有 XP 倍数加成）',
      '按官方钱包指引创建原生 ase1 测试钱包并绑定到面板（MetaMask 无法签原生交易）；助记词离线备份，绝不输入任何网站',
      '点 Faucet drip 领 5 枚测试 ASE（每 6 小时一次），只用测试币，不转入真实资金、不买主网 ASE 质押',
      '每日做满：Auras 兑换 6 次、加流动性 2 次、小额转账 5 次加面板每日任务，在面板核对 XP；勿多号刷量，官方已清退刷量账号'
    ],
    checklist_en: [
      'Open the roadmap page at asentum.com to confirm the incentivised testnet status (verify the official domain; use only the official entry, never third-party airdrop links)',
      'Register on the official dashboard at airdrop.asentum.com and link your X account (needed for faucet verification, and it adds an XP multiplier)',
      'Create a native ase1 testnet wallet following the official wallet guide and link it to the dashboard (MetaMask cannot sign these native transactions); back up the recovery phrase offline and never type it into any website',
      'Click Faucet drip for 5 test ASE (once every six hours); test tokens only — never send real funds or buy mainnet ASE for the staking multiplier',
      'Daily routine: six Auras swaps, two liquidity adds, five small transfers plus the dashboard quests, then check your XP; do not multi-account, as the project has purged farming accounts'
    ],
    checklist_links: ['https://www.asentum.com/roadmap', '', '', '', '']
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
  }
];
