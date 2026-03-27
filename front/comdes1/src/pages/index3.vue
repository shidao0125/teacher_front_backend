<template>
  <div class="viewport">
    <div class="content-wrapper">
      <!-- 左侧表格区域 (5/8) -->
      <div class="left-section">
        <div class="table-panel panel">
          <div class="inner">
            <div class="query-area">
              <h3><span class="icon-search"></span> 数据查询</h3>
              <div class="search-bar">
                <input type="text" placeholder="请输入关键词" v-model="searchKeyword" />
                <button @click="handleSearch" :disabled="isLoading">查询</button>
                <button @click="resetSearch" :disabled="isLoading">重置</button>
              </div>
            </div>
            <div class="table-container">
              <div class="table-header">
                <span class="col">学号</span>
                <span class="col">姓名</span>
                <span class="col">住址</span>
                <span class="col">心理状态</span>
                <span class="col">操作</span>
              </div>
              <div class="table-body">
                <div v-if="isLoading" class="loading-container">
                  <div class="loading-spinner"></div>
                  <span>加载中...</span>
                </div>
                <div v-else-if="displayedData.length > 0">
                  <div class="table-row" v-for="(item, index) in displayedData" :key="index">
                    <span class="col">{{ item.studentId }}</span>
                    <span class="col">{{ item.name }}</span>
                    <span class="col">{{ item.address }}</span>
                    <span class="col" :class="'status-' + getStatusFromScore(item.sdsScore)">{{ getStatusText(getStatusFromScore(item.sdsScore)) }}</span>
                    <span class="col">
                      <button class="ai-button" @click="sendToAI(item)">AI分析</button>
                     <button class="ai-button" @click="showDetails(item.studentId)">详情{{item.studentId}}</button>-->
                    </span>
                  </div>
                </div>
                <div v-else class="no-data">暂无数据</div>
              </div>
            </div>
            <div class="pagination">
              <span>共 {{ totalCount }} 条</span>
              <button @click="prevPage" :disabled="currentPage === 1 || isLoading">上一页</button>
              <span class="page-info">{{ currentPage }}/{{ totalPages }}</span>
              <button @click="nextPage" :disabled="currentPage === totalPages || isLoading">下一页</button>
            </div>
          </div>
          <div class="corner-br"></div>
        </div>
      </div>

      <!-- 右侧图表区域 (3/8) -->
      <div class="right-section">
        <!-- 上部折线图 -->
        <div class="line-chart panel">
          <div class="inner">
            <div class="caption">
              <h3>各年级心理测试分数趋势</h3>
            </div>
            <div class="chart">
              <div class="line" ref="lineChart"></div>
            </div>
          </div>
          <div class="corner-br"></div>
        </div>

        <!-- 下部饼图 -->
        <div class="pie-chart panel">
          <div class="inner">
            <h3>心理健康状态分布</h3>
            <div class="chart">
              <div class="pie" ref="pieChart"></div>
              <div class="data">
                <div class="item" v-for="(item, index) in pieChartSummary" :key="index">
                  <h4>
                    <span class="color-dot" :style="{ backgroundColor: item.color }"></span>
                    {{ item.value }}
                  </h4>
                  <span>{{ item.name }}</span>
                </div>
              </div>
            </div>
          </div>
          <div class="corner-br"></div>
        </div>
      </div>
    </div>

    <!-- 确认跳转到AI页面的弹窗 -->
    <ConfirmModal
      :visible="showModal"
      :title="modalTitle"
      :message="modalMessage"
      :confirmButtonText="modalConfirmText"
      @confirm="confirmNavigation"
      @cancel="cancelNavigation"
    />
  </div>
</template>

