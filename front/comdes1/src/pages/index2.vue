<template>
  <div class="viewport">
    <div class="content-wrapper">
      <div class="column">
        <div class="overview panel">
          <div class="inner">
            <div class="item">
              <h4>16</h4>
              <span><i class="icon-dot" style="color: #4d7d75"></i>覆盖省份</span>
            </div>
            <div class="item">
              <h4>23</h4>
              <span><i class="icon-dot" style="color: #6acca3"></i>覆盖高校</span>
            </div>
            <div class="item">
              <h4>7772</h4>
              <span><i class="icon-dot" style="color: #6acca3"></i>测试人数</span>
            </div>
          </div>
          <div class="corner-br"></div>
        </div>

        <div class="monitor panel">
          <div class="inner">
            <div class="tabs">
              <a href="javascript:;" :class="{ active: activeTab === 0 }" @click="switchTab(0)">抑郁相关文章</a>
              <h2 class="institute-title">心闻智库</h2>
              <a href="javascript:;" :class="{ active: activeTab === 1 }" @click="switchTab(1)">焦虑相关文章</a>
            </div>
            <div class="content" v-show="activeTab === 0">
              <div class="head">
                <span class="col">文章标题</span>
                <span class="col">文章简介</span>
                <span class="col">发布日期</span>
              </div>
              <div class="marquee-view">
                <div class="marquee" ref="marquee1">
                  <div class="row" v-for="(item, index) in psychArticles" :key="'article'+index" @click="openArticle(item.url)">
                    <span class="col">{{ item.title }}</span>
                    <span class="col">{{ item.description }}</span>
                    <span class="col">{{ item.published }}</span>
                    <span class="icon-dot"></span>
                  </div>
                </div>
              </div>
            </div>
            <div class="content" v-show="activeTab === 1">
              <div class="head">
                <span class="col">文章标题</span>
                <span class="col">文章简介</span>
                <span class="col">发布日期</span>
              </div>
              <div class="marquee-view">
                <div class="marquee" ref="marquee2">
                  <div class="row" v-for="(item, index) in anxietyArticles" :key="'anxiety'+index" @click="openArticle(item.url)">
                    <span class="col">{{ item.title }}</span>
                    <span class="col">{{ item.description }}</span>
                    <span class="col">{{ item.published }}</span>
                    <span class="icon-dot"></span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="corner-br"></div>
        </div>

        <div class="point panel">
          <div class="inner">
            <h3>测试人群年龄分布</h3>
            <div class="chart">
              <div class="pie" ref="pie"></div>
              <div class="data">
                <div class="item" @mouseenter="highlightPie(0)" @mouseleave="resetPieHighlight()">
                  <span><i style="background-color: #5a8b82"></i>19-22岁 (40.44%)</span>
                </div>
                <div class="item" @mouseenter="highlightPie(1)" @mouseleave="resetPieHighlight()">
                  <span><i style="background-color: #5a8b82"></i>23-25岁 (37.53%)</span>
                </div>
                <div class="item" @mouseenter="highlightPie(2)" @mouseleave="resetPieHighlight()">
                  <span><i style="background-color: #6ba399"></i>25岁以上 (11.86%)</span>
                </div>
                <div class="item" @mouseenter="highlightPie(3)" @mouseleave="resetPieHighlight()">
                  <span><i style="background-color: #7eb8a8"></i>16-18岁 (6.54%)</span>
                </div>
                <div class="item" @mouseenter="highlightPie(4)" @mouseleave="resetPieHighlight()">
                  <span><i style="background-color: #8fb9a8"></i>16岁以下 (3.63%)</span>
                </div>
              </div>
            </div>
          </div>
          <div class="corner-br"></div>
        </div>
      </div>

      <div class="column">
        <div class="users panel">
          <div class="inner">
            <div class="title-wrapper">
              <h3 class="title">全国各省高校问卷调查统计均分</h3>
            </div>
            <div class="content">
              <div class="bar" ref="bar"></div>
            </div>
          </div>
          <div class="corner-br"></div>
        </div>

        <div class="sales panel">
          <div class="inner">
            <div class="caption">
              <h3>学生情感趋势</h3>
            </div>
            <div class="chart">
              <div class="label">单位:%</div>
              <div class="line" ref="line"></div>
            </div>
          </div>
          <div class="corner-br"></div>
        </div>
      </div>

      <div class="column">
        <div class="order panel">
          <div class="inner">
            <div class="data">
              <div class="item">
                <h4>{{ orderData.orders }}</h4>
                <span><i class="icon-dot" style="color: #ed3f35;"></i>全院测试人数</span>
              </div>
              <div class="item">
                <h4>{{ orderData.amount }}</h4>
                <span><i class="icon-dot" style="color: #eacf19;"></i>心理健康预警人数</span>
              </div>
            </div>
          </div>
          <div class="corner-br"></div>
        </div>

        <div class="wrap">
          <div class="channel panel">
            <div class="inner">
              <h3>负面情绪占比量</h3>
              <div class="chart">
                <div class="box">
                  <div class="gauge" ref="negativeEmotionGauge"></div>
                  <div class="label">15<small> %</small></div>
                </div>
                <div class="data">
                  <div class="item">
                    <h4>517</h4>
                    <span><i class="icon-dot" style="color: #ed3f35"></i>负面情绪人数</span>
                  </div>
                  <div class="item">
                    <h4>12%</h4>
                    <span><i class="icon-dot" style="color: #eacf19"></i>同比上升</span>
                  </div>
                </div>
              </div>
            </div>
            <div class="corner-br"></div>
          </div>

          <div class="quarter panel">
            <div class="inner">
              <h3>一季度心理改善进度</h3>
              <div class="chart">
                <div class="box">
                  <div class="gauge" ref="gauge"></div>
                  <div class="label">86<small> %</small></div>
                </div>
                <div class="data">
                  <div class="item">
                    <h4>321</h4>
                    <span><i class="icon-dot" style="color: #6acca3"></i>干预人数</span>
                  </div>
                  <div class="item">
                    <h4>15%</h4>
                    <span><i class="icon-dot" style="color: #ed3f35"></i>同比增长</span>
                  </div>
                </div>
              </div>
            </div>
            <div class="corner-br"></div>
          </div>
        </div>

        <div class="top panel">
          <div class="inner">
            <h3>常见心理状态词云</h3>
            <div class="chart">
              <div class="word-cloud" ref="wordCloud"></div>
            </div>
          </div>
          <div class="corner-br"></div>
        </div>
      </div>
    </div>
    <WordCloud3DModal 
      :visible="wordCloud3DModalVisible" 
      @close="closeWordCloud3DModal" 
    />
  </div>
