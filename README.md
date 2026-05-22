<div align="center">

# 🦅 蓝鹰AI网关 | BlueEagle AI Gateway

### 一站式AI大模型统一API网关 — 0.09x超低倍率，1:1充值比例

**One Gateway to All Top AI Models — 0.09x Ultra-Low Multiplier, 1:1 Recharge Ratio**

[🌐 官方网站 Official Website](https://ahg.codes) · [🚀 立即注册 Sign Up Now](https://ahg.codes) · [💬 联系我们 Contact Us](https://ahg.codes)

[![Stars](https://img.shields.io/github/stars/BlueEagle-AI-Gateway/BlueEagle-AI-Gateway?style=social)](https://github.com/BlueEagle-AI-Gateway/BlueEagle-AI-Gateway)
[![0.09x Ultra-Low](https://img.shields.io/badge/倍率_Multiplier-0.09x-brightgreen)](https://ahg.codes)
[![1:1 Recharge](https://img.shields.io/badge/充值比例_Recharge-1%3A1-blue)](https://ahg.codes)
[![Native Pool](https://img.shields.io/badge/号池_Pool-100%25原生_Native-orange)](https://ahg.codes)
[![OpenAI Compatible](https://img.shields.io/badge/API-OpenAI_Compatible-purple)](https://ahg.codes)
[![Free Trial](https://img.shields.io/badge/免费测试-Free_Trial-success)](https://ahg.codes)

</div>

---

## 📖 项目简介 | About

**蓝鹰AI网关（BlueEagle AI Gateway）** 是一个面向全球开发者和企业的高质量AI大模型API中转服务。我们提供统一、稳定、极速的API接入层，让您无需分别对接多个AI厂商，即可通过**一个API Key**调用全球所有主流大模型。

> 💡 **核心亮点**：充 **1元人民币 = 1美元官方额度**，消耗倍率仅 **0.09x**（即官方价格的 **9%**），相当于用不到一折的价格使用全球顶尖AI！

**BlueEagle AI Gateway** is a premium AI model API relay service for developers and enterprises worldwide. We provide a unified, stable, and ultra-fast API access layer — use **one API key** to call all major AI models without integrating with each provider separately.

> 💡 **Key Highlight**: Recharge **1 CNY = 1 USD official credits**, with a consumption multiplier of only **0.09x** (just **9%** of official pricing). Access the world's top AI at less than 10% of the cost!

---

## ✨ 核心优势 | Key Advantages

| 优势 Advantage | 详情 Details |
|:---|:---|
| 💰 **0.09x 超低倍率** | 仅为官方定价的9%，GPT-4o每百万token低至约$0.45 / Only 9% of official pricing |
| 💎 **1:1 充值比例** | 充1元人民币=1美元官方额度，无汇率损耗 / 1 CNY = 1 USD credit |
| 🔒 **100%原生官方号池** | 无掺假、无共享、无二次中转，纯净原生API / No fake, no shared, no relay |
| 🆓 **免费测试** | 注册即送测试额度，零成本体验 / Free trial credits on signup |
| ⚡ **智能负载均衡** | 多账号自动分配 + 毫秒级故障切换 / Multi-account load balancing + auto failover |
| 🔌 **OpenAI兼容** | 完全兼容OpenAI接口规范，零代码迁移 / Fully OpenAI-compatible, zero migration |
| ♾️ **额度永不过期** | 充值额度永久有效，用多少付多少 / Credits never expire, pay-as-you-go |
| 🌍 **全球加速** | 全球CDN加速节点，低延迟高可用 / Global CDN, low latency, high availability |

---

## 📋 支持模型列表 | Supported Models

### 🟢 已上线 | Live Now

| 模型系列 Model Series | 支持模型 Supported Models | 官方价格 Official Price | 蓝鹰价格 BlueEagle Price |
|:---|:---|:---|:---|
| **OpenAI GPT** | GPT-4o, GPT-4o-mini, GPT-4-Turbo, GPT-3.5-Turbo, o1, o1-mini, o3-mini | $2.5~$15/M tokens | **$0.23~$1.35/M tokens** |
| **Anthropic Claude** | Claude 4 Sonnet, Claude 4 Opus, Claude 3.5 Sonnet, Claude 3.5 Haiku, Claude 3 Opus | $3~$75/M tokens | **$0.27~$6.75/M tokens** |
| **Google Gemini** | Gemini 2.5 Pro, Gemini 2.5 Flash, Gemini 2.0 Flash, Gemini 1.5 Pro | $0.15~$10/M tokens | **$0.014~$0.9/M tokens** |
| **Antigravity** | Antigravity 全系列 | — | 超低折扣 Ultra-low |

### 🟡 即将上线 | Coming Soon

- 🔵 **DeepSeek** — DeepSeek-V3, DeepSeek-R1
- 🟠 **通义千问 Qwen** — Qwen-Max, Qwen-Plus
- 🟣 **Meta Llama 3** — Llama-3-70B, Llama-3-8B

> 📌 持续更新中，更多模型敬请期待！/ More models coming soon!

---

## 🚀 快速开始 | Quick Start

### 前置条件 | Prerequisites

1. 前往 [https://ahg.codes](https://ahg.codes) 注册账号
2. 获取你的 API Key（注册即送免费测试额度）
3. 将 `base_url` 设置为 `https://ahg.codes/v1`

### 1️⃣ curl 示例

```bash
curl https://ahg.codes/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -d '{
    "model": "gpt-4o",
    "messages": [
      {"role": "user", "content": "Hello! Tell me about BlueEagle AI Gateway."}
    ],
    "temperature": 0.7
  }'
```

### 2️⃣ Python 示例

```python
from openai import OpenAI

client = OpenAI(
    api_key="YOUR_API_KEY",
    base_url="https://ahg.codes/v1"
)

response = client.chat.completions.create(
    model="gpt-4o",
    messages=[
        {"role": "system", "content": "You are a helpful assistant."},
        {"role": "user", "content": "介绍一下蓝鹰AI网关的优势"}
    ],
    temperature=0.7
)

print(response.choices[0].message.content)
```

### 3️⃣ Node.js 示例

```javascript
import OpenAI from 'openai';

const client = new OpenAI({
  apiKey: 'YOUR_API_KEY',
  baseURL: 'https://ahg.codes/v1'
});

async function main() {
  const response = await client.chat.completions.create({
    model: 'gpt-4o',
    messages: [
      { role: 'system', content: 'You are a helpful assistant.' },
      { role: 'user', content: 'What is BlueEagle AI Gateway?' }
    ],
    temperature: 0.7
  });

  console.log(response.choices[0].message.content);
}

main();
```

### 4️⃣ 流式输出示例 (Streaming)

```python
from openai import OpenAI

client = OpenAI(
    api_key="YOUR_API_KEY",
    base_url="https://ahg.codes/v1"
)

stream = client.chat.completions.create(
    model="claude-4-sonnet",
    messages=[{"role": "user", "content": "写一首关于AI的诗"}],
    stream=True
)

for chunk in stream:
    if chunk.choices[0].delta.content:
        print(chunk.choices[0].delta.content, end="", flush=True)
```

> 💡 **提示**：只需将 `base_url` 从 `https://api.openai.com/v1` 替换为 `https://ahg.codes/v1`，其余代码完全不变，即可零成本迁移！

---

## 💰 充值与计费 | Pricing & Billing

### 计费规则 | Billing Rules

| 项目 Item | 说明 Details |
|:---|:---|
| **充值比例** | 1 CNY = 1 USD（充1元得1美元额度） |
| **消耗倍率** | 0.09x（官方价格的9%） |
| **计费方式** | 按量计费，用多少扣多少 |
| **额度有效期** | **永久有效，永不清零** |
| **最低充值** | 极低门槛，适合个人开发者 |

### 💡 价格计算示例 | Pricing Example

以 **GPT-4o** 为例（官方输入价格 $2.5/M tokens）：

| 使用量 Usage | 官方费用 Official | 蓝鹰费用 BlueEagle | 节省 Savings |
|:---|:---|:---|:---|
| 1M tokens 输入 | $2.50 USD | **$0.225 USD (≈¥1.6 CNY)** | **节省91%** |
| 10M tokens 输入 | $25.00 USD | **$2.25 USD (≈¥16 CNY)** | **节省91%** |
| 100M tokens 输入 | $250.00 USD | **$22.50 USD (≈¥160 CNY)** | **节省91%** |

> 🎯 **结论**：充值16元人民币，即可获得相当于官方250美元的GPT-4o使用量！

---

## ⚔️ 竞品对比 | Comparison

| 特性 Feature | 🔵 蓝鹰AI网关 BlueEagle | 🟢 竞品A | 🟡 竞品B | 🔴 官方直连 |
|:---|:---:|:---:|:---:|:---:|
| **消耗倍率** | **0.09x** | 0.5x~1.0x | 0.3x~0.8x | 1.0x |
| **充值比例** | **1:1** | 1:5~1:7 | 1:3~1:5 | 1:7+ |
| **号池质量** | **100%原生** | 混合/未知 | 部分原生 | 100%原生 |
| **故障切换** | **毫秒级自动** | 手动/慢 | 部分支持 | 不适用 |
| **模型覆盖** | **GPT+Claude+Gemini** | 部分 | 部分 | 单一厂商 |
| **免费测试** | ✅ | ❌ | 部分 | ❌ |
| **额度过期** | **永不过期** | 30天~1年 | 有限期 | 按月计费 |

---

## 🏗️ 项目文件结构 | Project Structure

```
BlueEagle-AI-Gateway/
├── README.md                    # 项目说明（本文件）
├── README_EN.md                 # English version
├── examples/
│   ├── python_example.py        # Python 调用示例
│   ├── nodejs_example.js        # Node.js 调用示例
│   └── curl_example.sh          # curl 调用示例
├── PRICING.md                   # 详细价格表
└── LICENSE                      # MIT License
```

---

## 📞 联系与支持 | Contact & Support

- 🌐 **官方网站**：[https://ahg.codes](https://ahg.codes)
- 📧 **邮箱**：通过官网联系我们
- 💬 **在线客服**：官网在线客服支持
- 📱 **社区**：加入我们的用户社区获取最新动态

---

## ⚠️ 免责声明 | Disclaimer

本项目仓库仅用于**蓝鹰AI网关**的服务介绍、API使用说明和示例代码分享。所有AI模型的版权归原作者及其公司所有。蓝鹰AI网关仅提供API中转服务，不对AI模型生成的内容承担任何责任。

This repository is solely for the service introduction, API documentation, and example code sharing of **BlueEagle AI Gateway**. All AI models are copyrighted by their respective authors and companies. BlueEagle AI Gateway only provides API relay services and bears no responsibility for content generated by AI models.

---

<div align="center">

**⭐ 如果这个项目对你有帮助，请给一个 Star！⭐**

**If this project helps you, please give it a Star! ⭐**

Made with ❤️ by [BlueEagle AI Gateway](https://ahg.codes)

</div>
