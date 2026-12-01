---
title: 'Talking Transactions: Decentralized Communication through Ethereum Input Data Messages (IDMs)'
shortTitle: Talking Transactions
titleAccent: Talking
illustration: speech
tint: peach
authors: [Xihan Xiong, Zhipeng Wang, Qin Wang, Endong Liu, Pascal Berrang, William Knottenbelt]
venue:
  short: arXiv
  full: arXiv preprint
  url: https://arxiv.org/abs/2505.24724
year: 2025
date: 2025-05-30
status: preprint
type: preprint
topics: [blockchain-forensics, ai-for-compliance-and-privacy]
links:
  arxiv: https://arxiv.org/abs/2505.24724
  doi: 10.48550/arXiv.2505.24724
paper:
  html: https://arxiv.org/html/2505.24724v1
tldr: Blockchain transactions can talk. We present the first large-scale analysis of natural-language messages embedded in Ethereum transactions, covering who sends them, what they say, and what that means for security and regulation.
facts:
  - value: 3,134
    label: days of Ethereum history, from genesis to February 2024
  - value: '867,140'
    label: transactions with informative messages
  - value: 95.4%
    label: of messages in English (Chinese 4.4%)
  - value: 59.99%
    label: of participants form small, loosely connected communities
methodology:
  summary: A full crawl of Ethereum, filtered down to human-readable messages, then classified with language models and analysed as a network.
  section: S3
  points:
    - text: '**Data.** Every Ethereum transaction from the genesis block (30 July 2015) to block 19,314,987 (26 February 2024), focusing on transfers between two externally owned accounts, whose input data field can carry a free-text message.'
      section: S3
    - text: '**Decoding.** Input data that decodes as UTF-8 text gives 5,238,336 candidate messages, about 0.48 GB.'
      section: S3
    - text: '**Filtering.** URLs, addresses, hashes, emojis and embedded media are extracted as tokens; FastText detects the language, refined by GPT-4o for noisy, mixed-language text. Messages with tokens or readable language are kept, leaving 867,140 transactions in the final dataset.'
      section: S3
    - text: '**Topics and sentiment.** GPT-4o maps each message onto a predefined topic taxonomy and a sentiment taxonomy based on the NRC Emotion Lexicon, with human review of the labels.'
      section: S5
    - text: '**Network.** Senders and receivers form a communication network, analysed for its degree distribution and, with the Louvain algorithm, for the communities that form within it.'
      section: S7
findings:
  summary: What people say on-chain, and why it matters for security and regulation.
  section: S5
  points:
  - text: '**Culturally divergent use.** English messages centre on security and scam warnings (24%) with predominantly negative emotions; Chinese messages emphasise emotional expression and social connection (44%) with a more positive tone than the English ones.'
    section: S5
  - text: '**Value follows intent.** Longer English messages often transfer high ETH values for protocol-level purposes, while longer Chinese messages tend to carry symbolic amounts for emotional intent.'
    section: S6.SS1
  - text: '**A channel for victims.** Many victims of on-chain attacks use messages to appeal for fund recovery, and messages containing negotiations or reward offers are linked to higher reply rates.'
    section: S8.SS1
  - text: '**A need for moderation.** Misuse for abuse, threats and sexual solicitation reveals an urgent need for content moderation and regulation in decentralized systems such as Ethereum.'
    section: S9
limitations:
  summary: Where the analysis relies on language models, what the data does and does not cover, and what comes next.
  section: S12
  points:
    - text: '**Language models as assistants.** Language, topic and sentiment labels come from LLMs, whose outputs depend on prompt design and model behaviour. Prompts were carefully designed and labels checked by human review; the LLM is not treated as ground truth.'
      section: S12
    - text: '**A snapshot of Ethereum.** The data ends in February 2024, over 87% of Ethereum’s history as of May 2025, and covers only messages between externally owned accounts that decode as UTF-8 text.'
      section: S3
    - text: '**Future work.** More robust pipelines with fine-tuning and cross-model validation, a labelled message dataset for domain-adapted classifiers, and decentralized moderation of toxic messages.'
      section: S12
abstract: |
  Can you imagine, blockchain transactions can talk! In this paper, we study how they talk and what they talk about.

  We focus on the input data field of Ethereum transactions, which is designed to allow external callers to interact with smart contracts. In practice, this field also enables users to embed natural language messages into transactions. Users can leverage these Input Data Messages (IDMs) for peer-to-peer communication. This means that, beyond Ethereum's well-known role as a financial infrastructure, it also serves as a decentralized communication medium.

  We present the first large-scale analysis of Ethereum IDMs from the genesis block to February 2024 (3134 days). We filter IDMs to extract 867,140 transactions with informative IDMs and use LLMs for language detection. We find that English (95.4%) and Chinese (4.4%) dominate the use of natural languages in IDMs. Interestingly, English IDMs center on security and scam warnings (24%) with predominantly negative emotions, while Chinese IDMs emphasize emotional expression and social connection (44%) with a more positive tone. We also observe that longer English IDMs often transfer high ETH values for protocol-level purposes, while longer Chinese IDMs tend to involve symbolic transfer amounts for emotional intent. Moreover, we find that the IDM participants tend to form small, loosely connected communities (59.99%). Our findings highlight culturally and functionally divergent use cases of the IDM channel across user communities.

  We further examine the security relevance of IDMs in on-chain attacks. Many victims use them to appeal to attackers for fund recovery. IDMs containing negotiations or reward offers are linked to higher reply rates. We also analyze IDMs' regulatory implications. Their misuse for abuse, threats, and sexual solicitation reveals the urgent need for content moderation and regulation in decentralized systems.
bibtex: |
  @article{DBLP:journals/corr/abs-2505-24724,
    author       = {Xihan Xiong and
                    Zhipeng Wang and
                    Qin Wang and
                    Endong Liu and
                    Pascal Berrang and
                    William Knottenbelt},
    title        = {Talking Transactions: Decentralized Communication through Ethereum
                    Input Data Messages (IDMs)},
    journal      = {CoRR},
    volume       = {abs/2505.24724},
    year         = {2025},
    url          = {https://doi.org/10.48550/arXiv.2505.24724},
    doi          = {10.48550/ARXIV.2505.24724},
    eprinttype   = {arXiv},
    eprint       = {2505.24724},
    timestamp    = {Mon, 21 Jul 2025 16:58:21 +0200},
    biburl       = {https://dblp.org/rec/journals/corr/abs-2505-24724.bib},
    bibsource    = {dblp computer science bibliography, https://dblp.org}
  }
---