</template>

<script lang="ts">
import { defineComponent, onMounted, ref, onUnmounted, nextTick } from 'vue';
import * as echartsV5 from 'echarts-v5'; 
import * as echarts from 'echarts'; // <--- 新增这一行，把 V4 版本引回来给词云用
import 'echarts-wordcloud';
import WordCloud3DModal from '@/components/WordCloud3DModal.vue'; 
import { type Article, ArticleType, type ProvinceScore } from '@/types/type.ts'; 
import { getProvinceScores, getArticles } from '@/api/api.ts'; 

export default defineComponent({
  name: 'DataVisualization',
  components: {
    WordCloud3DModal 
  },
  setup() {
    // Chart instances
    let pieChart: any = null;
    let barChart: any = null;
    let lineChart: any = null;
    let gaugeChart: any = null;
    let negativeEmotionGaugeChart: any = null;
    let wordCloudChart: any = null;
    
    // 添加3D词云模态框控制状态
    const wordCloud3DModalVisible = ref(false);
    
    // 关闭3D词云模态框
    const closeWordCloud3DModal = () => {
      wordCloud3DModalVisible.value = false;
    };

    // Monitor data
    const activeTab = ref(0);
    
    // 文章数据
    const psychArticles = ref<Article[]>([]);
    const anxietyArticles = ref<Article[]>([]);
    const loading = ref(false);
    const error = ref<string | null>(null);
    
    // 添加省份分数数据
    const provinceScores = ref<ProvinceScore[]>([]);
    
    // 获取文章数据
    const fetchArticles = async () => {
      loading.value = true;
      error.value = null;
      
      try {
        psychArticles.value = await getArticles(ArticleType.DEPRESSION);
        anxietyArticles.value = await getArticles(ArticleType.ANXIETY);
      } catch (err) {
        console.error('获取文章失败:', err);
        error.value = '获取文章数据失败，请稍后再试';
      } finally {
        loading.value = false;
      }
    };
    
    // 获取省份分数数据
    const fetchProvinceScores = async () => {
      try {
        const data = await getProvinceScores();
        provinceScores.value = data;
      } catch (err) {
        console.error('获取省份分数数据失败:', err);
      }
    };
    
    // 打开文章链接
    const openArticle = (url: string) => {
      window.open(url, '_blank');
    };

    // Order data
    const orderTimeRangeData = {
      day365: { orders: '2,670', amount: '151' }
    };
    const orderData = ref(orderTimeRangeData.day365);

    // 饼图高亮功能
    const highlightPie = (dataIndex: number) => {
      if (pieChart) {
        pieChart.dispatchAction({ type: 'highlight', seriesIndex: 0, dataIndex: dataIndex });
        pieChart.dispatchAction({ type: 'showTip', seriesIndex: 0, dataIndex: dataIndex });
      }
    };

    const resetPieHighlight = () => {
      if (pieChart) {
        pieChart.dispatchAction({ type: 'downplay', seriesIndex: 0 });
        pieChart.dispatchAction({ type: 'hideTip' });
      }
    };

    // Sales data
    const salesData = {
      year: [
        [24, 40, 101, 134, 90, 230, 210, 230, 120, 230, 210, 120],
        [40, 64, 191, 324, 290, 330, 310, 213, 180, 200, 180, 79]
      ]
    };

    // 动态数据DOM引用
    const marquee1 = ref<HTMLElement | null>(null);
    const marquee2 = ref<HTMLElement | null>(null);
    const pie = ref<HTMLElement | null>(null);
    const bar = ref<HTMLElement | null>(null);
    const line = ref<HTMLElement | null>(null);
    const gauge = ref<HTMLElement | null>(null);
    const negativeEmotionGauge = ref<HTMLElement | null>(null);
    const wordCloud = ref<HTMLElement | null>(null);

    // Methods
    function switchTab(index: number) {
      activeTab.value = index;
    }

    function setupMarquee(el: HTMLElement) {
      if (el) {
        const rows = Array.from(el.children);
        if (rows.length > 0) {
          rows.forEach(row => {
            el.appendChild(row.cloneNode(true));
          });
          el.classList.add('animate');
        }
      }
    }

    function initPieChart() {
      if (pie.value) {
        pieChart = echartsV5.init(pie.value);
        const option = {
          tooltip: {
            trigger: 'item',
            formatter: "{b}: {c}人 ({d}%)",
            confine: true,
            backgroundColor: 'rgba(255, 255, 255, 0.97)',
            borderColor: 'rgba(130, 160, 155, 0.5)',
            borderWidth: 1,
            padding: [5, 8],
            textStyle: { fontSize: 12, color: '#2d3a38' }
          },
          legend: { show: false },
          series: [{
            name: '年龄分布',
            type: 'pie',
            radius: ['40%', '70%'],
            center: ['50%', '50%'],
            avoidLabelOverlap: true,
            itemStyle: { borderRadius: 4, borderColor: '#dce5e3', borderWidth: 2 },
            label: { show: false },
            emphasis: { label: { show: false } },
            labelLine: { show: false },
            data: [
              { value: 167, name: '19-22岁', percent: '40.44%' },
              { value: 155, name: '23-25岁', percent: '37.53%' },
              { value: 49, name: '25岁以上', percent: '11.86%' },
              { value: 27, name: '16-18岁', percent: '6.54%' },
              { value: 15, name: '16岁以下', percent: '3.63%' }
            ]
          }],
          color: ['#5a8b82', '#6ba399', '#7eb8a8', '#8fb9a8', '#4d7d75']
        };
        pieChart.setOption(option);
      }
    }

    function initBarChart() {
      if (bar.value) {
        if (!bar.value.clientWidth || !bar.value.clientHeight) {
          setTimeout(initBarChart, 100);
          return;
        }
        if (barChart) barChart.dispose();
        
        barChart = echartsV5.init(bar.value);
        const provinceNames = provinceScores.value.map(item => item.provinceName);
        const provinceValues = provinceScores.value.map(item => item.averageScore);
        
        const minValue = Math.floor(Math.min(...provinceValues) * 0.9) || 60;
        const maxValue = Math.ceil(Math.max(...provinceValues) * 1.1) || 120;
        
        const option = {
          tooltip: {
            trigger: 'item',
            formatter: "{b}: {c}分",
            axisPointer: { type: 'shadow' }
          },
          grid: {
            left: '0',
            right: '4%',
            bottom: '5%',
            top: '15%',
            containLabel: true,
            show: true,
            borderColor: 'rgba(94, 139, 131, 0.3)'
          },
          xAxis: [{
            type: 'category',
            data: provinceNames,
            axisTick: { alignWithLabel: false, show: false },
            axisLabel: {
              color: '#5a8b82',
              fontSize: 10,
              interval: 0,
              rotate: 30,
              margin: 10
            },
            axisLine: { lineStyle: { color: 'rgba(94, 139, 131, 0.3)' } }
          }],
          yAxis: [{
            type: 'value',
            name: '均分',
            min: minValue,
            max: maxValue,
            axisTick: { alignWithLabel: false, show: false },
            axisLabel: { color: '#5a8b82', fontSize: 10 },
            splitLine: { lineStyle: { color: 'rgba(94, 139, 131, 0.1)' } },
          }],
          series: [{
            itemStyle: {
              color: new echartsV5.graphic.LinearGradient(0, 0, 0, 1, [
                { offset: 0, color: '#5a9086' },
                { offset: 1, color: '#4d7d75' }
              ]),
              borderRadius: [3, 3, 0, 0]
            },
            name: '高校问卷均分',
            type: 'bar',
            barWidth: '40%',
            data: provinceValues
          }]
        };
        try {
          barChart.setOption(option);
        } catch (error) {
          console.error('设置barChart出错:', error);
        }
      }
    }

    function initLineChart() {
      if (line.value) {
        lineChart = echartsV5.init(line.value);
        const option = {
          tooltip: {
            trigger: 'axis',
            textStyle: { fontSize: 10 }
          },
          xAxis: {
            type: 'category',
            data: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'],
            axisTick: { show: false },
            axisLabel: { color: '#5a8b82', fontSize: 10 },
            axisLine: { show: false },
            boundaryGap: false
          },
          yAxis: {
            type: 'value',
            axisTick: { show: false },
            axisLabel: { color: '#5a8b82', fontSize: 10, margin: 4 },
            axisLine: { show: false },
            splitLine: { lineStyle: { color: 'rgba(90, 139, 130, 0.1)' } },
            boundaryGap: false
          },
          legend: {
            textStyle: { color: '#5a8b82', fontSize: 10 },
            right: '5%',
            top: 0,
            itemWidth: 12,
            itemHeight: 8
          },
          grid: {
            show: true,
            top: '20%',
            left: '3%',
            right: '5%',
            bottom: '5%',
            borderColor: 'rgba(200, 212, 208, 0.55)',
            containLabel: true
          },
          series: [{
            name: '积极情绪指数',
            data: salesData.year[0],
            type: 'line',
            smooth: true,
            symbol: 'circle',
            symbolSize: 6,
            lineStyle: { width: 2 },
            itemStyle: { color: '#4d7d75' },
            areaStyle: {
              color: new echartsV5.graphic.LinearGradient(0, 0, 0, 1, [
                { offset: 0, color: 'rgba(77, 125, 117, 0.3)' },
                { offset: 1, color: 'rgba(77, 125, 117, 0.05)' }
              ])
            }
          }, {
            name: '负面情绪指数',
            data: salesData.year[1],
            type: 'line',
            smooth: true,
            symbol: 'circle',
            symbolSize: 6,
            lineStyle: { width: 2 },
            itemStyle: { color: '#ed3f35' }
          }]
        };
        lineChart.setOption(option);
      }
    }

    function initGaugeChart() {
      if (gauge.value) {
        gaugeChart = echartsV5.init(gauge.value);
        const option = {
          series: [{
            type: 'pie',
            radius: ['120%', '140%'],
            center: ['50%', '80%'],
            label: { show: false },
            startAngle: 180,
            hoverOffset: 0,
            data: [{
              value: 86,
              itemStyle: {
                color: {
                  type: 'linear', x: 0, y: 0, x2: 0, y2: 1,
                  colorStops: [{ offset: 0, color: '#7eb8a8' }, { offset: 1, color: '#5a9086' }]
                }
              }
            }, {
              value: 25,
              itemStyle: { color: '#e8f0ee' }
            }, {
              value: 100,
              itemStyle: { color: 'transparent' }
            }]
          }]
        };
        gaugeChart.setOption(option);
      }
    }

    function initNegativeEmotionGaugeChart() {
      if (negativeEmotionGauge.value) {
        negativeEmotionGaugeChart = echartsV5.init(negativeEmotionGauge.value);
        const option = {
          series: [{
            type: 'pie',
            radius: ['120%', '140%'],
            center: ['50%', '80%'],
            label: { show: false },
            startAngle: 180,
            hoverOffset: 0,
            data: [{
              value: 15,
              itemStyle: {
                color: {
                  type: 'linear', x: 0, y: 0, x2: 0, y2: 1,
                  colorStops: [{ offset: 0, color: '#ed3f35' }, { offset: 1, color: '#c20e0e' }]
                }
              }
            }, {
              value: 32,
              itemStyle: { color: '#e8f0ee' }
            }, {
              value: 100,
              itemStyle: { color: 'transparent' }
            }]
          }]
        };
        negativeEmotionGaugeChart.setOption(option);
      }
    }

    function initWordCloudChart() {
      if (wordCloud.value) {
        setTimeout(() => {
          if (wordCloudChart) wordCloudChart.dispose();
          if (wordCloud.value) {
            // 改回使用 echarts (v4) 初始化，而不是 echartsV5
            wordCloudChart = echarts.init(wordCloud.value); 
            
            const option = {
              tooltip: {
                show: true,
                backgroundColor: 'rgba(255, 255, 255, 0.97)',
                borderColor: 'rgba(130, 160, 155, 0.5)',
                borderWidth: 1,
                padding: [5, 8],
                textStyle: { fontSize: 12, color: '#2d3a38' },
                position: 'top',
                confine: true,
                z: 100
              },
              series: [{
                type: 'wordCloud',
                shape: 'rect',
                keepAspect: false,
                width: '90%',
                height: '80%',
                left: 'center',
                top: 'center',
                sizeRange: [10, 20],
                rotationRange: [0, 0],
                rotationStep: 0,
                gridSize: 8,
                drawOutOfBound: false,
                shrinkToFit: true,
                layoutAnimation: true,
                textStyle: {
                  fontFamily: 'Microsoft YaHei, sans-serif',
                  fontWeight: 'bold',
                  color: function () {
                    const colors = ['#5a8b82', '#6ba399', '#7eb8a8', '#4d7d75', '#8fb9a8'];
                    return colors[Math.floor(Math.random() * colors.length)];
                  }
                },
                data: [
                  { name: '抑郁症', value: 20 },
                  { name: '焦虑症', value: 18 },
                  { name: '强迫症', value: 16 },
                  { name: '睡眠障碍', value: 14 },
                  { name: '焦虑情绪', value: 13 },
                  { name: '强迫思想', value: 13 },
                  { name: '社交恐惧', value: 12 },
                  { name: '空间恐惧', value: 11 },
                  { name: '失眠', value: 10 },
                  { name: '多梦', value: 10 },
                  { name: '无力感', value: 9 },
                  { name: '自卑感', value: 9 }
                ]
              }]
            };
            
            wordCloudChart.setOption(option);
            
            wordCloudChart.on('click', () => {
              wordCloud3DModalVisible.value = true;
            });
            
            wordCloudChart.on('mouseover', () => {
              if (wordCloud.value) wordCloud.value.style.cursor = 'pointer';
            });
            
            wordCloudChart.on('mouseout', () => {
              if (wordCloud.value) wordCloud.value.style.cursor = 'default';
            });
          }
        }, 300);
      }
    }

    // 自适应重绘图表
    function resizeCharts() {
      if (pieChart) pieChart.resize();
      if (barChart) barChart.resize();
      if (lineChart) lineChart.resize();
      if (gaugeChart) gaugeChart.resize();
      if (negativeEmotionGaugeChart) negativeEmotionGaugeChart.resize();
      if (wordCloudChart) wordCloudChart.resize();
    }
    
    function setupFontSize() {
      let resizeTimeoutId: number | null = null;
      
      const setFont = () => {
        const html = document.documentElement;
        let width = html.clientWidth;
        if (width < 1024) width = 1024;
        if (width > 1920) width = 1920;
        const fontSize = width / 80 + 'px';
        html.style.fontSize = fontSize;
        
        if (resizeTimeoutId) clearTimeout(resizeTimeoutId);
        resizeTimeoutId = window.setTimeout(() => {
          resizeCharts();
        }, 100);
      };
      
      setFont();
      window.addEventListener('resize', setFont);
      
      return () => {
        window.removeEventListener('resize', setFont);
        if (resizeTimeoutId) clearTimeout(resizeTimeoutId);
      };
    }
    
    function setupResizeObserver() {
      if (!window.ResizeObserver) return;
      let observerTimeoutId: number | null = null;
      
      const chartContainers = [
        pie.value, bar.value, line.value, gauge.value, negativeEmotionGauge.value
      ].filter(Boolean);
      
      const observer = new ResizeObserver(() => {
        if (observerTimeoutId) clearTimeout(observerTimeoutId);
        observerTimeoutId = window.setTimeout(() => {
          resizeCharts();
        }, 200);
      });
      
      chartContainers.forEach(container => {
        if (container) observer.observe(container);
      });
      
      return () => {
        observer.disconnect();
        if (observerTimeoutId) clearTimeout(observerTimeoutId);
      };
    }
    
    onMounted(() => {
      const cleanup = () => {
        if (removeFontSizeListener) removeFontSizeListener();
        if (pieChart) pieChart.dispose();
        if (barChart) barChart.dispose();
        if (lineChart) lineChart.dispose();
        if (gaugeChart) gaugeChart.dispose();
        if (negativeEmotionGaugeChart) negativeEmotionGaugeChart.dispose();
      };
      
      const removeFontSizeListener = setupFontSize();
      
      if (marquee1.value) setupMarquee(marquee1.value);
      if (marquee2.value) setupMarquee(marquee2.value);

      initPieChart();
      initLineChart();
      initGaugeChart();
      initNegativeEmotionGaugeChart();
      initWordCloudChart();
      
      fetchProvinceScores().then(() => {  
        setTimeout(() => {
          initBarChart();
        }, 100);
      });
      
      const cleanupObserver = setupResizeObserver();
      
      onUnmounted(() => {
        cleanup();
        if (cleanupObserver) cleanupObserver();
      });
      
      fetchArticles();
    });

    return {
      activeTab,
      psychArticles,
      anxietyArticles,
      orderData,
      marquee1,
      marquee2,
      pie,
      bar,
      line,
      gauge,
      negativeEmotionGauge,
      wordCloud,
      wordCloud3DModalVisible,
      closeWordCloud3DModal,
      openArticle,
      switchTab,
      highlightPie,
      resetPieHighlight
    };
  }
});
</script>

