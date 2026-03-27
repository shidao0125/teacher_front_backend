<template>
  <div class="viewport">
    <div class="content-wrapper">
      <!-- 左侧历史记录区域 (1/4) -->
      <div class="left-section">
        <div class="history-panel panel">
          <div class="inner">
            <div class="new-chat">
              <button @click="createNewChat">
                <span class="icon-plus"></span> 新建对话
              </button>
            </div>
            <div class="history-list">
              <h3><span class="icon-history"></span> 历史对话</h3>
              <div class="chat-list">
                <div v-if="chatHistory.length > 0">
                  <div 
                    v-for="(chat, index) in chatHistory" 
                    :key="index" 
                    :class="['chat-item', { active: currentChatIndex === index }]"
                  >
                    <div class="chat-item-content" @click="switchChat(index)">
                      <span class="chat-title">{{ chat.title }}</span>
                      <span class="chat-time">{{ chat.time }}</span>
                    </div>
                    <button class="delete-chat-btn" @click.stop="deleteChat(index)" title="删除对话">
                      <span class="icon-delete-small"></span>
                    </button>
                  </div>
                </div>
                <div v-else class="no-history">
                  暂无历史对话
                </div>
              </div>
            </div>
          </div>
          <div class="corner-br"></div>
        </div>
      </div>

      <!-- 右侧聊天区域 (3/4) -->
      <div class="right-section">
        <div class="chat-panel panel">
          <div class="inner">
            <div class="chat-header">
              <h3>{{ currentChat.title }}</h3>
              <div class="actions">
                <button class="action-btn" @click="clearCurrentChat" title="清空对话">
                  <span class="icon-delete"></span>
                </button>
                <button class="action-btn" @click="exportChat" title="导出对话">
                  <span class="icon-download"></span>
                </button>
              </div>
            </div>
            <div class="chat-container" ref="chatContainer">
              <div v-if="currentChat.messages.length > 0">
                <div 
                  v-for="(message, index) in currentChat.messages" 
                  :key="index"
                  :class="['message-item', message.role]"
                >
                  <div class="message-avatar">
                    <div class="avatar-icon">
                      <span v-if="message.role === 'user'">用户</span>
                      <span v-else>AI</span>
                    </div>
                  </div>
                  <div class="message-content">
                    <div class="message-text" v-html="formatMessage(message.content)"></div>
                    <div class="message-time">{{ message.time }}</div>
                  </div>
                </div>
              </div>
              <div v-else class="empty-chat">
                <div class="welcome">
                  <h2>Deepseek 智能助手</h2>
                  <p>您可以询问我任何问题，我将尽力为您提供帮助。</p>
                </div>
              </div>
              <div v-if="isLoading" class="loading-indicator">
                <div class="dot-typing"></div>
              </div>
            </div>
            <div class="input-container">
              <textarea 
                v-model="userInput" 
                placeholder="请输入您的问题..." 
                @keydown.enter.prevent="sendMessage"
                :disabled="isLoading"
              ></textarea>
              <button class="clear-btn" @click="clearInput" v-show="userInput.trim()">
                <span class="icon-clear"></span>
              </button>
              <button @click="sendMessage" :disabled="isLoading || !userInput.trim()">
                <span class="icon-send"></span>
              </button>
            </div>
          </div>
          <div class="corner-br"></div>
        </div>
      </div>
    </div>
    
    <!-- 使用通用确认弹窗组件 -->
    <ConfirmModal 
      :visible="showConfirmModal" 
      :title="confirmModalTitle" 
      :message="confirmModalMessage" 
      :confirmButtonText="confirmButtonText"
      @confirm="confirmAction"
      @cancel="cancelAction"
    />
  </div>
</template>

<script lang="ts">
import { defineComponent, ref, reactive, computed, onMounted, nextTick, watch } from 'vue';
import { useRoute } from 'vue-router';
import { useTeacherStore } from '../stores/TeacherStore';
import { sendMessageToDeepseek } from '../services/deepseek-api.ts';
import ConfirmModal from '../components/ConfirmModal.vue';

