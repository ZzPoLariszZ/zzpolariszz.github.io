---
title: Blockchain Forensics
short: Following illicit funds across public ledgers, and measuring whether sanctions and detection methods actually work in practice.
dek: Every transfer on a permissionless blockchain is public, yet complex transaction flows and fund-obfuscation services still let illicit money slip through. I study how funds move on-chain, how they evade enforcement, and how to trace them back to their source.
order: 1
tint: peach
illustration: forensics
keywords: [Fund tracing, Sanctions, Mixers, Anti-money laundering, Ethereum]
---

Public blockchains make every transaction visible, but visibility is not the same as accountability. Complex transaction flows, mixers and other fund-obfuscation services make money hard to follow, and make it hard for regulators to tell whether their interventions work.

My work measures these dynamics at scale. In *Evasion Under Blockchain Sanctions*, we assessed the effectiveness of U.S. OFAC sanctions on the mixer Tornado Cash across 957 days of Ethereum history. Deposit volume fell by 71.03%, yet attackers still relied on Tornado Cash in 78.33% of Ethereum-related security incidents. In *Talking Transactions*, we studied a less obvious channel: natural-language messages embedded in the input data of Ethereum transactions, including messages that victims send to attackers to negotiate the return of their funds.

The same questions drive the *Identifying Money Laundering on the Blockchain* project. It combines real-time fund tracing, machine learning and transaction analysis, including cross-chain monitoring, to detect suspicious activity in digital-asset markets as it happens.
