"""
BlueEagle AI Gateway - Python 调用示例
蓝鹰AI网关 Python SDK 使用示例

官方文档: https://ahg.codes
Base URL: https://ahg.codes/v1
"""

from openai import OpenAI

# ============================================
# 1. 基础配置 | Basic Configuration
# ============================================

client = OpenAI(
    api_key="YOUR_API_KEY",       # 替换为你的API Key | Replace with your API key
    base_url="https://ahg.codes/v1"  # 蓝鹰AI网关地址 | BlueEagle endpoint
)

# ============================================
# 2. 普通对话 | Basic Chat Completion
# ============================================

def basic_chat():
    """基础对话示例"""
    response = client.chat.completions.create(
        model="gpt-4o",
        messages=[
            {"role": "system", "content": "You are a helpful assistant."},
            {"role": "user", "content": "介绍一下蓝鹰AI网关的核心优势"}
        ],
        temperature=0.7,
        max_tokens=1024
    )
    print("回复:", response.choices[0].message.content)
    print("消耗tokens:", response.usage.total_tokens)


# ============================================
# 3. 流式输出 | Streaming Response
# ============================================

def streaming_chat():
    """流式输出示例"""
    stream = client.chat.completions.create(
        model="gpt-4o",
        messages=[
            {"role": "user", "content": "写一首关于人工智能的诗"}
        ],
        stream=True
    )

    print("\n=== 流式输出 ===")
    for chunk in stream:
        if chunk.choices[0].delta.content:
            print(chunk.choices[0].delta.content, end="", flush=True)
    print("\n")


# ============================================
# 4. Claude 模型调用 | Claude Model
# ============================================

def claude_chat():
    """Claude模型调用示例"""
    response = client.chat.completions.create(
        model="claude-4-sonnet",
        messages=[
            {"role": "system", "content": "你是一个专业的技术顾问。"},
            {"role": "user", "content": "对比GPT-4o和Claude 4 Sonnet的优劣"}
        ],
        temperature=0.5
    )
    print("Claude回复:", response.choices[0].message.content)


# ============================================
# 5. Gemini 模型调用 | Gemini Model
# ============================================

def gemini_chat():
    """Gemini模型调用示例"""
    response = client.chat.completions.create(
        model="gemini-2.5-pro",
        messages=[
            {"role": "user", "content": "Explain quantum computing in simple terms."}
        ],
        temperature=0.7
    )
    print("Gemini回复:", response.choices[0].message.content)


# ============================================
# 6. 多轮对话 | Multi-turn Conversation
# ============================================

def multi_turn_chat():
    """多轮对话示例"""
    messages = [
        {"role": "system", "content": "你是一个AI技术专家。"},
        {"role": "user", "content": "什么是API网关？"},
        {"role": "assistant", "content": "API网关是一种服务器，是系统的统一入口..."},
        {"role": "user", "content": "AI API网关有什么特殊需求？"}
    ]

    response = client.chat.completions.create(
        model="gpt-4o",
        messages=messages,
        temperature=0.7
    )
    print("多轮对话回复:", response.choices[0].message.content)


# ============================================
# 7. 主函数 | Main
# ============================================

if __name__ == "__main__":
    print("🦅 蓝鹰AI网关 Python SDK 示例")
    print("=" * 50)

    # 运行示例（请先替换API Key）
    # basic_chat()
    # streaming_chat()
    # claude_chat()
    # gemini_chat()
    # multi_turn_chat()

    print("\n✅ 请将 YOUR_API_KEY 替换为你的实际API Key后运行")
    print("🌐 获取API Key: https://ahg.codes")