<style scoped>
/* 全局鼠标样式设置 */
h1, h2, h3, h4, h5, h6, 
.item span, .item h4, 
.head, .head .col, 
.row .col, .data, 
.label, .caption h3, 
.chart, .inner, .icon-dot, small {
  cursor: default;
  user-select: none;
}

button, a, .tabs a, .filter a, .caption a {
  cursor: pointer;
}

button:disabled {
  cursor: not-allowed;
}

.viewport {
  width: 100%;
  height: 100%;
  min-height: 100vh;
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

:deep(body), :deep(html) {
  background-color: #f6f8f7 !important;
  color: #2d3a38;
  margin: 0;
  padding: 0;
  width: 100%;
  height: 100%;
  overflow: hidden;
}

* { margin: 0; padding: 0; font-weight: 400; }
ul { list-style: none; }
a {
  text-decoration: none;
  font-family: 'Microsoft YaHei', 'Segoe UI', Tahoma, Geneva, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

.content-wrapper {
  display: flex;
  justify-content: space-between;
  width: 100%;
  height: calc(100vh - 5.5rem);
  padding: 0 2rem 0.5rem;
  box-sizing: border-box;
  margin-top: 1.5rem;
}

/* --- 新版三列弹性布局分配 --- */
.column {
  position: relative;
  padding: 0.3rem;
  box-sizing: border-box;
  min-width: 0;
  height: 100% !important;
  overflow-y: auto;
  align-self: stretch;
  display: flex !important;
  flex-direction: column !important;
}

.column + .column { margin-left: 0.25rem !important; }

/* 左列 (占用 27.5%) */
.column:nth-child(1) {
  flex: 1 0 27.5% !important;
  width: 27.5% !important;
  max-width: 27.5% !important;
}

/* 中列 (宽屏，占用 45%) */
.column:nth-child(2) {
  flex: 1 0 45% !important;
  width: 45% !important;
  max-width: 45% !important;
  margin: 0 0.25rem !important;
  contain: layout size;
  will-change: transform;
  transform: translateZ(0);
}

/* 右列 (占用 27.5%) */
.column:nth-child(3) {
  flex: 1 0 27.5% !important;
  width: 27.5% !important;
  max-width: 27.5% !important;
}

.column > *:last-child { margin-bottom: 0 !important; }

/* Panel 基础样式 */
.panel {
  box-sizing: border-box;
  border: 1px solid rgba(130, 160, 155, 0.28);
  position: relative;
  margin-bottom: 0.8rem;
  background-color: rgba(255, 255, 255, 0.98);
  box-shadow: 0 0 10px rgba(130, 160, 155, 0.3) inset, 0 0 20px rgba(130, 160, 155, 0.2);
  width: 100% !important;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  transition: box-shadow 0.3s ease;
}

.panel:hover {
  box-shadow: 0 0 10px rgba(130, 160, 155, 0.4) inset, 0 0 25px rgba(130, 160, 155, 0.3);
}

.panel::before {
  content: ''; position: absolute; top: 0; left: 0; right: 0; bottom: 0;
  border: 1px solid rgba(130, 160, 155, 0.4); pointer-events: none; z-index: 1;
}

.panel::after {
  content: ''; position: absolute; top: 0; left: 0; width: 0.8rem; height: 0.8rem;
  border-top: 2px solid rgba(94, 139, 131, 0.8); border-left: 2px solid rgba(94, 139, 131, 0.8);
  pointer-events: none; z-index: 1;
}

.panel .corner-br {
  position: absolute; bottom: 0; right: 0; width: 0.8rem; height: 0.8rem;
  border-bottom: 2px solid rgba(94, 139, 131, 0.8); border-right: 2px solid rgba(94, 139, 131, 0.8);
  pointer-events: none; z-index: 1;
}

.panel .inner {
  position: relative; padding: 0.7rem; width: 100%; box-sizing: border-box;
  flex: 1; display: flex; flex-direction: column; z-index: 2;
}

.panel h3, .panel h4, .panel span {
  white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
}

/* 左列面板分配 */
.overview { flex: 1.5 !important; min-height: 3rem; max-height: 4rem; padding: 0; }
.overview .inner { display: flex; flex-direction: row; justify-content: space-between; padding: 0.5rem 1rem; }
.overview .item { display: flex; flex-direction: column; align-items: center; justify-content: center; width: 23%; }
.overview h4 { font-size: 1rem; color: #2d3a38; margin-bottom: 0.1rem; }
.overview span { font-size: 0.55rem; color: #5a8b82; }
.overview .icon-dot { margin-right: 0.2rem; }

.monitor { flex: 5 !important; min-height: 8rem; }
.monitor .tabs { display: flex; justify-content: space-between; align-items: center; position: relative; margin-bottom: 0.5rem; }
.monitor .tabs .institute-title { font-size: 0.9rem; color: #4d7d75; font-weight: 700; position: absolute; left: 50%; transform: translateX(-50%); letter-spacing: 0.05rem; }
.monitor .tabs a { font-size: 0.65rem; color: #4a6862; width: 6rem; text-align: center; font-weight: 500; }
.monitor .tabs a.active { color: #3d6b63; font-weight: 600; }
.monitor .content { flex: 1; position: relative; overflow: hidden; }
.monitor .head { display: flex; justify-content: space-between; background-color: rgba(106, 158, 148, 0.08); padding: 0.4rem 0.8rem; color: #5f8179; font-size: 0.6rem; }
.monitor .marquee-view { position: absolute; top: 1.65rem; bottom: 0; left: 0; right: 0; overflow: hidden; }
.monitor .row { display: flex; justify-content: space-between; padding: 0.4rem 0.8rem; color: #5f8179; font-size: 0.6rem; position: relative; }
.monitor .col:first-child { width: 3.5rem; }
.monitor .col:nth-child(2) { width: 6rem; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.monitor .col:nth-child(3) { width: 3rem; }
.monitor .row .icon-dot { position: absolute; left: 0.45rem; top: 0.6rem; }
.monitor .row:hover { background-color: rgba(255, 255, 255, 0.1); color: #5f8179; cursor: pointer; }
.monitor .marquee.animate { animation: marquee 15s linear infinite; }
@keyframes marquee { to { transform: translateY(-50%); } }

.point { flex: 3.5 !important; min-height: 6rem; }
.point h3 { text-align: center; margin-bottom: 0.5rem; font-size: 0.8rem; }
.point .chart { display: flex; flex-direction: row; justify-content: space-between; align-items: center; flex: 1; min-height: 0; }
.point .pie { width: 50%; height: 100%; }
.point .data { display: flex; flex-direction: column; justify-content: space-around; width: 45%; height: 100%; }
.point .data .item { margin-bottom: 0.3rem; }
.point span { display: flex; align-items: center; color: #5a8b82; font-size: 0.65rem; }
.point span i { display: inline-block; width: 0.8rem; height: 0.8rem; border-radius: 50%; margin-right: 0.3rem; }

/* 中列面板分配 (图表区) */
.users { flex: 1 !important; min-height: 0; }
.users .title-wrapper { text-align: center; margin-bottom: 0.6rem; padding-bottom: 0.3rem; }
.users .title { color: #2d3a38; font-size: 1.1rem; font-weight: 600; }
.users .content { flex: 1; position: relative; width: 100%; height: 100%; }
.users .bar { position: absolute; top: 0; left: 0; width: 100%; height: 100%; }

.sales { flex: 1 !important; min-height: 0; margin-bottom: 0 !important; }
.sales .caption { display: flex; align-items: center; margin-bottom: 0.2rem; }
.sales h3 { font-size: 0.8rem; padding-right: 0.5rem; border-right: 2px solid #4d7d75; margin-right: 0.3rem; }
.sales .chart { flex: 1; position: relative; padding-top: 0.6rem; display: flex; flex-direction: column; justify-content: center; }
.sales .label { position: absolute; left: 0.4rem; top: 0; color: #5a8b82; font-size: 0.5rem; background-color: rgba(240, 244, 243, 0.96); padding: 0.03rem 0.15rem; border-radius: 2px; z-index: 1; }
.sales .line { flex: 1; width: 100%; }

/* 右列面板分配 */
.order { flex: 1 !important; min-height: 0; max-height: 5.5rem; padding: 0; }
.order .inner { padding: 0.8rem; justify-content: center; }
.order .data { display: flex; justify-content: space-around; align-items: center; height: 100%; }
.order .data .item { text-align: center; }
.order h4 { font-size: 1.2rem; color: #2d3a38; margin-bottom: 0.3rem; }
.order span { color: #5a8b82; font-size: 0.7rem; }

.wrap { flex: 1.5 !important; display: flex; margin-bottom: 0.8rem; min-height: 9rem; }
.wrap .channel, .wrap .quarter { flex: 1; display: flex; flex-direction: column; }
.wrap .channel { margin-right: 0.25rem; background-color: rgba(236, 242, 240, 0.92); }
.wrap .quarter { margin-left: 0.25rem; background-color: rgba(236, 242, 240, 0.92); }
.wrap h3 { font-size: 0.7rem; color: #2d3a38; margin-bottom: 0.5rem; }
.wrap .chart { flex: 1; display: flex; flex-direction: column; }
.wrap .box { position: relative; height: 55%; display: flex; justify-content: center; align-items: center; margin-bottom: 0.5rem; }
.wrap .label { position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); color: #2d3a38; font-size: 1rem; z-index: 2; }
.wrap .gauge { width: 100%; height: 100%; }
.wrap .data { height: 45%; display: flex; justify-content: space-between; align-items: center; }
.wrap .data .item { width: 48%; display: flex; flex-direction: column; align-items: center; justify-content: center; }
.wrap h4 { color: #2d3a38; font-size: 0.9rem; margin-bottom: 0.3rem; }
.wrap span { display: flex; align-items: center; color: #5a8b82; font-size: 0.6rem; }
.wrap span i { margin-right: 0.2rem; font-size: 0.7rem; }

/* 修复词云面板高度塌陷问题 */
.top { 
  flex: 2 !important; 
  min-height: 12rem; /* 增加一个保底高度 */
  padding: 0; 
  margin: 0; 
  display: flex; 
  flex-direction: column; 
}

.top .inner { 
  padding: 0; 
  display: flex;
  flex-direction: column;
  height: 100%; 
}

.top h3 { 
  text-align: center; 
  font-size: 0.7rem; 
  background-color: rgba(249, 251, 250, 1); 
  padding: 0.3rem 0; 
  flex-shrink: 0; 
  margin: 0;
}

.top .chart { 
  flex: 1; 
  width: 100%; 
  height: 100%;
  min-height: 150px; /* 强制确保 ECharts 渲染时高度不为 0 */
  padding: 0.3rem; 
  display: flex;
  justify-content: center;
  align-items: center;
  box-sizing: border-box;
}

.top .word-cloud { 
  width: 100%; 
  height: 100%; 
}

/* 图表通用颜色及提示窗配置 */
:deep(.echarts-tooltip) {
  background: rgba(255, 255, 255, 0.98) !important;
  border: 1px solid rgba(130, 160, 155, 0.3) !important;
  color: #2d3a38 !important;
}

:deep(.echarts) text { fill: rgba(45, 58, 56, 0.85) !important; }

/* 响应式调整 */
@media screen and (max-width: 1600px) {
  .panel h3 { font-size: 0.7rem; }
  .panel h4 { font-size: 0.9rem; }
  .panel span { font-size: 0.6rem; }
  .monitor .tabs a { font-size: 0.6rem; padding: 0 0.6rem; }
  .users .title { font-size: 0.8rem; }
}

@media screen and (max-width: 1400px) {
  .content-wrapper { flex-direction: row !important; height: calc(100vh - 4rem) !important; }
  .column { width: 33.333% !important; max-width: 33.333% !important; padding: 0.2rem !important; }
}

.column::-webkit-scrollbar { width: 4px; }
.column::-webkit-scrollbar-track { background: rgba(0, 0, 0, 0.1); }
.column::-webkit-scrollbar-thumb { background: rgba(130, 160, 155, 0.3); border-radius: 2px; }
.column::-webkit-scrollbar-thumb:hover { background: rgba(130, 160, 155, 0.5); }
</style>