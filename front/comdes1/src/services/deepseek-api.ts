import axios from 'axios';

// Deepseek API configuration
const DEEPSEEK_API_URL = 'https://api.deepseek.com/v1/chat/completions';
// 固定的API密钥，这里是你的实际密钥
const DEEPSEEK_API_KEY = 'sk-5c346177f87143b6b419dd14605d949a'; // 请替换为你的实际Deepseek API密钥

/**
 * Send a message to Deepseek API with streaming support
 * @param messages Array of message objects with role and content
 * @param onChunk Callback function to handle each text chunk
 * @returns Promise that resolves when the stream ends
 */
export async function sendMessageToDeepseek(
  messages: Array<{ role: string; content: string }>,
  onChunk: (chunk: string) => void
): Promise<void> {
  try {
    // 打印发送到API的消息（调试用）
    console.log('Sending messages to Deepseek API:', messages);
    
    const response = await fetch(DEEPSEEK_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${DEEPSEEK_API_KEY}`
      },
      body: JSON.stringify({
        model: 'deepseek-chat',  // 可以根据需要更改为其他Deepseek模型
        messages: messages,
        stream: true,
        temperature: 0.7,       // 控制创造性，较低值使输出更确定性，较高值使输出更多样化
        max_tokens: 2000        // 控制回复的最大长度
      })
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(`Deepseek API error: ${errorData.error?.message || response.statusText}`);
    }

    // Ensure the response is a readable stream
    if (!response.body) {
      throw new Error('Response body is null');
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder('utf-8');
    let buffer = '';

    // Process the stream
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      
      // Decode the chunk and append to buffer
      buffer += decoder.decode(value, { stream: true });
      
      // 调试日志
      console.log('Received data chunk:', buffer);
      
      // Process complete lines from the buffer
      const lines = buffer.split('\n');
      buffer = lines.pop() || ''; // Keep the last incomplete line in the buffer
      
      for (const line of lines) {
        if (line.trim() === '') continue;
        if (line.trim() === 'data: [DONE]') continue;
        
        // Remove 'data: ' prefix
        const jsonLine = line.replace(/^data: /, '').trim();
        if (!jsonLine) continue;
        
        try {
          const parsedData = JSON.parse(jsonLine);
          // 调试日志
          console.log('Parsed data:', parsedData);
          
          // Extract the content delta from the response
          const content = parsedData.choices?.[0]?.delta?.content || '';
          if (content) {
            console.log('Content chunk:', content);
            onChunk(content);
          }
        } catch (e) {
          console.error('Error parsing stream chunk:', e, 'Line:', jsonLine);
        }
      }
    }
    
    // Decode any remaining content
    const remaining = decoder.decode();
    if (remaining) {
      console.log('Remaining content:', remaining);
      
      // Try to extract any valid JSON from remaining content
      const lines = remaining.split('\n');
      for (const line of lines) {
        if (line.trim() === '' || line.trim() === 'data: [DONE]') continue;
        
        const jsonLine = line.replace(/^data: /, '').trim();
        if (!jsonLine) continue;
        
        try {
          const parsedData = JSON.parse(jsonLine);
          const content = parsedData.choices?.[0]?.delta?.content || '';
          if (content) {
            onChunk(content);
          }
        } catch (e) {
          // Ignore parsing errors in the final cleanup
        }
      }
    }
    
    console.log('Stream processing completed');
  } catch (error) {
    console.error('Error in sendMessageToDeepseek:', error);
    throw error;
  }
} 