<script lang="ts">
import { defineComponent, ref, onMounted, computed, watch, onUnmounted, nextTick } from 'vue';
import * as echarts from 'echarts';
import { useRouter } from 'vue-router';
import { useTeacherStore } from '../stores/TeacherStore';
import { getStudents, getGradeScores, getPsychStatusCounts } from '../api/api';
import ConfirmModal from '../components/ConfirmModal.vue';
import type { Student, GradeScore, PsychStatusCount } from '@/types/type';

export default defineComponent({
  name: 'DataVisualization3',
  components: {
    ConfirmModal
  },
  setup() {
    // 获取路由实例
    const router = useRouter();
    // 获取TeacherStore实例
    const teacherStore = useTeacherStore();

    // Chart instances
    let lineChart: any = null;
    let pieChart: any = null;

    // 搜索和分页
    const searchKeyword = ref('');
    const currentPage = ref(1);
    const pageSize = ref(10);
    const totalCount = ref(0);
    const isLoading = ref(false);

    // 学生数据
    const tableData = ref<any[]>([]);

    // 年级分数数据
    const gradeScoreData = ref<GradeScore[]>([]);

    // 心理状态分布数据
    const psychStatusData = ref<PsychStatusCount>({
      offline: 0,
      normal: 0,
      warning: 0,
      moderate: 0,
      error: 0
    });

    // 获取年级分数数据
    const fetchGradeScores = async () => {
      try {
        const result = await getGradeScores();
        gradeScoreData.value = result;
        // 更新折线图
        if (lineChart) {
          updateLineChart();
        }
      } catch (error) {
        console.error('获取年级分数数据失败:', error);
      }
    };

    // 获取心理状态分布数据
    const fetchPsychStatusCounts = async () => {
      try {
        const result = await getPsychStatusCounts();
        psychStatusData.value = result;
        // 更新饼图
        if (pieChart) {
          updatePieChart();
        }
      } catch (error) {
        console.error('获取心理状态分布数据失败:', error);
      }
    };

    // 获取学生数据的函数
    const fetchStudents = async () => {
      isLoading.value = true;
      try {
        const result = await getStudents(
          {
            pageNum: currentPage.value,
            pageSize: pageSize.value,
            id: 0  // Default id value, adjust if needed
          },
          searchKeyword.value || ''
        );

        console.log('API返回数据结构:', result);

        // 处理返回的是数组的情况
        if (Array.isArray(result)) {
          tableData.value = result;
          totalCount.value = result.length;
          // 不需要处理分页，因为所有数据都已返回
        }
        // 处理返回的是对象且包含data数组的情况
        else if (result && Array.isArray(result.data)) {
          tableData.value = result.data;
          totalCount.value = result.total || 0;

          // 确保当前页码有效
          if (currentPage.value > result.totalPages && result.totalPages > 0) {
            currentPage.value = result.totalPages;
            // 重新获取数据
            fetchStudents();
            return;
          }
        } else {
          console.error('返回的数据结构不正确:', result);
          tableData.value = [];
          totalCount.value = 0;
        }
      } catch (error) {
        console.error('获取学生数据失败:', error);
        tableData.value = [];
        totalCount.value = 0;
      } finally {
        isLoading.value = false;
      }
    };

    // 饼图数据 - 基于后端获取的心理健康状态分布数据
    const getPieChartData = computed(() => {
      return [
        { value: psychStatusData.value.normal, name: '健康', color: '#6acca3' },
        { value: psychStatusData.value.warning, name: '轻度问题', color: '#eacf19' },
        { value: psychStatusData.value.moderate, name: '中度问题', color: '#ff8c00' },
        { value: psychStatusData.value.error, name: '严重问题', color: '#ed3f35' },
        { value: psychStatusData.value.offline, name: '待评估', color: '#5a8b82' }
      ];
    });

    // 饼图摘要数据
    const pieChartSummary = computed(() => {
      const data = getPieChartData.value;
      return data.map(item => ({
        name: item.name,
        value: item.value.toString(),
        color: item.color
      }));
    });

    // 折线图数据 - 从后端获取的年级分数数据
    const getLineChartData = computed(() => {
      // 如果没有数据，返回空对象
      if (!gradeScoreData.value || gradeScoreData.value.length === 0) {
        return {
          grades: ['2021', '2022', '2023', '2024'],
          testTimes: [1, 2, 3, 4, 5],
          series: [[], [], [], []]
        };
      }

      // 从数据中提取年级列表（无重复）并排序
      const grades = [...new Set(gradeScoreData.value.map(item => item.grade))].sort();

      // 从数据中提取测试次数列表（无重复）并排序
      const testTimes = [...new Set(gradeScoreData.value.map(item => item.time))].sort((a, b) => a - b);

      // 为每个年级创建一个数据系列
      const series = grades.map(grade => {
        // 筛选出当前年级的数据
        const gradeData = gradeScoreData.value.filter(item => item.grade === grade);

        // 按测试次数排序并提取分数
        return testTimes.map(time => {
          const match = gradeData.find(item => item.time === time);
          return match ? match.score : 0;
        });
      });

      return {
        grades,
        testTimes,
        series
      };
    });

    // 计算总页数
    const totalPages = computed(() => {
      return Math.ceil(totalCount.value / pageSize.value);
    });

    // 计算当前显示的数据 - 服务端分页时不需要本地切片
    const displayedData = computed(() => {
      return tableData.value;
    });

    // 根据SDS分数获取状态
    const getStatusFromScore = (score: number) => {
      if (score === 0) return 'offline';
      if (score <= 40) return 'normal';      // 正常评分标准：40分及以下为健康
      if (score <= 60) return 'warning';     // 轻度问题：41-60分
      if (score <= 80) return 'moderate';    // 中度问题：61-80分
      return 'error';                         // 严重问题：80分以上
    };

    // 状态转换函数
    const getStatusText = (status: string) => {
      const statusMap: Record<string, string> = {
        'normal': '健康',
        'warning': '轻度问题',
        'moderate': '中度问题',
        'error': '严重问题',
        'offline': '待评估'
      };
      return statusMap[status] || status;
    };

    // 搜索处理
    const handleSearch = () => {
      currentPage.value = 1;
      fetchStudents();
    };

    // 重置搜索
    const resetSearch = () => {
      searchKeyword.value = '';
      currentPage.value = 1;
      fetchStudents();
    };

    // 分页控制
    const nextPage = () => {
      if (currentPage.value < totalPages.value) {
        currentPage.value++;
        fetchStudents();
      }
    };

    const prevPage = () => {
      if (currentPage.value > 1) {
        currentPage.value--;
        fetchStudents();
      }
    };

    // Modal相关状态
    const showModal = ref(false);
    const modalTitle = ref('');
    const modalMessage = ref('');
    const modalConfirmText = ref('');
    const currentTestData = ref<any>(null);

    // 发送数据到AI助手
    const sendToAI = (item: any) => {
      console.log('发送到AI助手的数据:', item);

      // 将学生的状态基于SDS分数计算
      const status = getStatusFromScore(item.sdsScore);

      // 构建发送到Store的数据，按照心理评估报告模板格式化
      const testData = {
        id: item.studentId.toString(),
        name: item.name,
        location: item.address,
        status: status,
        sdsScore: item.sdsScore,
        tags: item.tags || [],
        // 添加心理评估报告模板所需字段
        assessment: {
          individualIdentification: {
            name: item.name,
            studentId: item.studentId,
            location: item.address,
            assessmentDate: new Date().toLocaleDateString()
          },
          coreIndicators: {
            psychologicalStatus: status,
            sdsScore: item.sdsScore,
            riskLevel: status === 'normal' ? '低风险' :
                      status === 'warning' ? '中风险' :
                      status === 'error' ? '高风险' : '待评估'
          },
          inDepthAnalysis: {
            emotionalState: item.tags?.includes('情绪') ? '需要关注' : '正常',
            behavioralPatterns: item.tags?.includes('行为') ? '需要关注' : '正常',
            socialAdaptation: item.tags?.includes('社交') ? '需要关注' : '正常',
            cognitiveFunction: item.tags?.includes('认知') ? '需要关注' : '正常'
          }
        }
      };

      // 将当前数据存储到TeacherStore
      teacherStore.setSelectedTestData(testData);

      // 显示确认弹窗
      currentTestData.value = testData;
      modalTitle.value = 'AI分析确认';
      modalMessage.value = `已获取"${item.name}"的心理评估数据，是否跳转到AI助手页面进行分析？`;
      modalConfirmText.value = '跳转';
      showModal.value = true;
    };

    //导航到详情页面
    const showDetails = (item: number) => {
      console.log('导航到详情页面:', item);
      // 执行路由跳转
      router.push({
        name: 'StudentProfile',
        params: { id: item}
      });

    }

    const confirmNavigation = () => {
      showModal.value = false;
      // 执行路由跳转
      router.push('/ai');
    };

    // 取消导航
    const cancelNavigation = () => {
      showModal.value = false;
      // 清除Teacher Store中的数据
      teacherStore.clearData();
      currentTestData.value = null;
    };

    // 更新折线图数据
    const updateLineChart = () => {
      if (!lineChart) {
        console.warn('线形图实例不存在，无法更新数据');
        return;
      }

      try {
        const { grades, testTimes, series } = getLineChartData.value;

        // 创建x轴标签：第1次测试，第2次测试...
        const xAxisData = testTimes.map(time => `第${time}次测试`);

        const option = {
          tooltip: {
            trigger: 'axis',
            textStyle: {
              fontSize: 9
            }
          },
          legend: {
            data: grades.map(grade => `${grade}级`),
            textStyle: {
              color: '#5a8b82',
              fontSize: 9
            },
            right: '5%',
            top: 0,
            itemWidth: 10,
            itemHeight: 6
          },
          grid: {
            show: true,
            top: '15%',
            left: '8%',
            right: '3%',
            bottom: '3%',
            borderColor: 'rgba(200, 212, 208, 0.55)',
            containLabel: true
          },
          xAxis: {
            type: 'category',
            data: xAxisData,
            axisTick: {
              show: false
            },
            axisLabel: {
              color: '#5a8b82',
              fontSize: 9
            },
            axisLine: {
              show: false
            },
            boundaryGap: false
          },
          yAxis: {
            type: 'value',
            name: '测试分数',
            nameTextStyle: {
              color: '#5a8b82',
              fontSize: 9,
              padding: [0, 0, 0, 10],
              align: 'left'
            },
            axisTick: {
              show: false
            },
            axisLabel: {
              color: '#5a8b82',
              fontSize: 9,
              margin: 8
            },
            axisLine: {
              show: false
            },
            splitLine: {
              lineStyle: {
                color: 'rgba(90, 139, 130, 0.1)'
              }
            },
            boundaryGap: false
          },
          series: grades.map((grade, index) => ({
            name: `${grade}级`,
            type: 'line',
            data: series[index],
            smooth: true,
            symbol: 'circle',
            symbolSize: 4,
            lineStyle: {
              width: 1.5
            },
            itemStyle: {
              // 使用不同的颜色
              color: ['#4d7d75', '#ed3f35', '#eacf19', '#5a8b82'][index % 4]
            }
          }))
        };

        lineChart.setOption(option);
        console.log('线形图数据更新成功');
      } catch (error: any) {
        console.error('更新线形图数据时出错:', error);
      }
    };

    // 初始化折线图
    const initLineChart = () => {
      // 确保DOM已渲染
      nextTick(() => {
        try {
          const lineChartElement = document.querySelector('.line') as HTMLElement;
          if (lineChartElement) {
            // 如果已经初始化过，先销毁实例
            if (lineChart) {
              lineChart.dispose();
            }
            // 重新创建实例
            lineChart = echarts.init(lineChartElement);
            updateLineChart();
            console.log('线形图初始化成功');
          } else {
            console.error('找不到线形图容器元素');
          }
        } catch (error: any) {
          console.error('初始化线形图时出错:', error);
        }
      });
    };

    // 初始化饼图
    const initPieChart = () => {
      // 确保DOM已渲染
      nextTick(() => {
        try {
          const pieChartElement = document.querySelector('.pie') as HTMLElement;
          if (pieChartElement) {
            // 如果已经初始化过，先销毁实例
            if (pieChart) {
              pieChart.dispose();
            }
            // 重新创建实例
            pieChart = echarts.init(pieChartElement);
            // 使用updatePieChart来设置图表数据
            updatePieChart();
            console.log('饼图初始化成功');
          } else {
            console.error('找不到饼图容器元素');
          }
        } catch (error: any) {
          console.error('初始化饼图时出错:', error);
        }
      });
    };

    // 更新饼图数据
    const updatePieChart = () => {
      if (!pieChart) {
        console.warn('饼图实例不存在，无法更新数据');
        return;
      }

      try {
        const option = {
          tooltip: {
            trigger: 'item',
            formatter: "{a} <br/>{b} : {c} ({d}%)"
          },
          legend: {
            show: false // 隐藏图例，由右侧自定义数据区域显示
          },
          series: [
            {
              name: '心理健康状态',
              type: 'pie',
              radius: ['60%', '100%'], // 增大饼图半径
              center: ['60%', '50%'], // 保持中心点不变
              data: getPieChartData.value,
              label: {
                show: false // 隐藏标签，避免文字溢出
              },
              labelLine: {
                show: false // 隐藏标签线
              },
              itemStyle: {
                borderColor: '#e2eae8',
                borderWidth: 1
              }
            }
          ],
          color: ['#6acca3', '#eacf19', '#ff8c00', '#ed3f35', '#5a8b82']
        };

        pieChart.setOption(option);
        console.log('饼图数据更新成功');
      } catch (error) {
        console.error('更新饼图数据时出错:', error);
      }
    };

    // 监听表格数据变化，更新饼图
    watch(tableData, () => {
      if (pieChart) {
        updatePieChart();
      }
    });

    // 监听心理状态数据变化，更新饼图
    watch(psychStatusData, () => {
      if (pieChart) {
        updatePieChart();
      }
    });

    // 动态调整字体大小
    const setupFontSize = () => {
      const setFont = () => {
        const html = document.documentElement;
        let width = html.clientWidth;
        if (width < 1024) width = 1024;
        if (width > 1920) width = 1920;
        const fontSize = width / 80 + 'px';
        html.style.fontSize = fontSize;

        // 调整图表尺寸
        if (lineChart) lineChart.resize();
        if (pieChart) pieChart.resize();
      };

      setFont();
      window.addEventListener('resize', setFont);

      return () => {
        window.removeEventListener('resize', setFont);
      };
    };

    // 初始化所有图表
    const initCharts = () => {
      const initAndRetry = () => {
        // 先初始化图表
        initLineChart();
        initPieChart();

        // 设置一个定时器，300ms后检查图表是否已成功初始化
        const timer = setTimeout(() => {
          if (!lineChart || !pieChart) {
            console.log('图表未成功初始化，正在重试...');
            initLineChart();
            initPieChart();
          }
        }, 300);

        return timer;
      };

      const timer = initAndRetry();

      return () => {
        clearTimeout(timer);
      };
    };

    onMounted(() => {
      // 加载学生数据
      fetchStudents();

      // 加载年级分数数据
      fetchGradeScores();

      // 加载心理状态分布数据
      fetchPsychStatusCounts();

      // 使用nextTick确保DOM已渲染完成
      nextTick(() => {
        // 添加一个小延迟以确保DOM完全渲染并且布局已计算
        setTimeout(() => {
          const clearTimer = initCharts();
          const removeFontSizeListener = setupFontSize();

          onUnmounted(() => {
            if (lineChart) lineChart.dispose();
            if (pieChart) pieChart.dispose();
            removeFontSizeListener();
            clearTimer();
          });
        }, 200);
      });
    });

    return {
      searchKeyword,
      currentPage,
      pageSize,
      totalPages,
      totalCount,
      displayedData,
      pieChartSummary,
      isLoading,
      handleSearch,
      resetSearch,
      nextPage,
      prevPage,
      getStatusText,
      getStatusFromScore,
      updatePieChart,
      sendToAI,
      showModal,
      modalTitle,
      modalMessage,
      modalConfirmText,
      confirmNavigation,
      cancelNavigation,
      psychStatusData,
      showDetails,
    };
  }
});
</script>

