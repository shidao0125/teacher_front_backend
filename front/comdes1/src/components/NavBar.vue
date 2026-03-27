<template>
  <div class="navbar">
    <div class="logo">可视化数据监控平台</div>
    <div class="nav-links">
      <router-link to="/dashboard" class="nav-link">
        <span class="icon-chart"></span>
        数据看板
      </router-link>
      <router-link to="/monitor" class="nav-link">
        <span class="icon-monitor"></span>
        心理监控
      </router-link>
      <router-link to="/index5" class="nav-link">
        <span class="icon-profile"></span>
        学生档案
      </router-link>
      <router-link to="/ai" class="nav-link">
        <span class="icon-ai"></span>
        AI助手
      </router-link>
    </div>
    <div class="user-info" @click="toggleAdminPopup">
      <span class="user-avatar"></span>
      <span class="user-name">{{teacherStore.teacherInfo.name || '教师'}}</span>
    </div>
    <AdminInfoPopup :visible="showAdminPopup" @close="closeAdminPopup" />
  </div>
</template>

<script lang="ts">
import { defineComponent, ref, onMounted } from 'vue';
import AdminInfoPopup from './AdminInfoPopup.vue';
import { useTeacherStore } from '../stores/TeacherStore';

export default defineComponent({
  name: 'NavBar',
  components: {
    AdminInfoPopup
  },
  setup() {
    const showAdminPopup = ref(false);
    const teacherStore = useTeacherStore();
    
    // 确保初始化教师存储
    onMounted(() => {
      teacherStore.initializeStore();
    });
    
    const toggleAdminPopup = () => {
      showAdminPopup.value = !showAdminPopup.value;
    };
    
    const closeAdminPopup = () => {
      showAdminPopup.value = false;
    };
    
    return {
      teacherStore,
      showAdminPopup,
      toggleAdminPopup,
      closeAdminPopup
    };
  }
});
</script>

<style scoped>
/* 全局鼠标样式设置 */
.logo {
  cursor: default;
  user-select: none; /* 防止文本被选中 */
}

.navbar {
  height: 3rem;
  background-color: #ffffff;
  border-bottom: 1px solid rgba(130, 160, 155, 0.28);
  box-shadow: 0 2px 12px rgba(45, 74, 72, 0.06);
  display: flex;
  align-items: center;
  padding: 0 2rem;
  position: relative;
  z-index: 100;
  width: 100%;
  box-sizing: border-box;
}

.logo {
  font-size: 1.1rem;
  color: #2d3a38;
  font-weight: 600;
  letter-spacing: 0.02em;
  margin-right: 3rem;
}

.nav-links {
  display: flex;
  gap: 2rem;
  flex-grow: 1;
}

.nav-link {
  color: #4d7d75;
  text-decoration: none;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.9rem;
  padding: 0.5rem 1rem;
  border-radius: 8px;
  transition: color 0.25s ease, background-color 0.25s ease;
}

.nav-link:hover {
  color: #2d3a38;
  background-color: rgba(106, 158, 148, 0.12);
}

.nav-link.router-link-active {
  color: #2d3a38;
  background-color: rgba(106, 158, 148, 0.18);
  box-shadow: none;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  cursor: pointer;
  padding: 0.3rem 0.8rem;
  border-radius: 20px;
  transition: background-color 0.25s ease;
}

.user-info:hover {
  background-color: rgba(106, 158, 148, 0.12);
}

.user-avatar {
  width: 2rem;
  height: 2rem;
  border-radius: 50%;
  background: linear-gradient(135deg, #5a9086 0%, #6ba399 100%);
  border: 2px solid rgba(130, 160, 155, 0.45);
  display: block;
}

.user-name {
  color: #2d3a38;
  font-size: 0.9rem;
}

.icon-chart, .icon-monitor, .icon-ai, .icon-profile {
  display: inline-block;
  width: 1.2rem;
  height: 1.2rem;
  background-color: currentColor;
  mask-size: contain;
  mask-position: center;
  mask-repeat: no-repeat;
  -webkit-mask-size: contain;
  -webkit-mask-position: center;
  -webkit-mask-repeat: no-repeat;
}

.icon-chart {
  mask-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 20V10M12 20V4M6 20v-6"/></svg>');
  -webkit-mask-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 20V10M12 20V4M6 20v-6"/></svg>');
}

.icon-monitor {
  mask-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>');
  -webkit-mask-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>');
}

.icon-ai {
  mask-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a2 2 0 0 1 2 2c0 .74-.4 1.39-1 1.73V7h1a7 7 0 0 1 7 7h1a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1h-1v1a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-1H2a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1h1a7 7 0 0 1 7-7h1V5.73c-.6-.34-1-.99-1-1.73a2 2 0 0 1 2-2zm7 13h-1a5 5 0 0 0-5-5H7a5 5 0 0 0-5 5H1v2h1v1a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-1h1v-2z" /></svg>');
  -webkit-mask-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a2 2 0 0 1 2 2c0 .74-.4 1.39-1 1.73V7h1a7 7 0 0 1 7 7h1a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1h-1v1a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-1H2a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1h1a7 7 0 0 1 7-7h1V5.73c-.6-.34-1-.99-1-1.73a2 2 0 0 1 2-2zm7 13h-1a5 5 0 0 0-5-5H7a5 5 0 0 0-5 5H1v2h1v1a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-1h1v-2z" /></svg>');
}

.icon-profile {
  mask-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>');
  -webkit-mask-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>');
}
</style> 