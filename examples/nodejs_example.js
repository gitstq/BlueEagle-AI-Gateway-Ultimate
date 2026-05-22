/**
 * BlueEagle AI Gateway - Node.js 调用示例
 * 蓝鹰AI网关 Node.js SDK 使用示例
 *
 * 官方文档: https://ahg.codes
 * Base URL: https://ahg.codes/v1
 */

import OpenAI from 'openai';

// ============================================
// 1. 基础配置 | Basic Configuration
// ============================================

const client = new OpenAI({
  apiKey: 'YOUR_API_KEY',          // 替换为你的API Key | Replace with your API key
  baseURL: 'https://ahg.codes/v1'  // 蓝鹰AI网关地址 | BlueEagle endpoint
});

// ============================================
// 2. 普通对话 | Basic Chat Completion
// ============================================

async function basicChat() {
  const response = await client.chat.completions.create({
    model: 'gpt-4o',
    messages: [
      { role: 'system', content: 'You are a helpful assistant.' },
      { role: 'user', content: '介绍一下蓝鹰AI网关的核心优势' }
    ],
    temperature: 0.7,
    max_tokens: 1024
  });

  console.log('回复:', response.choices[0].message.content);
  console.log('消耗tokens:', response.usage.total_tokens);
}

// ============================================
// 3. 流式输出 | Streaming Response
// ============================================

async function streamingChat() {
  const stream = await client.chat.completions.create({
    model: 'gpt-4o',
    messages: [
      { role: 'user', content: '写一首关于人工智能的诗' }
    ],
    stream: true
  });

  console.log('\n=== 流式输出 ===');
  for await (const chunk of stream) {
    const content = chunk.choices[0]?.delta?.content;
    if (content) {
      process.stdout.write(content);
    }
  }
  console.log('\n');
}

// ============================================
// 4. Claude 模型调用 | Claude Model
// ============================================

async function claudeChat() {
  const response = await client.chat.completions.create({
    model: 'claude-4-sonnet',
    messages: [
      { role: 'system', content: '你是一个专业的技术顾问。' },
      { role: 'user', content: '对比GPT-4o和Claude 4 Sonnet的优劣' }
    ],
    temperature: 0.5
  });

  console.log('Claude回复:', response.choices[0].message.content);
}

// ============================================
// 5. Gemini 模型调用 | Gemini Model
// ============================================

async function geminiChat() {
  const response = await client.chat.completions.create({
    model: 'gemini-2.5-pro',
    messages: [
      { role: 'user', content: 'Explain quantum computing in simple terms.' }
    ],
    temperature: 0.7
  });

  console.log('Gemini回复:', response.choices[0].message.content);
}

// ============================================
// 6. 多轮对话 | Multi-turn Conversation
// ============================================

async function multiTurnChat() {
  const messages = [
    { role: 'system', content: '你是一个AI技术专家。' },
    { role: 'user', content: '什么是API网关？' },
    { role: 'assistant', content: 'API网关是一种服务器，是系统的统一入口...' },
    { role: 'user', content: 'AI API网关有什么特殊需求？' }
  ];

  const response = await client.chat.completions.create({
    model: 'gpt-4o',
    messages: messages,
    temperature: 0.7
  });

  console.log('多轮对话回复:', response.choices[0].message.content);
}

// ============================================
// 7. 主函数 | Main
// ============================================

async function main() {
  console.log('🦅 蓝鹰AI网关 Node.js SDK 示例');
  console.log('='.repeat(50));

  // 运行示例（请先替换API Key）
  // await basicChat();
  // await streamingChat();
  // await claudeChat();
  // await geminiChat();
  // await multiTurnChat();

  console.log('\n✅ 请将 YOUR_API_KEY 替换为你的实际API Key后运行');
  console.log('🌐 获取API Key: https://ahg.codes');
}

main().catch(console.error);