<style scoped>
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

/* 全局鼠标样式设置 */
h1, h2, h3, h4, h5, h6,
.table-header,
.table-row,
.caption,
.filter a,
.pagination button,
.pagination span,
.pie-chart h4,
.pie-chart span,
.table-header .col,
.icon-search {
  cursor: default;
  user-select: none; /* 防止文本被选中 */
}

/* 确保链接和按钮使用指针样式 */
button, a {
  cursor: pointer;
}

/* 禁用元素使用禁用样式 */
button:disabled {
  cursor: not-allowed;
}

.main-title {
  color: #2d3a38;
  text-align: center;
  font-size: 1.25rem;
  margin: 0.5rem 0;
  font-weight: 600;
  text-shadow: none;
}

.content-wrapper {
  display: flex;
  width: 100%;
  height: calc(100vh - 5.5rem); /* 减去导航栏和标题高度 */
  padding: 0 0.5rem 0.5rem;
  box-sizing: border-box;
  gap: 0.8rem;
  margin-top: 1.8rem; /* 添加上边距，与navbar保持间隔 */
}

.left-section {
  width: 62.5%;
  height: 100%;
}

.right-section {
  width: 37.5%;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.panel {
  background-color: #ffffff;
  border: 1px solid rgba(130, 160, 155, 0.2);
  position: relative;
  box-sizing: border-box;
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
  right: 0;
  bottom: 0;
  border: 1px solid rgba(130, 160, 155, 0.4);
  pointer-events: none;
  z-index: 1;
}

.panel::after {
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
  box-sizing: border-box;
  flex: 1;
  display: flex;
  flex-direction: column;
  z-index: 2;
}

.table-panel {
  height: 100%;
}

.query-area {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
  padding-bottom: 0.5rem;
  border-bottom: 1px solid rgba(130, 160, 155, 0.3);
}

.query-area h3 {
  font-size: 0.9rem;
  color: #2d3a38;
  text-shadow: none;
}

.search-bar {
  display: flex;
  align-items: center;
}

.search-bar input {
  background-color: #f9fbfa;
  border: 1px solid rgba(130, 160, 155, 0.4);
  color: #2d3a38;
  padding: 0.3rem 0.6rem;
  margin-right: 0.5rem;
  border-radius: 2px;
  outline: none;
  width: 10rem;
}

.search-bar input:focus {
  border-color: rgba(130, 160, 155, 0.8);
  box-shadow: 0 0 5px rgba(130, 160, 155, 0.5);
}

.search-bar button {
  background: linear-gradient(to right, #5a9086, #6ba399);
  border: none;
  color: #fff;
  padding: 0.3rem 0.8rem;
  border-radius: 2px;
  cursor: pointer;
  margin-right: 0.5rem;
  transition: all 0.3s;
}

.search-bar button:hover {
  background: linear-gradient(to right, #4f857b, #5f978c);
  box-shadow: 0 0 5px rgba(130, 160, 155, 0.7);
}

.search-bar button:last-child {
  background: rgba(249, 251, 250, 1);
  border: 1px solid rgba(130, 160, 155, 0.4);
}

.search-bar button:last-child:hover {
  background: rgba(130, 160, 155, 0.1);
}

.table-container {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.table-header {
  display: flex;
  background-color: rgba(130, 160, 155, 0.1);
  padding: 0.5rem 0;
  color: #5f8179;
  font-size: 0.7rem;
  font-weight: bold;
}

.table-body {
  flex: 1;
  overflow-y: auto;
}

.table-row {
  display: flex;
  padding: 0.5rem 0;
  font-size: 0.7rem;
  color: rgba(45, 58, 56, 0.88);
  border-bottom: 1px solid rgba(130, 160, 155, 0.1);
  transition: background-color 0.3s;
}

.table-row:hover {
  background-color: rgba(130, 160, 155, 0.05);
}

.col {
  padding: 0 0.5rem;
  display: flex;
  align-items: center;
}

.table-header .col {
  justify-content: flex-start;
}

.table-header .col:nth-child(1),
.table-row .col:nth-child(1) {
  width: 20%;
}

.table-header .col:nth-child(2),
.table-row .col:nth-child(2) {
  width: 20%;
}

.table-header .col:nth-child(3),
.table-row .col:nth-child(3) {
  width: 30%;
}

.table-header .col:nth-child(4),
.table-row .col:nth-child(4) {
  width: 15%;
  justify-content: flex-start;
}

.table-header .col:nth-child(5),
.table-row .col:nth-child(5) {
  width: 15%;
  justify-content: center;
}

.status-normal {
  color: #6acca3;
}

.status-warning {
  color: #eacf19;
}

.status-moderate {
  color: #ff8c00; /* 使用橙色表示中度问题 */
}

.status-error {
  color: #ed3f35;
}

.status-offline {
  color: #5a8b82;
}

.pagination {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  padding: 0.5rem 0;
  margin-top: 0.5rem;
  font-size: 0.7rem;
  color: #5a8b82;
}

.pagination span {
  margin: 0 0.5rem;
}

.pagination button {
  background: #ffffff;
  border: 1px solid rgba(130, 160, 155, 0.4);
  color: #2d3a38;
  padding: 0.2rem 0.5rem;
  border-radius: 2px;
  cursor: pointer;
  transition: all 0.3s;
}

.pagination button:hover:not(:disabled) {
  background: rgba(130, 160, 155, 0.1);
  box-shadow: 0 0 5px rgba(130, 160, 155, 0.7);
}

.pagination button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.page-info {
  min-width: 3rem;
  text-align: center;
}

.no-data {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100%;
  color: #5a8b82;
  font-size: 0.9rem;
}

.line-chart {
  height: 45%;
  margin-bottom: 0.8rem;
  display: flex;
  flex-direction: column;
}

.line-chart .inner {
  padding: 0.7rem;
  display: flex;
  flex-direction: column;
  flex: 1;
}

.pie-chart {
  height: 51%;
  display: flex;
  flex-direction: column;
}

.pie-chart .inner {
  padding: 0.7rem;
  display: flex;
  flex-direction: column;
  height: 100%;
  box-sizing: border-box;
}

.pie-chart h3 {
  margin-bottom: 0.3rem;
  font-size: 0.8rem;
}

.caption {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.5rem;
}

.caption h3 {
  color: #2d3a38;
  font-size: 0.8rem;
  text-shadow: none;
}

.filter {
  display: flex;
  align-items: center;
}

.filter a {
  font-size: 0.6rem;
  color: #5a8b82;
  margin-left: 0.5rem;
  padding: 0.1rem 0.3rem;
  border-radius: 2px;
  transition: all 0.3s;
}

.filter a.active {
  background-color: #6ba399;
  color: #fff;
}

.filter a:hover:not(.active) {
  color: #2d3a38;
  background-color: rgba(106, 158, 148, 0.15);
}

.filter a.active.btn-year,
.filter a.active.btn-quarter,
.filter a.btn-year:hover:not(.active),
.filter a.btn-quarter:hover:not(.active) {
  /* 样式被移除 */
}

.chart {
  flex: 1;
  display: flex;
  padding: 0.5rem 0;
  min-height: 200px;
}

.pie-chart .chart {
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 100%;
  min-height: 180px;
  flex-wrap: wrap;
}

.pie-chart .pie {
  width: 75%;
  height: 100%;
  min-height: 180px;
}

.pie-chart .data {
  width: 25%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  flex-wrap: wrap;
  gap: 0.3rem;
  align-content: flex-end;
  padding-left: 0.2rem;
}

.pie-chart .item {
  margin-bottom: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
}

.pie-chart h4 {
  font-size: 0.75rem;
  color: #2d3a38;
  margin-bottom: 0;
  text-align: center;
  display: flex;
  align-items: center;
  justify-content: center;
}

.color-dot {
  width: 0.8rem;
  height: 0.8rem;
  border-radius: 50%;
  display: inline-block;
  margin-right: 0.5rem;
}

.pie-chart span {
  display: flex;
  align-items: center;
  justify-content: center;
  color: #5a8b82;
  font-size: 0.6rem;
}

.icon-dot {
  display: inline-block;
  width: 0.4rem;
  height: 0.4rem;
  border-radius: 50%;
  margin-right: 0.2rem;
}

.line {
  width: 100%;
  height: 100%;
  min-height: 180px;
}

@media screen and (max-width: 1600px) {
  .query-area h3 {
    font-size: 0.8rem;
  }

  .search-bar input {
    width: 8rem;
  }

  .search-bar button {
    padding: 0.2rem 0.6rem;
  }

  .table-header, .table-row {
    font-size: 0.6rem;
  }

  .caption h3 {
    font-size: 0.7rem;
  }

  .filter a {
    font-size: 0.55rem;
  }

  .pie-chart h4 {
    font-size: 0.7rem;
    margin-bottom: 0;
  }

  .pie-chart span {
    font-size: 0.55rem;
  }

  .pie-chart .data {
    gap: 0.2rem;
  }

  .color-dot {
    width: 0.7rem;
    height: 0.7rem;
    margin-right: 0.3rem;
  }
}

:deep(.echarts-tooltip) {
  background: rgba(255, 255, 255, 0.98) !important;
  border: 1px solid rgba(130, 160, 155, 0.3) !important;
  color: #2d3a38 !important;
}

:deep(.echarts) text {
  fill: rgba(45, 58, 56, 0.85) !important;
}

.table-body::-webkit-scrollbar {
  width: 4px;
}

.table-body::-webkit-scrollbar-track {
  background: rgba(0, 0, 0, 0.1);
}

.table-body::-webkit-scrollbar-thumb {
  background: rgba(130, 160, 155, 0.3);
  border-radius: 2px;
}

.table-body::-webkit-scrollbar-thumb:hover {
  background: rgba(130, 160, 155, 0.5);
}

.icon-search {
  margin-right: 0.3rem;
  color: #5f8179;
}

.ai-button {
  background: linear-gradient(to right, #5a9086, #6ba399);
  border: none;
  color: #fff;
  padding: 0.2rem 0.5rem;
  border-radius: 2px;
  cursor: pointer;
  transition: all 0.3s;
  font-size: 0.6rem;
}

.ai-button:hover {
  background: linear-gradient(to right, #4f857b, #5f978c);
  box-shadow: 0 0 5px rgba(130, 160, 155, 0.7);
}

.loading-container {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  height: 200px;
  color: #5a8b82;
}

.loading-spinner {
  width: 40px;
  height: 40px;
  border: 4px solid rgba(90, 139, 130, 0.2);
  border-radius: 50%;
  border-top-color: #5a8b82;
  animation: spin 1s linear infinite;
  margin-bottom: 10px;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}
</style>