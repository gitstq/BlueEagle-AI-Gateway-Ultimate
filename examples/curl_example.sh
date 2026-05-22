#!/bin/bash
# ============================================
# BlueEagle AI Gateway - curl 调用示例
# 蓝鹰AI网关 curl 使用示例
#
# 官方文档: https://ahg.codes
# Base URL: https://ahg.codes/v1
# ============================================

# 请替换为你的API Key
API_KEY="YOUR_API_KEY"
BASE_URL="https://ahg.codes/v1"

# ============================================
# 1. GPT-4o 基础对话
# ============================================
echo "=== GPT-4o 基础对话 ==="
curl -s "${BASE_URL}/chat/completions" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer ${API_KEY}" \
  -d '{
    "model": "gpt-4o",
    "messages": [
      {"role": "system", "content": "You are a helpful assistant."},
      {"role": "user", "content": "Hello! Introduce BlueEagle AI Gateway."}
    ],
    "temperature": 0.7,
    "max_tokens": 1024
  }' | python3 -m json.tool 2>/dev/null || echo "(请安装python3以格式化JSON输出)"

echo -e "\n"

# ============================================
# 2. Claude 4 Sonnet 对话
# ============================================
echo "=== Claude 4 Sonnet 对话 ==="
curl -s "${BASE_URL}/chat/completions" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer ${API_KEY}" \
  -d '{
    "model": "claude-4-sonnet",
    "messages": [
      {"role": "user", "content": "What are the advantages of using an AI API gateway?"}
    ],
    "temperature": 0.5
  }' | python3 -m json.tool 2>/dev/null || echo "(请安装python3以格式化JSON输出)"

echo -e "\n"

# ============================================
# 3. Gemini 2.5 Pro 对话
# ============================================
echo "=== Gemini 2.5 Pro 对话 ==="
curl -s "${BASE_URL}/chat/completions" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer ${API_KEY}" \
  -d '{
    "model": "gemini-2.5-pro",
    "messages": [
      {"role": "user", "content": "Explain machine learning in 3 sentences."}
    ],
    "temperature": 0.7
  }' | python3 -m json.tool 2>/dev/null || echo "(请安装python3以格式化JSON输出)"

echo -e "\n"

# ============================================
# 4. 流式输出 (Streaming)
# ============================================
echo "=== 流式输出 (GPT-4o Streaming) ==="
curl -s "${BASE_URL}/chat/completions" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer ${API_KEY}" \
  -d '{
    "model": "gpt-4o",
    "messages": [
      {"role": "user", "content": "Count from 1 to 10."}
    ],
    "stream": true
  }'

echo -e "\n\n✅ 使用前请将 API_KEY 替换为你的实际API Key"
echo "🌐 获取API Key: https://ahg.codes"