export default defineComponent({
  name: 'AIChatPage',
  components: {
    ConfirmModal
  },
  setup() {
    // 获取路由和Store实例
    const route = useRoute();
    const teacherStore = useTeacherStore();

    // 聊天数据
    const chatHistory = ref([
      {
        id: '1',
        title: '关于数据可视化的讨论',
        time: '2023-06-05 10:30',
        messages: [
          { role: 'user', content: '请介绍一下数据可视化的重要性', time: '2023-06-05 10:30:15' },
          { role: 'assistant', content: '数据可视化是将数据以图形化方式呈现的过程，它能帮助人们更直观地理解数据中的信息和模式。在当今数据爆炸的时代，数据可视化变得尤为重要，原因如下：\n\n1. **提高信息传递效率**：人类大脑处理视觉信息的速度远快于文本信息。\n\n2. **发现隐藏模式**：通过图表可以更容易发现数据中的趋势、异常和关联。\n\n3. **辅助决策**：直观的数据展示有助于快速准确地做出决策。\n\n4. **增强吸引力**：精美的可视化能增强报告和演示的吸引力。\n\n5. **简化复杂数据**：将复杂的数据集转化为易于理解的图形。', time: '2023-06-05 10:30:45' }
        ]
      },
      {
        id: '2',
        title: '智能传感器应用探讨',
        time: '2023-06-04 15:45',
        messages: [
          { role: 'user', content: '智能传感器在工业领域有哪些应用？', time: '2023-06-04 15:45:10' },
          { role: 'assistant', content: '智能传感器在工业领域有广泛的应用，主要包括：\n\n1. **制造过程监控**：监测温度、压力、湿度等参数，确保生产环境稳定。\n\n2. **预测性维护**：通过分析设备振动、温度变化等数据，预测设备可能的故障。\n\n3. **质量控制**：监测产品质量，及时发现异常。\n\n4. **供应链优化**：追踪物料流动，优化库存管理。\n\n5. **能源管理**：监控能源使用情况，优化能源消耗。\n\n6. **环境监测**：监测工业废气、废水排放，确保符合环保标准。\n\n7. **安全监控**：监测危险区域，保障工人安全。', time: '2023-06-04 15:46:20' },
          { role: 'user', content: '这些智能传感器的数据如何整合？', time: '2023-06-04 15:50:35' },
          { role: 'assistant', content: '智能传感器数据的整合通常通过以下方式实现：\n\n1. **物联网平台**：使用IoT平台收集、存储和处理来自不同传感器的数据。\n\n2. **边缘计算**：在数据源附近进行初步处理，减轻中央系统负担。\n\n3. **数据中台**：建立统一的数据管理平台，实现数据的标准化和集中管理。\n\n4. **API集成**：通过API将不同系统的数据整合到一起。\n\n5. **云平台**：利用云计算资源进行大规模数据处理和分析。\n\n6. **数据可视化工具**：使用可视化工具展示整合后的数据。\n\n7. **AI和机器学习**：应用智能算法发现数据中的模式和关联。', time: '2023-06-04 15:51:40' }
        ]
      }
    ]);

    // 从 localStorage 加载聊天历史
    const loadChatHistory = () => {
      const savedHistory = localStorage.getItem('chatHistory');
      if (savedHistory) {
        try {
          chatHistory.value = JSON.parse(savedHistory);
        } catch (e) {
          console.error('Failed to parse chat history from localStorage', e);
        }
      }
    };

    // 保存聊天历史到 localStorage
    const saveChatHistory = () => {
      localStorage.setItem('chatHistory', JSON.stringify(chatHistory.value));
    };

    // 当前聊天索引
    const currentChatIndex = ref(0);
    const currentChat = computed(() => {
      if (chatHistory.value.length > 0) {
        return chatHistory.value[currentChatIndex.value];
      }
      return createEmptyChat();
    });

    // 用户输入
    const userInput = ref('');
    const isLoading = ref(false);
    const chatContainer = ref(null);

    // 检查是否从index3页面跳转过来并处理测试数据
    onMounted(() => {
      // 加载历史聊天记录
      loadChatHistory();
      
      // 检查TeacherStore中是否有数据
      const testData = teacherStore.selectedTestData as any;
      if (testData) {
        console.log('从index3页面获取的测试数据:', testData);
        
        // 构建心理评估报告格式的输入文本
        const assessment = testData.assessment;
        userInput.value = `请根据以下心理评估报告进行分析：\n\n` +
          `【个体识别信息】\n` +
          `姓名: ${assessment.individualIdentification.name}\n` +
          `学号: ${assessment.individualIdentification.studentId}\n` +
          `地点: ${assessment.individualIdentification.location}\n` +
          `评估日期: ${assessment.individualIdentification.assessmentDate}\n\n` +
          `【核心指标】\n` +
          `心理状态: ${assessment.coreIndicators.psychologicalStatus}\n` +
          `SDS分数: ${assessment.coreIndicators.sdsScore}\n` +
          `风险等级: ${assessment.coreIndicators.riskLevel}\n\n` +
          `【深度分析需求】\n` +
          `情绪状态: ${assessment.inDepthAnalysis.emotionalState}\n` +
          `行为模式: ${assessment.inDepthAnalysis.behavioralPatterns}\n` +
          `社会适应: ${assessment.inDepthAnalysis.socialAdaptation}\n` +
          `认知功能: ${assessment.inDepthAnalysis.cognitiveFunction}\n\n` +
          `请提供详细的心理评估分析和建议。`;
        
        // 清空TeacherStore中的数据
        teacherStore.clearData();
        
        // 将焦点放在文本框上
        nextTick(() => {
          const textarea = document.querySelector('.input-container textarea');
          if (textarea) {
            (textarea as HTMLTextAreaElement).focus();
          }
        });
      }
      
      // 滚动到底部
      nextTick(() => {
        scrollToBottom();
      });
    });

    // 创建新的空对话
    const createEmptyChat = () => {
      const now = new Date();
      const timeStr = formatDateTime(now);
      return {
        id: Date.now().toString(),
        title: '新对话',
        time: timeStr,
        messages: []
      };
    };

    // 创建新对话
    const createNewChat = () => {
      const newChat = createEmptyChat();
      chatHistory.value.unshift(newChat);
      currentChatIndex.value = 0;
      userInput.value = '';
      saveChatHistory();
    };

    // 切换对话
    const switchChat = (index: number) => {
      currentChatIndex.value = index;
      nextTick(() => {
        scrollToBottom();
      });
    };

    // 清空当前对话
    const clearCurrentChat = () => {
      showConfirm('clear-chat');
    };

    // 导出对话
    const exportChat = () => {
      const chat = currentChat.value;
      const chatContent = chat.messages.map(msg => {
        return `${msg.role === 'user' ? '用户' : 'AI助手'} (${msg.time}):\n${msg.content}\n\n`;
      }).join('');
      
      const blob = new Blob([`${chat.title}\n\n${chatContent}`], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${chat.title}.txt`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    };

    // 滚动到底部
    const scrollToBottom = () => {
      if (chatContainer.value) {
        const container = chatContainer.value as HTMLElement;
        // 使用requestAnimationFrame确保在DOM更新后再滚动
        window.requestAnimationFrame(() => {
          container.scrollTop = container.scrollHeight;
        });
      }
    };

    // 监听消息列表变化，自动滚动到底部
    watch(() => currentChat.value.messages, () => {
      nextTick(() => {
        scrollToBottom();
      });
    }, { deep: true }); // 添加deep选项以监听数组内部变化

    // 发送消息
    const sendMessage = async () => {
      if (!userInput.value.trim() || isLoading.value) return;
      
      const userMessage = userInput.value;
      userInput.value = '';
      
      // 如果是空对话，更新标题
      if (currentChat.value.messages.length === 0) {
        chatHistory.value[currentChatIndex.value].title = userMessage.length > 20 
          ? userMessage.substring(0, 20) + '...' 
          : userMessage;
      }
      
      // 添加用户消息
      const now = new Date();
      chatHistory.value[currentChatIndex.value].messages.push({
        role: 'user',
        content: userMessage,
        time: formatTime(now)
      });
      
      // 更新时间戳
      chatHistory.value[currentChatIndex.value].time = formatDateTime(now);
      
      // 保存到本地存储
      saveChatHistory();
      
      // 滚动到底部
      nextTick(() => {
        scrollToBottom();
      });
      
      // 开始加载状态
      isLoading.value = true;
      
      try {
        // 准备消息历史记录，仅发送用户和AI助手的消息
        const apiMessages = chatHistory.value[currentChatIndex.value].messages
          .map(msg => ({
            role: msg.role === 'user' ? 'user' : 'assistant',
            content: msg.content
          }));
        
        // 创建一个空的回复消息
        const responseTime = new Date();
        let aiResponse = '';
        
        // 先添加一个空的AI响应，确保滚动区域可以正常工作
        chatHistory.value[currentChatIndex.value].messages.push({
          role: 'assistant',
          content: '',
          time: formatTime(responseTime)
        });
        
        // 必须使用一个不直接修改响应式数据的方式来更新内容
        let messageIndex = chatHistory.value[currentChatIndex.value].messages.length - 1;
        
        // 调用Deepseek API进行字字流式输出
        await sendMessageToDeepseek(
          apiMessages,
          (chunk: string) => {
            // 累积AI回复内容
            aiResponse += chunk;
            
            // 创建一个新的消息数组，避免直接修改响应式数据的引用
            const newMessages = [...chatHistory.value[currentChatIndex.value].messages];
            newMessages[messageIndex].content = aiResponse;
            
            // 整体替换消息数组
            chatHistory.value[currentChatIndex.value].messages = newMessages;
            
            // 不保存到本地，等流式输出完成后再保存
            // 但要确保滚动到底部
            nextTick(() => {
              scrollToBottom();
            });
          }
        );
        
        // 流式输出完成后，保存到本地存储
        saveChatHistory();
        
      } catch (error) {
        console.error('Error calling Deepseek API:', error);
        
        // 添加错误消息
        chatHistory.value[currentChatIndex.value].messages.push({
          role: 'assistant',
          content: '很抱歉，调用API时出现错误。请检查网络连接或稍后再试。',
          time: formatTime(new Date())
        });
        
        // 保存到本地存储
        saveChatHistory();
      } finally {
        // 结束加载状态
        isLoading.value = false;
        
        // 最后再次滚动到底部
        nextTick(() => {
          scrollToBottom();
        });
      }
    };

    // 格式化消息内容，将AI助手返回的txt文本转为可视化结构
    const formatMessage = (content: string) => {
      // 1. 支持markdown风格的粗体、斜体、标题
      let html = content
        .replace(/\*\*(.*?)\*\*/g, '<b>$1</b>')
        .replace(/\*(.*?)\*/g, '<i>$1</i>')
        .replace(/^### (.*)$/gm, '<h4>$1</h4>')
        .replace(/^## (.*)$/gm, '<h3>$1</h3>')
        .replace(/^# (.*)$/gm, '<h2>$1</h2>');

      // 2. 支持项目符号和有序列表
      // 无序列表
      html = html.replace(/(^|\n)[\-\*] (.*?)(?=\n|$)/g, '$1<li>$2</li>');
      // 有序列表
      html = html.replace(/(^|\n)\d+\. (.*?)(?=\n|$)/g, '$1<ol><li>$2</li></ol>');
      // 合并连续li为ul
      html = html.replace(/(<li>.*?<\/li>\s*)+/g, match => `<ul>${match.replace(/\s+/g, '')}</ul>`);
      // 合并连续ol
      html = html.replace(/(<ol>(<li>.*?<\/li>)+<\/ol>\s*)+/g, match => match.replace(/\s+/g, ''));

      // 3. 支持表格（简单markdown表格）
      html = html.replace(/\n\|(.+?)\|\n\|([\s\S]+?)\|\n/g, (match, header, body) => {
        const headers = header.split('|').map((h: string) => `<th>${h.trim()}</th>`).join('');
        const rows = body.split('\n').filter(Boolean).map((row: string) => {
          const cols = row.split('|').map((c: string) => `<td>${c.trim()}</td>`).join('');
          return `<tr>${cols}</tr>`;
        }).join('');
        return `<table class='ai-table'><thead><tr>${headers}</tr></thead><tbody>${rows}</tbody></table>`;
      });

      // 4. 段落分割
      html = html.replace(/\n{2,}/g, '</p><p>');
      html = `<p>${html}</p>`;
      // 单换行转<br>
      html = html.replace(/(?<!<\/p>)\n/g, '<br>');
      // 移除多余空p
      html = html.replace(/<p>\s*<\/p>/g, '');
      return html;
    };

    // 格式化时间
    const formatTime = (date: Date) => {
      return date.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    };

    // 格式化日期时间
    const formatDateTime = (date: Date) => {
      return date.toLocaleString('zh-CN', { 
        year: 'numeric', 
        month: '2-digit', 
        day: '2-digit',
        hour: '2-digit', 
        minute: '2-digit' 
      }).replace(',', '');
    };

    // 弹窗相关变量
    const showConfirmModal = ref(false);
    const confirmModalTitle = ref('');
    const confirmModalMessage = ref('');
    const confirmButtonText = ref('');
    const pendingDeleteIndex = ref(-1);
    const confirmActionType = ref(''); // 'delete-chat' or 'clear-chat'

    // 显示确认弹窗
    const showConfirm = (actionType: string, index: number = -1) => {
      confirmActionType.value = actionType;
      
      if (actionType === 'delete-chat') {
        pendingDeleteIndex.value = index;
        confirmModalTitle.value = '确认删除';
        confirmModalMessage.value = '确定要删除这个对话吗？该操作无法撤销。';
        confirmButtonText.value = '删除';
      } else if (actionType === 'clear-chat') {
        confirmModalTitle.value = '确认清空';
        confirmModalMessage.value = '确定要清空当前对话内容吗？该操作无法撤销。';
        confirmButtonText.value = '清空';
      }
      
      showConfirmModal.value = true;
    };

    // 取消操作
    const cancelAction = () => {
      showConfirmModal.value = false;
      confirmActionType.value = '';
      pendingDeleteIndex.value = -1;
    };

    // 确认操作
    const confirmAction = () => {
      if (confirmActionType.value === 'delete-chat') {
        const index = pendingDeleteIndex.value;
        if (index > -1) {
          // 删除对话
          chatHistory.value.splice(index, 1);
          
          // 如果删除的是当前对话，则切换到第一个对话
          // 如果没有对话了，则创建一个新对话
          if (chatHistory.value.length === 0) {
            createNewChat();
          } else if (currentChatIndex.value >= index) {
            // 如果删除的是当前或之前的对话，索引需要调整
            currentChatIndex.value = Math.max(0, currentChatIndex.value - 1);
          }
          
          // 保存到本地存储
          saveChatHistory();
        }
      } else if (confirmActionType.value === 'clear-chat') {
        const currentTitle = currentChat.value.title;
        const now = new Date();
        const timeStr = formatDateTime(now);
        chatHistory.value[currentChatIndex.value] = {
          id: Date.now().toString(),
          title: currentTitle,
          time: timeStr,
          messages: []
        };
        saveChatHistory();
      }
      
      // 关闭弹窗
      showConfirmModal.value = false;
      confirmActionType.value = '';
      pendingDeleteIndex.value = -1;
    };

    // 删除对话
    const deleteChat = (index: number) => {
      // 显示自定义确认弹窗
      showConfirm('delete-chat', index);
    };

    // 清空输入框
    const clearInput = () => {
      userInput.value = '';
    };

    return {
      chatHistory,
      currentChatIndex,
      currentChat,
      userInput,
      isLoading,
      chatContainer,
      createNewChat,
      switchChat,
      clearCurrentChat,
      exportChat,
      sendMessage,
      formatMessage,
      deleteChat,
      showConfirmModal,
      confirmModalTitle,
      confirmModalMessage,
      confirmButtonText,
      cancelAction,
      confirmAction,
      clearInput,
    };
  }
});
</script>

<style scoped>
.viewport {
  width: 100%;
  height: 100%;
  min-height: 95vh;
  overflow-x: hidden;
  background-color: #f6f8f7;
  background-image:
    radial-gradient(ellipse 80% 60% at 15% 10%, rgba(142, 184, 175, 0.12) 0%, transparent 50%),
    radial-gradient(ellipse 70% 50% at 85% 90%, rgba(168, 196, 212, 0.14) 0%, transparent 50%),
    linear-gradient(165deg, #fafcfb 0%, #f2f5f4 45%, #f8faf9 100%);
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  color: #2d3a38;
}

/* 全局鼠标样式设置 */
h1, h2, h3, h4, h5, h6,
.history-list h3,
.chat-header h3,
.chat-item-content,
.chat-title,
.chat-time,
.message-time,
.message-text,
.avatar-icon,
.welcome h2,
.welcome p,
.modal-header h3,
.modal-body p {
  cursor: default;
  user-select: none; /* 防止文本被选中 */
}

/* 确保链接和按钮使用指针样式 */
button, a, .action-btn, .delete-chat-btn {
  cursor: pointer;
}

/* 禁用元素使用禁用样式 */
button:disabled {
  cursor: not-allowed;
}

.content-wrapper {
  display: flex;
  width: 100%;
  height: calc(100vh - 4rem);
  padding: 0.5rem;
  box-sizing: border-box;
  gap: 0.8rem;
  margin-top: 1.5rem; /* 添加上边距，与navbar保持间隔 */
}

.left-section {
  width: 25%;
  height: 100%;
}

.right-section {
  width: 75%;
  height: 100%;
}

.panel {
  background-color: #ffffff;
  border: 1px solid rgba(130, 160, 155, 0.28);
  position: relative;
  box-sizing: border-box;
  height: 100%;
  box-shadow: 
    0 0 10px rgba(130, 160, 155, 0.3) inset,
    0 0 20px rgba(130, 160, 155, 0.2);
  transition: box-shadow 0.3s ease;
  contain: layout;
}

.panel:hover {
  box-shadow: 
    0 0 10px rgba(130, 160, 155, 0.4) inset,
    0 0 25px rgba(130, 160, 155, 0.3);
}

.panel::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 0.8rem;
  height: 0.8rem;
  border-top: 2px solid rgba(94, 139, 131, 0.8);
  border-left: 2px solid rgba(94, 139, 131, 0.8);
  pointer-events: none;
  z-index: 1;
}

.panel .corner-br {
  position: absolute;
  bottom: 0;
  right: 0;
  width: 0.8rem;
  height: 0.8rem;
  border-bottom: 2px solid rgba(94, 139, 131, 0.8);
  border-right: 2px solid rgba(94, 139, 131, 0.8);
  pointer-events: none;
  z-index: 1;
}

.panel .inner {
  position: relative;
  padding: 0.7rem;
  width: 100%;
  height: 100%;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  z-index: 2;
}

/* 左侧历史面板 */
.history-panel .inner {
  display: flex;
  flex-direction: column;
}

.new-chat {
  margin-bottom: 1rem;
}

.new-chat button {
  width: 100%;
  background: linear-gradient(to right, #5a9086, #6ba399);
  border: none;
  color: #fff;
  padding: 0.5rem;
  border-radius: 4px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.8rem;
}

.new-chat button:hover {
  background: linear-gradient(to right, #4f857b, #5f978c);
  box-shadow: 0 0 5px rgba(130, 160, 155, 0.7);
}

.icon-plus::before {
  content: '+';
  margin-right: 0.3rem;
  font-weight: bold;
}

.history-list {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.history-list h3 {
  font-size: 0.9rem;
  color: #2d3a38;
  margin-bottom: 0.8rem;
  padding-bottom: 0.5rem;
  border-bottom: 1px solid rgba(130, 160, 155, 0.3);
  text-shadow: none;
}

.icon-history::before {
  content: '⏱';
  margin-right: 0.3rem;
  color: #5f8179;
}

.chat-list {
  flex: 1;
  overflow-y: auto;
}

.chat-item {
  padding: 0.5rem;
  border-radius: 4px;
  margin-bottom: 0.5rem;
  cursor: pointer;
  transition: all 0.3s;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.chat-item-content {
  display: flex;
  flex-direction: column;
  flex: 1;
  overflow: hidden;
}

.delete-chat-btn {
  background: none;
  border: none;
  cursor: pointer;
  padding: 0;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  display: none;
  background-color: rgba(90, 139, 130, 0.2);
  transition: all 0.3s;
  position: relative;
}

.chat-item:hover .delete-chat-btn {
  display: flex;
  justify-content: center;
  align-items: center;
}

.delete-chat-btn:hover {
  background-color: rgba(255, 107, 107, 0.2);
}

.icon-delete-small::before {
  content: '×';
  font-size: 12px;
  color: #5a8b82;
  font-weight: bold;
}

.delete-chat-btn:hover .icon-delete-small::before {
  color: #ff6b6b;
}

.chat-item:hover {
  background-color: rgba(130, 160, 155, 0.1);
}

.chat-item.active {
  background-color: rgba(130, 160, 155, 0.2);
  box-shadow: 0 0 10px rgba(130, 160, 155, 0.5);
  border: 1px solid rgba(130, 160, 155, 0.3);
}

.chat-title {
  font-size: 0.8rem;
  color: #2d3a38;
  margin-bottom: 0.3rem;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.chat-time {
  font-size: 0.6rem;
  color: #5a8b82;
}

.no-history {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100%;
  color: #5a8b82;
  font-size: 0.9rem;
}

/* 右侧聊天面板 */
.chat-panel .inner {
  display: flex;
  flex-direction: column;
}

.chat-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: 0.5rem;
  margin-bottom: 0.5rem;
  border-bottom: 1px solid rgba(130, 160, 155, 0.3);
}

.chat-header h3 {
  font-size: 0.9rem;
  color: #2d3a38;
  text-shadow: none;
}

.actions {
  display: flex;
}

.action-btn {
  background: none;
  border: none;
  color: #5a8b82;
  cursor: pointer;
  margin-left: 0.5rem;
  padding: 0.2rem;
  border-radius: 4px;
  transition: all 0.3s;
}

.action-btn:hover {
  background-color: rgba(130, 160, 155, 0.1);
  color: #2d3a38;
}

.icon-delete::before {
  content: '🗑';
}

.icon-download::before {
  content: '⬇️';
}

.chat-container {
  flex: 1;
  overflow-y: auto;
  padding: 0.5rem;
  background-color: rgba(242, 247, 246, 1);
  border-radius: 4px;
  margin-bottom: 0.5rem;
  /* 添加平滑滚动效果 */
  scroll-behavior: smooth;
  /* 确保iOS设备上可滚动 */
  -webkit-overflow-scrolling: touch;
}

.message-item {
  display: flex;
  margin-bottom: 1rem;
  animation: fadeIn 0.3s ease-in-out;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}

.message-item.user {
  flex-direction: row-reverse;
}

.message-avatar {
  margin: 0 0.5rem;
}

.avatar-icon {
  width: 2rem;
  height: 2rem;
  border-radius: 50%;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 0.7rem;
  font-weight: bold;
}

.message-item.user .message-text {
  background-color: #6ba399;
  color: #fff;
  border-top-right-radius: 0;
  box-shadow: 0 0 10px rgba(107, 163, 153, 0.25);
}

.message-item.assistant .message-text {
  background-color: rgba(106, 158, 148, 0.12);
  color: #2d3a38;
  border-top-left-radius: 0;
  box-shadow: 0 1px 4px rgba(45, 74, 72, 0.06);
}

.user .avatar-icon {
  background-color: #6ba399;
  color: #fff;
  box-shadow: 0 0 8px rgba(107, 163, 153, 0.35);
}

.assistant .avatar-icon {
  background-color: #6acca3;
  color: #fff;
  box-shadow: 0 0 8px rgba(106, 204, 163, 0.4);
}

.message-content {
  max-width: 70%;
  display: flex;
  flex-direction: column;
}

.user .message-content {
  align-items: flex-end;
}

.message-text {
  padding: 0.8rem;
  border-radius: 10px;
  font-size: 0.8rem;
  line-height: 1.5;
}

.user .message-text {
  background-color: #6ba399;
  color: #fff;
  border-top-right-radius: 0;
}

.assistant .message-text {
  background-color: rgba(106, 158, 148, 0.12);
  color: #2d3a38;
  border-top-left-radius: 0;
}

.message-time {
  font-size: 0.6rem;
  color: #5a8b82;
  margin-top: 0.3rem;
}

.empty-chat {
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  color: #5a8b82;
}

.welcome {
  text-align: center;
}

.welcome h2 {
  font-size: 1.5rem;
  color: #2d3a38;
  margin-bottom: 1rem;
  text-shadow: none;
}

.welcome p {
  font-size: 0.9rem;
  color: #5a8b82;
}

.input-container {
  display: flex;
  align-items: center;
  background-color: rgba(242, 247, 246, 1);
  border-radius: 4px;
  padding: 0.5rem;
  border: 1px solid rgba(130, 160, 155, 0.4);
  box-shadow: 0 0 10px rgba(130, 160, 155, 0.1) inset;
}

.input-container textarea {
  flex: 1;
  background: none;
  border: none;
  color: #2d3a38;
  resize: none;
  height: 2.5rem;
  padding: 0.3rem;
  outline: none;
  font-size: 0.8rem;
  font-family: inherit;
}

.input-container textarea::placeholder {
  color: rgba(90, 139, 130, 0.5);
}

.input-container textarea:focus {
  box-shadow: 0 0 5px rgba(130, 160, 155, 0.3) inset;
}

.input-container button {
  background: linear-gradient(to right, #5a9086, #6ba399);
  border: none;
  color: #fff;
  width: 2.5rem;
  height: 2.5rem;
  border-radius: 50%;
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;
  transition: all 0.3s;
  margin-left: 0.5rem;
}

.input-container button:hover:not(:disabled) {
  background: linear-gradient(to right, #4f857b, #5f978c);
  box-shadow: 0 0 5px rgba(130, 160, 155, 0.7);
}

.input-container button:disabled {
  background: rgba(245, 248, 247, 1);
  cursor: not-allowed;
}

.input-container .clear-btn {
  background: rgba(90, 139, 130, 0.2);
}

.input-container .clear-btn:hover {
  background: rgba(255, 107, 107, 0.4);
}

.icon-send::before {
  content: '↑';
  font-weight: bold;
  text-shadow: 0 0 5px rgba(255, 255, 255, 0.5);
}

.icon-clear::before {
  content: '×';
  font-weight: bold;
  font-size: 1.2rem;
}

.loading-indicator {
  display: flex;
  justify-content: center;
  padding: 1rem;
}

.dot-typing {
  position: relative;
  left: -9999px;
  width: 10px;
  height: 10px;
  border-radius: 5px;
  background-color: #5a8b82;
  color: #5a8b82;
  box-shadow: 0 0 5px rgba(130, 160, 155, 0.7);
  animation: dot-typing 1.5s infinite linear;
}

.dot-typing::before,
.dot-typing::after {
  content: '';
  display: inline-block;
  position: absolute;
  top: 0;
}

.dot-typing::before {
  width: 10px;
  height: 10px;
  border-radius: 5px;
  background-color: #5a8b82;
  color: #5a8b82;
  box-shadow: 0 0 5px rgba(130, 160, 155, 0.7);
  animation: dot-typing 1.5s infinite linear;
  animation-delay: 0.5s;
  left: 15px;
}

.dot-typing::after {
  width: 10px;
  height: 10px;
  border-radius: 5px;
  background-color: #5a8b82;
  color: #5a8b82;
  box-shadow: 0 0 5px rgba(130, 160, 155, 0.7);
  animation: dot-typing 1.5s infinite linear;
  animation-delay: 1s;
  left: 30px;
}

@keyframes dot-typing {
  0% {
    transform: scale(1);
    opacity: 0.5;
  }
  25% {
    transform: scale(1.5);
    opacity: 1;
  }
  50% {
    transform: scale(1);
    opacity: 0.5;
  }
  100% {
    transform: scale(1);
    opacity: 0.5;
  }
}

.chat-list::-webkit-scrollbar,
.chat-container::-webkit-scrollbar {
  width: 4px;
}

.chat-list::-webkit-scrollbar-track,
.chat-container::-webkit-scrollbar-track {
  background: rgba(0, 0, 0, 0.1);
}

.chat-list::-webkit-scrollbar-thumb,
.chat-container::-webkit-scrollbar-thumb {
  background: rgba(130, 160, 155, 0.3);
  border-radius: 2px;
}

.chat-list::-webkit-scrollbar-thumb:hover,
.chat-container::-webkit-scrollbar-thumb:hover {
  background: rgba(130, 160, 155, 0.5);
}

@media screen and (max-width: 1600px) {
  .chat-header h3,
  .history-list h3 {
    font-size: 0.8rem;
  }
  
  .message-text {
    font-size: 0.7rem;
  }
  
  .welcome h2 {
    font-size: 1.3rem;
  }
  
  .welcome p {
    font-size: 0.8rem;
  }
  
  .avatar-icon {
    width: 1.8rem;
    height: 1.8rem;
    font-size: 0.6rem;
  }
}

@media screen and (max-width: 1200px) {
  .left-section {
    width: 30%;
  }
  
  .right-section {
    width: 70%;
  }
}

.ai-table {
  border-collapse: collapse;
  margin: 0.5rem 0;
  width: 100%;
  background: rgba(249, 251, 250, 1);
}

.ai-table th, .ai-table td {
  border: 1px solid rgba(130, 160, 155, 0.45);
  padding: 0.3rem 0.5rem;
  color: #2d3a38;
  font-size: 0.8rem;
}

.ai-table th {
  background: #6ba399;
  color: #fff;
}
</style> 