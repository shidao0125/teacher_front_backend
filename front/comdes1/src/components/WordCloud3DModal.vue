<template>
  <div class="modal-overlay" v-if="visible" @click.self="close">
    <div class="modal-container">
      <div class="modal-header">
        <h2>心理状态词云可视化</h2>
        <button class="close-btn" @click="close">×</button>
      </div>
      <div class="modal-content">
        <div :style="{ display: 'flex', justifyContent: 'center' }">
          <svg
            :width="width"
            :height="height"
            @mousemove="listener($event)"
            @mouseout="listener1()"
            @mouseover="listener2()"
          >
            <a
              href="#"
              v-for="(tag, index) in tags"
              :key="index"
              @click.prevent="wordClicked(tag.text)"
            >
              <text
                :x="tag.x"
                :y="tag.y"
                :font-size="18 * (1000/(800-tag.z*2))"
                :font-weight="600"
                :fill-opacity="((600+tag.z)/800)"
                :style="style(tag)"
              >{{ tag.text }}
              </text>
            </a>
          </svg>
        </div>
      </div>
    </div>
  </div>
</template>
 
<script lang="ts">
import { defineComponent, ref, onMounted, watch, computed, onBeforeUnmount } from 'vue';

interface Tag {
  text: string;
  x: number;
  y: number;
  z: number;
  color: string;
}

