<template>
  <div class="modal-overlay" v-if="visible">
    <div class="confirm-modal">
      <div class="modal-header">
        <h3>{{ title }}</h3>
      </div>
      <div class="modal-body">
        <p>{{ message }}</p>
      </div>
      <div class="modal-footer">
        <button class="cancel-btn" @click="onCancel">取消</button>
        <button class="confirm-btn" @click="onConfirm">{{ confirmButtonText }}</button>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';

export default defineComponent({
  name: 'ConfirmModal',
  props: {
    visible: {
      type: Boolean,
      default: false
    },
    title: {
      type: String,
      default: '确认'
    },
    message: {
      type: String,
      default: '确定要执行此操作吗？'
    },
    confirmButtonText: {
      type: String,
      default: '确认'
    }
  },
  emits: ['confirm', 'cancel'],
  setup(props, { emit }) {
    const onConfirm = () => { emit('confirm'); };
    const onCancel = () => { emit('cancel'); };
    return { onConfirm, onCancel };
  }
});
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(45, 58, 56, 0.4);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 100;
  backdrop-filter: blur(4px);
}

.confirm-modal {
  width: 400px;
  background-color: rgba(255, 255, 255, 0.98);
  border: 1px solid rgba(130, 160, 155, 0.4);
  border-radius: 4px;
  box-shadow: 0 0 20px rgba(130, 160, 155, 0.15);
  animation: modalFadeIn 0.3s;
  position: relative;
  overflow: hidden;
}

.confirm-modal::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 2px;
  /* 顶部使用青色渐变装饰条 */
  background: linear-gradient(to right, #5a9086, #7eb8a8);
}

.modal-header {
  padding: 1rem;
  border-bottom: 1px solid rgba(130, 160, 155, 0.2);
}

.modal-header h3 {
  margin: 0;
  color: #2d3a38;
  font-size: 1rem;
  font-weight: 600;
  text-shadow: none;
}

.modal-body {
  padding: 1.5rem 1rem;
}

.modal-body p {
  margin: 0;
  color: #4a6862;
  font-size: 0.9rem;
}

.modal-footer {
  padding: 1rem;
  display: flex;
  justify-content: flex-end;
  gap: 0.8rem;
  border-top: 1px solid rgba(130, 160, 155, 0.2);
}

.cancel-btn, .confirm-btn {
  padding: 0.5rem 1.2rem;
  border-radius: 2px;
  font-size: 0.85rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s;
}

.cancel-btn {
  background-color: transparent;
  border: 1px solid rgba(130, 160, 155, 0.5);
  color: #5a8b82;
}

.cancel-btn:hover {
  background-color: rgba(130, 160, 155, 0.1);
  border-color: #5a8b82;
  color: #2d3a38;
}

/* 确认按钮使用主题色渐变 */
.confirm-btn {
  background: linear-gradient(to right, #5a9086, #4d7d75);
  border: none;
  color: #fff;
}

.confirm-btn:hover {
  background: linear-gradient(to right, #4d7d75, #3d6b63);
  box-shadow: 0 0 10px rgba(90, 144, 134, 0.3);
}

@keyframes modalFadeIn {
  from { opacity: 0; transform: translateY(-20px); }
  to { opacity: 1; transform: translateY(0); }
}
</style>