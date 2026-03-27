<template>
  <div class="popup-overlay" v-if="visible" @click.self="closePopup">
    <div class="admin-popup">
      <div class="popup-header">
        <h3>教师信息</h3>
        <span class="close-btn" @click="closePopup">&times;</span>
      </div>
      <div class="popup-content">
        <div class="avatar-section">
          <div class="admin-avatar"></div>
          <h4>{{teacherStore.teacherInfo.name}}</h4>
          <span class="role-badge">{{teacherStore.teacherInfo.title}}</span>
        </div>
        <div class="info-section">
          <div class="info-item">
            <span class="label">ID</span>
            <span class="value">{{teacherStore.teacherInfo.account}}</span>
          </div>
          <div class="info-item">
            <span class="label">账号</span>
            <span class="value">{{teacherStore.teacherInfo.account}}</span>
          </div>
          <div class="info-item">
            <span class="label">邮箱</span>
            <span class="value">{{teacherStore.teacherInfo.email}}</span>
          </div>
          <div class="info-item">
            <span class="label">电话</span>
            <span class="value">{{teacherStore.teacherInfo.phone}}</span>
          </div>
        </div>
        <div class="action-section">
          <button class="action-btn edit-btn">
            <span class="icon-edit"></span>
            编辑资料
          </button>
          <button class="action-btn logout-btn" @click="handleLogout">
            <span class="icon-logout"></span>
            退出登录
          </button>
        </div>
      </div>
      <div class="corner-br"></div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { useTeacherStore } from '../stores/TeacherStore';

export default defineComponent({
  name: 'AdminInfoPopup',
  props: {
    visible: {
      type: Boolean,
      default: false
    }
  },
  setup(props, { emit }) {
    const router = useRouter();
    const teacherStore = useTeacherStore();

    onMounted(() => {
      teacherStore.initializeStore();
    });

    const closePopup = () => {
      emit('close');
    };

    const handleLogout = () => {
      teacherStore.logout();
      closePopup();
      router.push('/login');
    };

    return {
      teacherStore,
      closePopup,
      handleLogout
    };
  }
});
</script>

<style scoped>
/* 全局鼠标样式设置 */
h3, h4, .label, .value, .role-badge, .popup-header h3, .avatar-section h4, 
.info-item span, .info-section {
  cursor: default;
  user-select: none;
}

.action-btn, .close-btn {
  cursor: pointer;
}

/* 遮罩层使用青灰色半透明 */
.popup-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(45, 58, 56, 0.4);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  backdrop-filter: blur(4px);
}

/* 弹窗主体颜色匹配 index2.vue 的 panel */
.admin-popup {
  width: 400px;
  background-color: rgba(255, 255, 255, 0.98);
  border: 1px solid rgba(130, 160, 155, 0.4);
  box-shadow: 
    0 0 10px rgba(130, 160, 155, 0.2) inset,
    0 0 20px rgba(130, 160, 155, 0.15);
  color: #2d3a38;
  position: relative;
  animation: popup-appear 0.3s ease-out;
  border-radius: 2px;
}

@keyframes popup-appear {
  from { opacity: 0; transform: translateY(-20px); }
  to { opacity: 1; transform: translateY(0); }
}

.popup-header {
  padding: 0.8rem 1rem;
  border-bottom: 1px solid rgba(130, 160, 155, 0.3);
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.popup-header h3 {
  margin: 0;
  font-size: 1.1rem;
  color: #2d3a38;
  font-weight: 600;
  text-shadow: none;
}

.close-btn {
  color: #5a8b82;
  font-size: 1.5rem;
  cursor: pointer;
  line-height: 1;
  transition: color 0.2s;
}

.close-btn:hover {
  color: #2d3a38;
}

.popup-content {
  padding: 1.5rem;
}

.avatar-section {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 1.5rem;
}

/* 头像配色 */
.admin-avatar {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  background-color: #6ba399;
  border: 2px solid rgba(130, 160, 155, 0.6);
  margin-bottom: 0.8rem;
  transition: all 0.3s ease;
  position: relative;
}

.admin-avatar:hover {
  box-shadow: 0 0 15px rgba(130, 160, 155, 0.4);
  transform: scale(1.05);
}

.avatar-section h4 {
  margin: 0 0 0.5rem 0;
  font-size: 1.2rem;
  color: #2d3a38;
  font-weight: 600;
}

.role-badge {
  background-color: rgba(106, 158, 148, 0.15);
  color: #4d7d75;
  padding: 0.2rem 0.8rem;
  border-radius: 12px;
  font-size: 0.8rem;
  border: 1px solid rgba(106, 158, 148, 0.3);
  transition: all 0.3s ease;
}

.role-badge:hover {
  background-color: rgba(106, 158, 148, 0.25);
  box-shadow: 0 0 8px rgba(130, 160, 155, 0.3);
}

.info-section {
  margin-bottom: 1.5rem;
}

.info-item {
  display: flex;
  justify-content: space-between;
  padding: 0.5rem 0;
  border-bottom: 1px solid rgba(130, 160, 155, 0.2);
  transition: all 0.3s ease;
}

.info-item:hover {
  background-color: rgba(130, 160, 155, 0.08);
  padding-left: 0.5rem;
  padding-right: 0.5rem;
}

.info-item:last-child {
  border-bottom: none;
}

.label {
  color: #5a8b82;
  font-size: 0.9rem;
}

.value {
  color: #2d3a38;
  font-size: 0.9rem;
  font-weight: 500;
}

.action-section {
  display: flex;
  justify-content: space-between;
  margin-top: 1rem;
}

.action-btn {
  flex: 1;
  padding: 0.6rem 0;
  border: none;
  font-size: 0.9rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s;
  background-color: transparent;
  border-radius: 2px;
}

.action-btn span {
  margin-right: 0.5rem;
  display: inline-block;
  width: 1rem;
  height: 1rem;
  background-color: currentColor;
  mask-size: contain;
  mask-position: center;
  mask-repeat: no-repeat;
  -webkit-mask-size: contain;
  -webkit-mask-position: center;
  -webkit-mask-repeat: no-repeat;
}

.action-btn.edit-btn {
  margin-right: 0.5rem;
  background-color: rgba(106, 158, 148, 0.15);
  border: 1px solid rgba(130, 160, 155, 0.4);
  color: #4d7d75;
}

.action-btn.logout-btn {
  background-color: rgba(237, 63, 53, 0.08);
  border: 1px solid rgba(237, 63, 53, 0.2);
  color: #ed3f35;
}

.action-btn.edit-btn:hover {
  background-color: rgba(106, 158, 148, 0.25);
  box-shadow: 0 0 10px rgba(130, 160, 155, 0.2);
  transform: translateY(-2px);
}

.action-btn.logout-btn:hover {
  background-color: rgba(237, 63, 53, 0.15);
  box-shadow: 0 0 10px rgba(237, 63, 53, 0.15);
  transform: translateY(-2px);
}

/* 图标 SVG 保持不变 */
.icon-edit {
  mask-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>');
}
.icon-logout {
  mask-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>');
}

/* 边角装饰修改为青色 */
.admin-popup::after {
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

.admin-popup .corner-br {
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
</style>