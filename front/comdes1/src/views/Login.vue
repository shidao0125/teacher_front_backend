<template>
  <div class="login-container">
    <div class="login-box">
      <div class="login-header">
        <h2>可视化数据监控平台</h2>
        <p>登录系统</p>
      </div>
      
      <div class="login-content">
        <div class="corner-tl"></div>
        <div class="corner-br"></div>
        
        <div class="form-group">
          <label for="username">账号</label>
          <div class="input-wrapper">
            <span class="icon-user"></span>
            <input 
              type="text" 
              id="username" 
              v-model="username" 
              placeholder="请输入账号"
              @keyup.enter="handleLogin"
            />
          </div>
        </div>

        <div class="form-group">
          <label for="password">密码</label>
          <div class="input-wrapper">
            <span class="icon-lock"></span>
            <input 
              :type="showPassword ? 'text' : 'password'" 
              id="password" 
              v-model="password" 
              placeholder="请输入密码"
              @keyup.enter="handleLogin"
            />
            <span 
              class="icon-eye" 
              :class="{ 'visible': showPassword }"
              @click="showPassword = !showPassword"
            ></span>
          </div>
        </div>

        <div class="form-group remember-group">
          <label class="remember-label">
            <input type="checkbox" v-model="remember" />
            <span>记住密码</span>
          </label>
          <a href="#" class="forgot-link">忘记密码?</a>
        </div>

        <div class="form-group">
          <button 
            class="login-btn" 
            :class="{ 'loading': isLoading }" 
            @click="handleLogin"
            :disabled="isLoading"
          >
            <span v-if="!isLoading">登录</span>
            <span v-else class="loading-spinner"></span>
          </button>
        </div>

        <div class="error-message" v-if="errorMsg">
          {{ errorMsg }}
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { useTeacherStore } from '../stores/TeacherStore';

export default defineComponent({
  name: 'LoginView',
  setup() {
    const router = useRouter();
    const teacherStore = useTeacherStore();
    
    const username = ref('');
    const password = ref('');
    const remember = ref(false);
    const showPassword = ref(false);
    const isLoading = ref(false);
    const errorMsg = ref('');

    // 从本地存储加载保存的用户名和密码
    const loadSavedCredentials = () => {
      const savedUsername = localStorage.getItem('username');
      const savedPassword = localStorage.getItem('password');
      const savedRemember = localStorage.getItem('remember');
      
      if (savedRemember === 'true' && savedUsername && savedPassword) {
        username.value = savedUsername;
        password.value = savedPassword;
        remember.value = true;
      }
    };

    // 初始化时检查存储中是否已有token，有的话直接跳转
    onMounted(() => {
      // 初始化用户存储
      teacherStore.initializeStore();
      
      // 检查是否已登录
      if (teacherStore.isLoggedIn) {
        router.push('/');
        return;
      }
      
      // 加载保存的凭据
      loadSavedCredentials();
    });

    const handleLogin = async () => {
      // 清除之前的错误消息
      errorMsg.value = '';

      // 简单验证
      if (!username.value) {
        errorMsg.value = '请输入账号';
        return;
      }

      if (!password.value) {
        errorMsg.value = '请输入密码';
        return;
      }

      // 特殊处理：如果账号是'ad'，密码是'123'，则直接登录
      if (username.value === 'ad' && password.value === '123') {
        // 开始加载状态
        isLoading.value = true;

        // 模拟异步操作
        setTimeout(() => {
          const fakeToken = `token_${Date.now()}_${Math.random().toString(36).substring(2, 15)}`;

          // 创建一个模拟的教师对象
          const mockTeacher = {
            account: 'ad',
            name: '管理员',
            pwd: '123',
            title: '超级管理员',
            email: 'admin@system.com',
            phone: '13888888888'
          };

          // 调用store中的setTeacher方法设置用户信息
          teacherStore.setTeacher(mockTeacher, fakeToken);

          // 保存凭据到本地存储（如果选择记住密码）
          if (remember.value) {
            localStorage.setItem('username', username.value);
            localStorage.setItem('password', password.value);
            localStorage.setItem('remember', 'true');
          } else {
            // 清除之前保存的凭据
            localStorage.removeItem('username');
            localStorage.removeItem('password');
            localStorage.removeItem('remember');
          }

          // 登录成功，跳转到主页
          router.push('/');
          isLoading.value = false;
        }, 300);

        return;
      }

      // 开始加载状态
      isLoading.value = true;

      try {
        // 调用store中的登录方法
        const success = await teacherStore.login(username.value, password.value);

        if (success) {
          // 保存凭据到本地存储（如果选择记住密码）
          if (remember.value) {
            localStorage.setItem('username', username.value);
            localStorage.setItem('password', password.value);
            localStorage.setItem('remember', 'true');
          } else {
            // 清除之前保存的凭据
            localStorage.removeItem('username');
            localStorage.removeItem('password');
            localStorage.removeItem('remember');
          }

          // 登录成功，跳转到主页
          router.push('/');
        } else {
          // 登录失败
          errorMsg.value = '账号或密码错误，请重试';
        }
      } catch (error) {
        errorMsg.value = '登录过程中发生错误，请重试';
        console.error('Login error:', error);
      } finally {
        // 结束加载状态
        isLoading.value = false;
      }
    };

    return {
      username,
      password,
      remember,
      showPassword,
      isLoading,
      errorMsg,
      handleLogin
    };
  }
});
</script>

