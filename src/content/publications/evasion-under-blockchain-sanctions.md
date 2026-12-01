---
title: Evasion Under Blockchain Sanctions
titleAccent: Sanctions
authors: [Endong Liu, Mark Ryan, Liyi Zhou, Pascal Berrang]
venue:
  short: WWW '26
  full: The ACM Web Conference 2026
  url: https://www2026.thewebconf.org/
  pages: 3507–3518
year: 2026
date: 2026-01-13
status: published
type: conference
topics: [blockchain-forensics, privacy-enhancing-technologies]
featured: true
links:
  pdf: /assets/Evasion-Under-Blockchain-Sanctions.pdf
  arxiv: https://arxiv.org/abs/2507.11721
  doi: 10.1145/3774904.3792715
  publisher: https://dl.acm.org/doi/abs/10.1145/3774904.3792715
  publisherLabel: ACM DL
rankings:
  ccf: A
  icore: A*
paper:
  html: https://arxiv.org/html/2507.11721v2
tldr: OFAC sanctions cut Tornado Cash deposit volume by 71.03%, yet attackers still relied on it in 78.33% of Ethereum-related security incidents. We identify three structural limitations that explain why enforcement leaks, and what they mean for regulators.
facts:
  - value: '957'
    label: days of Ethereum history analysed
  - value: 1.07B
    label: transactions across 6.79M blocks
  - value: −71.03%
    label: Tornado Cash deposit volume after sanctions
  - value: 78.33%
    label: of Ethereum security incidents still used Tornado Cash
methodology:
  summary: Where sanctions can be enforced, how adversaries evade them, and a score that follows sanctioned value from one address to the next.
  section: S3
  points:
    - text: '**Data.** The whole Tornado Cash sanction period on Ethereum, from block 15,302,392 (8 August 2022) to block 22,097,863 (21 March 2025): 957 days, 6.79 million blocks and 1.07 billion transactions.'
      section: S4
    - text: '**System model.** Enforcement can happen at three layers: block producers choosing which transactions to include, smart contracts with built-in blacklist checks, and off-chain services such as front-ends and oracles.'
      section: S3.SS1
    - text: '**Threat model.** Adversaries, from individuals to state-backed groups such as Lazarus, hide flows from sanctioned sources: they dust innocent addresses, layer funds across many addresses, and move them through exchanges, cross-chain bridges and privacy tools.'
      section: S3.SS2
    - text: '**Impurity score.** Instead of a sanctioned-or-clean label, each address carries the share of its balance that traces back to sanctioned addresses, from 0 to 1, updated as funds move.'
      section: S3.SS3
    - text: '**Analyses.** Censorship gaps at the consensus and application layers, how users reacted over time, and where funds went after leaving sanctioned addresses, including the services they used.'
      section: S5
findings:
  summary: Sanctions cut deposits, but enforcement leaked in three structural ways.
  section: S4
  points:
    - text: '**Fragmented censorship.** Enforcement is split between the blockchain consensus layer and the application layer.'
      section: S4.SS1
    - text: '**Complex obfuscation services.** Users exploit the complexity of obfuscation virtual-asset services to keep moving sanctioned funds.'
      section: S5.SS2
    - text: '**Naive binary classifications.** Labelling addresses simply as sanctioned or not leaves enforcement susceptible to dusting attacks.'
      section: A2
limitations:
  summary: Where the method can miss or mislabel funds, as set out in the first version of the paper on arXiv.
  html: https://arxiv.org/html/2507.11721v1
  section: S7.SS3
  points:
    - text: '**Soundness.** Results depend on the impurity threshold, a trade-off between false positives and coverage. It was derived from the Bybit exploit and the overall score distribution, but with no definitive ground truth for sanction evasion, it may not be optimal.'
      section: S7.SS3
    - text: '**Data sources.** Public Bybit exploit datasets and service label libraries may carry unknown biases, as their collection methods are undocumented; multiple independent sources and manual validation reduce this risk.'
      section: S7.SS3
    - text: '**Coverage.** Funds are tracked until they reach identifiable services, and the major services analysed cover 83.34% of the funds withdrawn from Tornado Cash, so not every evasion technique is captured.'
      section: S7.SS3
    - text: '**Native ETH only.** Tracking follows ETH rather than ERC-20 tokens, so balance manipulation, such as swapping ETH into tokens and back, can lower impurity scores. Recall on the proxy ground truth is 74.08%.'
      section: S7.SS2.SSS3
    - text: '**Implementation.** Cross-chain tracking needs a custom parser for every bridge protocol, and the algorithms were not run on other EVM-compatible chains, only timed against their block intervals.'
      section: S7.SS3
abstract: |
  Sanctioning blockchain addresses has become a common regulatory response to malicious activities. However, enforcement on permissionless blockchains remains challenging due to complex transaction flows and sophisticated fund-obfuscation techniques.

  Using cryptocurrency mixing tool Tornado Cash as a case study, we quantitatively assess the effectiveness of U.S. Office of Foreign Assets Control (OFAC) sanctions over a 957-day period, covering 6.79 million Ethereum blocks and 1.07 billion transactions. Our analysis reveals that while OFAC sanctions reduced overall Tornado Cash deposit volume by 71.03% to approximately 2 billion USD, attackers still relied on Tornado Cash in 78.33% of Ethereum-related security incidents, underscoring persistent evasion strategies.

  In this paper, we identify three significant, structural limitations in current sanction enforcement practices: (i) fragmented censorship in blockchain consensus and application layer; (ii) the complexity of obfuscation virtual asset services exploited by users; and (iii) the susceptibility of naive binary sanction classifications to dusting attacks. Our analysis and findings contribute to ongoing discussions around regulatory effectiveness in Decentralized Finance by providing empirical evidence, clarifying enforcement challenges, and informing future compliance strategies in response to sanctions and blockchain-based security risks.
bibtex: |
  @inproceedings{DBLP:conf/www/LiuRZB26,
    author       = {Endong Liu and
                    Mark Ryan and
                    Liyi Zhou and
                    Pascal Berrang},
    editor       = {Hakim Hacid and
                    Yoelle Maarek and
                    Francesco Bonchi and
                    Ido Guy and
                    Emine Yilmaz},
    title        = {Evasion Under Blockchain Sanctions},
    booktitle    = {Proceedings of the {ACM} Web Conference 2026, {WWW} 2026, Dubai, United
                    Arab Emirates, originally scheduled for April 13-17, 2026, rescheduled
                    for June 29 - July 3, 2026},
    pages        = {3507--3518},
    publisher    = {{ACM}},
    year         = {2026},
    url          = {https://doi.org/10.1145/3774904.3792715},
    doi          = {10.1145/3774904.3792715},
    timestamp    = {Thu, 07 May 2026 20:28:58 +0200},
    biburl       = {https://dblp.org/rec/conf/www/LiuRZB26.bib},
    bibsource    = {dblp computer science bibliography, https://dblp.org}
  }
---