export default defineComponent({
  name: 'WordCloud3DModal',
  props: {
    visible: { type: Boolean, default: false },
    width: { type: Number, default: 800 },
    height: { type: Number, default: 800 },
    radius: { type: Number, default: 220 }
  },
  emits: ['close'],
  setup(props, { emit }) {
    const tags = ref<Tag[]>([]);
    const speedX = ref(Math.PI / 1800);
    const speedY = ref(Math.PI / 1800);
    const CXNum = ref(2);
    const CYNum = ref(2);
    let rotationTimer: number | null = null;
    
    // 使用 index2.vue 里面词云的同系配色
    const colorList = [
      '#5a8b82', 
      '#6ba399', 
      '#7eb8a8', 
      '#4d7d75', 
      '#8fb9a8',
      '#3d6b63',
      '#96c5b8',
      '#4a6862'
    ];

    const CX = computed(() => props.width / CXNum.value);
    const CY = computed(() => props.height / CYNum.value);

    const close = () => { emit('close'); };

    const rotateX = (angleX: number) => {
      const cos = Math.cos(angleX);
      const sin = Math.sin(angleX);
      for (let tag of tags.value) {
        const y1 = (tag.y - CY.value) * cos - tag.z * sin + CY.value;
        const z1 = tag.z * cos + (tag.y - CY.value) * sin;
        tag.y = y1;
        tag.z = z1;
      }
    };

    const rotateY = (angleY: number) => {
      const cos = Math.cos(angleY);
      const sin = Math.sin(angleY);
      for (let tag of tags.value) {
        const x1 = (tag.x - CX.value) * cos - tag.z * sin + CX.value;
        const z1 = tag.z * cos + (tag.x - CX.value) * sin;
        tag.x = x1;
        tag.z = z1;
      }
    };

    const listener = (event: MouseEvent) => {
      const rect = (event.target as SVGElement).getBoundingClientRect();
      const x = event.clientX - rect.left - CX.value;
      const y = event.clientY - rect.top - CY.value;
      speedX.value = x * 0.0001 > 0
        ? Math.min(props.radius * 0.00002, x * 0.0001)
        : Math.max(-props.radius * 0.00002, x * 0.0001);
      speedY.value = y * 0.0001 > 0
        ? Math.min(props.radius * 0.00002, y * 0.0001)
        : Math.max(-props.radius * 0.00002, y * 0.0001);
    };

    const listener1 = () => {
      speedX.value = Math.PI / 1800;
      speedY.value = Math.PI / 1800;
    };

    const listener2 = () => {
      speedX.value = 0;
      speedY.value = 0;
    };

    const wordClicked = (text: string) => {
      console.log('词云标签点击:', text);
    };

    const style = (tag: Tag) => {
      return `fill:${tag.color}; cursor: pointer;`;
    };

    const calculation3DWord = (customRadius?: number) => {
      const newTags: Tag[] = [];
      const wordList = [
        { text: '焦虑', value: 85 }, { text: '平静', value: 82 }, { text: '抑郁', value: 78 },
        { text: '喜悦', value: 76 }, { text: '压力', value: 74 }, { text: '放松', value: 72 },
        { text: '愤怒', value: 70 }, { text: '恐惧', value: 68 }, { text: '满足', value: 66 },
        { text: '悲伤', value: 64 }, { text: '兴奋', value: 62 }, { text: '烦躁', value: 60 },
        { text: '开心', value: 58 }, { text: '孤独', value: 56 }, { text: '幸福', value: 54 },
        { text: '疲惫', value: 52 }, { text: '忧郁', value: 50 }, { text: '安心', value: 48 },
        { text: '自信', value: 46 }, { text: '沮丧', value: 45 }, { text: '感恩', value: 44 },
        { text: '困惑', value: 42 }, { text: '担忧', value: 41 }, { text: '乐观', value: 40 },
        { text: '紧张', value: 39 }, { text: '失望', value: 38 }, { text: '惊讶', value: 37 },
        { text: '失落', value: 36 }, { text: '自卑', value: 35 }, { text: '满意', value: 34 },
        { text: '厌倦', value: 33 }, { text: '冷漠', value: 32 }, { text: '激动', value: 31 },
        { text: '惊喜', value: 30 }, { text: '慌张', value: 29 }, { text: '宁静', value: 28 },
        { text: '希望', value: 27 }, { text: '信任', value: 26 }, { text: '害怕', value: 25 },
        { text: '暖心', value: 24 }, { text: '后悔', value: 23 }, { text: '思念', value: 22 },
        { text: '温暖', value: 21 }, { text: '感动', value: 20 }, { text: '挫折', value: 19 },
        { text: '感激', value: 18 }, { text: '好奇', value: 17 }, { text: '郁闷', value: 16 },
        { text: '坚强', value: 15 }, { text: '快乐', value: 14 }
      ];

      for (let i = 0; i < wordList.length; i++) {
        const tag: Tag = { text: wordList[i].text, x: 0, y: 0, z: 0, color: '' };
        const k = -1 + (2 * (i + 1) - 1) / wordList.length;
        const a = Math.acos(k);
        const b = a * Math.sqrt(wordList.length * Math.PI);
        const radius = customRadius || props.radius;

        if (!customRadius) {
          tag.x = CX.value + radius * Math.sin(a) * Math.cos(b);
          tag.y = CY.value + radius * Math.sin(a) * Math.sin(b);
          tag.z = radius * Math.cos(a);
        } else {
          tag.x = 150 * (radius / 120) + radius * Math.sin(a) * Math.cos(b);
          tag.y = 150 * (radius / 120) + radius * Math.sin(a) * Math.sin(b);
          tag.z = radius * Math.cos(a);
        }
        
        if (i < colorList.length) {
          tag.color = colorList[i];
        } else {
          tag.color = i % colorList.length === 0 ? colorList[0] : colorList[i % colorList.length];
        }
        newTags.push(tag);
      }
      tags.value = newTags;
    };

    const initWordCloud = () => {
      calculation3DWord();
      if (rotationTimer) clearInterval(rotationTimer);
      rotationTimer = window.setInterval(() => {
        rotateX(speedX.value);
        rotateY(speedY.value);
      }, 17);
    };

    const setTags = (newTags: string[] | Tag[]) => {
      if (newTags.length === 0) return;
      if (typeof newTags[0] === 'string') {
        tags.value = (newTags as string[]).map((text, index) => ({
          text, x: 0, y: 0, z: 0,
          color: colorList[index % colorList.length]
        }));
      } else {
        tags.value = newTags as Tag[];
      }
      calculation3DWord();
    };

    const handleResize = () => {
      const normalWidth = document.body.scrollWidth;
      if (normalWidth <= 1550) {
        CXNum.value = 2.7;
        CYNum.value = 1.75;
      } else {
        CXNum.value = 2.5;
        CYNum.value = 1.7;
      }
      calculation3DWord();
    };

    onMounted(() => {
      if (props.visible) initWordCloud();
      window.addEventListener('resize', handleResize, false);
    });

    watch(() => props.visible, (newVal) => {
      if (newVal) {
        initWordCloud();
      } else {
        if (rotationTimer) {
          clearInterval(rotationTimer);
          rotationTimer = null;
        }
      }
    });

    onBeforeUnmount(() => {
      if (rotationTimer) {
        clearInterval(rotationTimer);
        rotationTimer = null;
      }
      window.removeEventListener('resize', handleResize);
    });

    return {
      tags, CX, CY, close, listener, listener1, listener2,
      wordClicked, style, calculation3DWord, setTags,
      width: computed(() => props.width),
      height: computed(() => props.height)
    };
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
  background-color: rgba(45, 58, 56, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
  backdrop-filter: blur(5px);
}

.modal-container {
  width: 80%;
  max-width: 1000px;
  height: 90vh;
  background-color: rgba(255, 255, 255, 0.98);
  border-radius: 4px;
  overflow: hidden;
  box-shadow: 0 0 20px rgba(130, 160, 155, 0.2);
  border: 1px solid rgba(130, 160, 155, 0.4);
  display: flex;
  flex-direction: column;
  position: relative;
}

.modal-container::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 20px;
  height: 20px;
  border-top: 2px solid rgba(94, 139, 131, 0.8);
  border-left: 2px solid rgba(94, 139, 131, 0.8);
}

.modal-container::after {
  content: '';
  position: absolute;
  bottom: 0;
  right: 0;
  width: 20px;
  height: 20px;
  border-bottom: 2px solid rgba(94, 139, 131, 0.8);
  border-right: 2px solid rgba(94, 139, 131, 0.8);
}

.modal-header {
  padding: 10px 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid rgba(130, 160, 155, 0.3);
}

.modal-header h2 {
  color: #2d3a38;
  margin: 0;
  font-size: 1.3rem;
  text-shadow: none;
  font-weight: 600;
}

.close-btn {
  background: none;
  border: none;
  color: #5a8b82;
  font-size: 1.8rem;
  cursor: pointer;
  padding: 0;
  margin: 0;
  line-height: 1;
  width: 30px;
  height: 30px;
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 50%;
  transition: all 0.3s;
}

.close-btn:hover {
  background-color: rgba(130, 160, 155, 0.1);
  color: #2d3a38;
}

.modal-content {
  flex: 1;
  padding: 20px 0;
  overflow: hidden;
  display: flex;
  justify-content: center;
  align-items: center;
}

svg {
  margin: 0 auto;
}

text {
  transition: font-size 0.3s ease;
}

a:hover text {
  text-decoration: underline;
  filter: brightness(0.8); /* 在亮背景上悬停时轻微加深颜色 */
}
</style>