<style scoped>
.login-container {
  width: 100%;
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #f6f8f7;
  background-image:
    radial-gradient(ellipse 80% 60% at 15% 10%, rgba(142, 184, 175, 0.12) 0%, transparent 50%),
    radial-gradient(ellipse 70% 50% at 85% 90%, rgba(168, 196, 212, 0.14) 0%, transparent 50%),
    linear-gradient(165deg, #fafcfb 0%, #f2f5f4 45%, #f8faf9 100%);
  padding: 15px;
  box-sizing: border-box;
}

.login-box {
  width: 380px;
  background-color: #ffffff;
  border: 1px solid rgba(130, 160, 155, 0.22);
  box-shadow:
    0 4px 32px rgba(45, 74, 72, 0.08),
    0 1px 0 rgba(255, 255, 255, 0.9) inset;
  color: #2d3a38;
  border-radius: 14px;
  overflow: hidden;
  animation: appear 0.5s ease-out;
}

@keyframes appear {
  from {
    opacity: 0;
    transform: translateY(-30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.login-header {
  padding: 15px 0;
  text-align: center;
  background: linear-gradient(180deg, rgba(239, 247, 245, 0.95) 0%, rgba(255, 255, 255, 0.6) 100%);
  border-bottom: 1px solid rgba(130, 160, 155, 0.18);
}

.login-header h2 {
  margin: 0 0 5px 0;
  font-size: 22px;
  color: #2d3a38;
  font-weight: 600;
  letter-spacing: 0.02em;
}

.login-header p {
  margin: 0;
  color: #5f8179;
  font-size: 14px;
}

.login-content {
  padding: 20px 25px;
  position: relative;
}

.corner-tl, .corner-br {
  position: absolute;
  width: 15px;
  height: 15px;
}

.corner-tl {
  top: 15px;
  left: 15px;
  border-top: 2px solid rgba(94, 139, 131, 0.35);
  border-left: 2px solid rgba(94, 139, 131, 0.35);
}

.corner-br {
  bottom: 15px;
  right: 15px;
  border-bottom: 2px solid rgba(94, 139, 131, 0.35);
  border-right: 2px solid rgba(94, 139, 131, 0.35);
}

.form-group {
  margin-bottom: 15px;
}

label {
  display: block;
  margin-bottom: 5px;
  font-size: 13px;
  color: #4a6862;
  user-select: none;
  cursor: default;
}

.input-wrapper {
  position: relative;
  display: flex;
  align-items: center;
}

input[type="text"],
input[type="password"] {
  width: 100%;
  padding: 8px 15px 8px 40px;
  border: 1px solid rgba(130, 160, 155, 0.35);
  background-color: #f9fbfa;
  color: #2d3a38;
  font-size: 14px;
  border-radius: 8px;
  outline: none;
  transition: border-color 0.25s ease, box-shadow 0.25s ease, background-color 0.25s ease;
  box-sizing: border-box;
}

input[type="text"]:focus,
input[type="password"]:focus {
  border-color: #6a9e94;
  background-color: #fff;
  box-shadow: 0 0 0 3px rgba(106, 158, 148, 0.18);
}

input::placeholder {
  color: rgba(74, 104, 98, 0.45);
}

.icon-user,
.icon-lock,
.icon-eye {
  position: absolute;
  width: 20px;
  height: 20px;
  background-color: #5a8b82;
  mask-size: contain;
  mask-position: center;
  mask-repeat: no-repeat;
  -webkit-mask-size: contain;
  -webkit-mask-position: center;
  -webkit-mask-repeat: no-repeat;
}

.icon-user,
.icon-lock {
  left: 12px;
}

.icon-user {
  mask-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>');
  -webkit-mask-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>');
}

.icon-lock {
  mask-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>');
  -webkit-mask-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>');
}

.icon-eye {
  right: 12px;
  cursor: pointer;
  mask-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>');
  -webkit-mask-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>');
  opacity: 0.7;
  transition: opacity 0.3s;
}

.icon-eye:hover {
  opacity: 1;
}

.icon-eye.visible {
  mask-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle><line x1="1" y1="1" x2="23" y2="23"></line></svg>');
  -webkit-mask-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle><line x1="1" y1="1" x2="23" y2="23"></line></svg>');
}

.remember-group {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin: 12px 0;
}

.remember-label {
  display: flex;
  align-items: center;
  gap: 6px;
  cursor: pointer;
}

.remember-label span {
  color: #4a6862;
  font-size: 13px;
}

.forgot-link {
  color: #4d7d75;
  font-size: 13px;
  text-decoration: none;
  transition: color 0.25s ease;
}

.forgot-link:hover {
  color: #3d6b63;
  text-decoration: underline;
}

.login-btn {
  width: 100%;
  padding: 10px;
  background: linear-gradient(135deg, #5a9086 0%, #6ba399 100%);
  border: none;
  border-radius: 10px;
  color: #ffffff;
  font-size: 15px;
  cursor: pointer;
  transition: background 0.25s ease, box-shadow 0.25s ease, transform 0.15s ease;
  position: relative;
  overflow: hidden;
}

.login-btn:hover {
  background: linear-gradient(135deg, #4f857b 0%, #5f978c 100%);
  box-shadow: 0 6px 20px rgba(82, 122, 112, 0.28);
}

.login-btn:active {
  transform: translateY(1px);
}

.login-btn.loading {
  background: linear-gradient(135deg, #4a756c 0%, #5a867c 100%);
  cursor: not-allowed;
  box-shadow: none;
}

@keyframes rotate {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

.loading-spinner {
  display: inline-block;
  width: 20px;
  height: 20px;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-radius: 50%;
  border-top-color: #fff;
  animation: rotate 1s linear infinite;
}

.error-message {
  margin-top: 10px;
  color: #c45c5c;
  font-size: 13px;
  text-align: center;
  animation: shake 0.5s cubic-bezier(.36,.07,.19,.97) both;
}

@keyframes shake {
  10%, 90% { transform: translate3d(-1px, 0, 0); }
  20%, 80% { transform: translate3d(2px, 0, 0); }
  30%, 50%, 70% { transform: translate3d(-3px, 0, 0); }
  40%, 60% { transform: translate3d(3px, 0, 0); }
}
</style> 