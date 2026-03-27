<template>
  <div class="viewport">

      <!-- 上方区域，三个框 -->
      <div class="top-section">
        <!-- 学生基本信息 -->
        <div class="student-info panel">
          <div class="inner">
            <h3>学生基本信息</h3>
            <div class="info-content">
              <div class="student-avatar">
                <div class="avatar-circle">
                  <span class="initials">{{studentInfo?.name?.[0] ?? '无'}}</span>
                </div>
                <div class="student-id">
                  <span class="id-label">学号</span>
                  <span class="id-number">{{studentInfo?.studentId ?? '无'}}</span>
                </div>
              </div>
              <div class="info-details">
                <div class="info-item">
                  <span class="label">姓名：</span>
                  <span class="value">{{studentInfo?.name ?? "无"}}</span>
                </div>
                <div class="info-item">
                  <span class="label">性别：</span>
                  <span class="value">{{studentInfo?.sex ??"无" }}</span>
                </div>

                <div class="info-item">
                  <span class="label">班级：</span>
                  <span class="value">{{studentInfo?.className ?? "无"}}</span>
                </div>

                <div class="info-item">
                  <span class="label">住址：</span>
                  <span class="value">{{studentInfo?.address ??'无' }}</span>
                </div>
                <div class="info-item">
                  <span class="label">电话：</span>
                  <span class="value">{{studentInfo?.phone ?? '无'}}</span>
                </div>

              </div>
            </div>
          </div>
          <div class="corner-br"></div>
        </div>

        <!-- 心理问题显示信息 -->
        <div class="psych-info panel">
          <div class="inner">
            <h3>心理测评信息</h3>
            <div class="info-content psych-content">
              <div class="test-summary">
                <div class="score-circle">
                  <div class="score-value">{{studentInfo?.sdsScore ?? "无"}}</div>
                  <div class="score-label">SDS</div>
                </div>
                <div class="last-test">
                  <span class="test-label">最近测试</span>
                  <span class="test-date">2025-04-15</span>
                </div>
              </div>
              <div class="psych-details">
                <div class="info-item">
                  <span class="label">SDS分数：</span>
                  <span class="value">{{studentInfo?.sdsScore?? "无"}}</span>
                  <div class="status-bar">
                    <div class="status-fill warning" style="width: 63%;"></div>
                  </div>
                  <span class="status warning">中度抑郁</span>
                </div>
                <div class="info-item">
                  <span class="label">SCL-27分数：</span>
                  <span class="value">1.8</span>
                  <div class="status-bar">
                    <div class="status-fill warning" style="width: 45%;"></div>
                  </div>
                  <span class="status warning">轻度异常</span>
                </div>
                <div class="info-item">
                  <span class="label">心理预警标签：</span>
                  <div class="tags">
                    <span class="tag">焦虑</span>
                    <span class="tag">抑郁</span>
                    <span class="tag">家庭关系</span>
                  </div>
                </div>
                <div class="info-item">
                  <span class="label">测评次数：</span>
                  <span class="value">7次</span>
                </div>
                <div class="info-item">
                  <span class="label">干预状态：</span>
                  <div class="status-wrapper">
                    <span class="status processing">干预中</span>
                    <span class="intervention-details">（已进行3次干预）</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="corner-br"></div>
        </div>

        <!-- 雷达图 -->
        <div class="radar-chart panel">
          <div class="inner">
            <h3>心理状态九维度分析</h3>
            <div class="chart">
              <div class="radar" ref="radar"></div>
            </div>
          </div>
          <div class="corner-br"></div>
        </div>
      </div>

      <!-- 下方区域，两个框 -->
      <div class="bottom-section">
        <!-- SDS得分历史折线图 -->
        <div class="sds-history panel">
          <div class="inner">
            <h3>SDS得分历史变化</h3>
            <div class="chart">
              <div class="line" ref="sdsLine"></div>
            </div>
          </div>
          <div class="corner-br"></div>
        </div>

        <!-- DJ27得分历史折线图 -->
        <div class="dj27-history panel">
          <div class="inner">
            <h3>SCL-27得分历史变化</h3>
            <div class="chart">
              <div class="line" ref="dj27Line"></div>
            </div>
          </div>
          <div class="corner-br"></div>
        </div>
      </div>
        </div>


</template>

<script setup lang="ts">
import {defineComponent, onMounted, ref, onUnmounted, watch, isRef, isReactive} from 'vue';
import * as echarts from 'echarts';
import {useRoute} from "vue-router";
import {getStudentInfo} from "@/api/api.ts";
import type{ Student } from "@/types/type.ts";


    const route = useRoute();
    const {id} = route.params;
    console.log('路由完整参数:', route.params);
    console.log('id参数:', id, '类型:', typeof id);

    // 获取学生信息
    console.log('获取学生信息，学号没转化前:', id);
    const loading = ref(true);
    const studentInfo = ref<Student | null>();

    // 监听数据变化
    watch(studentInfo, (newVal) => {
      console.log('🔍 studentInfo 响应式变化:', newVal);
    }, { deep: true, immediate: true });
    // 定义获取学生信息的函数
    const fetchStudentInfo = async () => {
      try {
        // 将路由参数转换为数字
        const studentId = Number(id);
        console.log('获取学生信息，学号:', studentId);
        const response = await getStudentInfo(studentId);
        console.log('API完整响应:', response);
        console.log('响应数据详情:', JSON.stringify(response.data, null, 2));
        loading.value = false;

        studentInfo.value = response.data.data;
        console.log('赋值后是否是响应式', isRef(studentInfo), isReactive(studentInfo.value));
        console.log('赋值后 studentInfo:', studentInfo.value);
      } catch (error) {
        console.error('获取学生信息失败:', error);
        loading.value = false;
      }
    };


    // 图表实例
    let radarChart: any = null;
    let sdsLineChart: any = null;
    let dj27LineChart: any = null;

    // DOM引用
    const radar = ref<HTMLElement | null>(null);
    const sdsLine = ref<HTMLElement | null>(null);
    const dj27Line = ref<HTMLElement | null>(null);

    // 雷达图数据
    const radarData = [
      { name: '躯体化', max: 5, value: 2.5 },
      { name: '强迫症状', max: 5, value: 3.2 },
      { name: '人际关系\n敏感', max: 5, value: 4.1 },
      { name: '抑郁', max: 5, value: 3.8 },
      { name: '焦虑', max: 5, value: 3.5 },
      { name: '敌对', max: 5, value: 2.1 },
      { name: '恐怖', max: 5, value: 1.8 },
      { name: '偏执', max: 5, value: 2.2 },
      { name: '精神病性', max: 5, value: 1.5 }
    ];

    // SDS历史数据
    const sdsHistoryData = {
      dates: ['2024-10', '2024-11', '2024-12', '2025-01', '2025-02', '2025-03', '2025-04'],
      values: [58, 60, 65, 62, 59, 61, 63]
    };

    // DJ27历史数据
    const dj27HistoryData = {
      dates: ['2024-10', '2024-11', '2024-12', '2025-01', '2025-02', '2025-03', '2025-04'],
      values: [68, 72, 75, 70, 66, 69, 73]
    };

    // 初始化雷达图
    function initRadarChart() {
      if (radar.value) {
        radarChart = echarts.init(radar.value);

        // 用于tooltip格式化的数据引用
        const radarDataRef = radarData;

        const option = {
          backgroundColor: 'transparent',
          tooltip: {
            trigger: 'item',
            backgroundColor: '#ffffff',
            borderColor: 'rgba(130, 160, 155, 0.3)',
            textStyle: {
              color: '#2d3a38',
              fontSize: 10
            },
            formatter: function(params: any) {
              // 获取雷达图的所有维度和数据值
              const allDimensions = radarDataRef;

              // 获取当前hover的维度名称
              const currentName = params.name;

              // 整理要展示的行数据
              const firstRow = allDimensions.slice(0, 5).map(item => {
                const isHighlighted = item.name.replace('\n', '') === currentName;
                return `<span style="display: inline-block; margin: 0 8px 4px 0; white-space: nowrap; ${isHighlighted ? 'color: #5a9086; font-weight: bold;' : ''}">${item.name.replace('\n', '')}: ${item.value}</span>`;
              });

              const secondRow = allDimensions.slice(5, 9).map(item => {
                const isHighlighted = item.name.replace('\n', '') === currentName;
                return `<span style="display: inline-block; margin: 0 8px 0 0; white-space: nowrap; ${isHighlighted ? 'color: #5a9086; font-weight: bold;' : ''}">${item.name.replace('\n', '')}: ${item.value}</span>`;
              });

              // 返回两行横向排列的结果
              return `<div style="padding: 5px 3px; max-width: 260px;">
                <div style="margin-bottom: 8px; font-size: 11px; font-weight: bold; color: #5a8b82; text-align: center;">心理状态九维度</div>
                <div style="display: flex; flex-wrap: wrap;">
                  ${firstRow.join('')}
                </div>
                <div style="display: flex; flex-wrap: wrap;">
                  ${secondRow.join('')}
                </div>
              </div>`;
            },
            position: ['50%', '50%'],
            confine: true,
            enterable: true
          },
          grid: {
            top: 0,
            bottom: 0,
            left: 0,
            right: 0,
            containLabel: true
          },
          radar: {
            indicator: radarData,
            shape: 'polygon',
            center: ['50%', '50%'],
            radius: '88%',
            startAngle: 90,
            splitNumber: 4,
            nameGap: 2,
            triggerEvent: true,
            name: {
              show: true,
              formatter: (value: string) => {
                // 将长文本换行显示
                if (value.length > 5) {
                  return value.replace(/(.{3})(?=.)/g, '$1\n');
                }
                return value;
              },
              textStyle: {
                color: '#5a8b82',
                fontSize: 9,
                padding: [1, 2],
                backgroundColor: 'rgba(249, 251, 250, 1)',
                borderRadius: 2,
                textShadow: 'none'
              }
            },
            axisName: {
              color: '#5a8b82',
              fontSize: 10,
              padding: [3, 5]
            },
            splitLine: {
              lineStyle: {
                color: 'rgba(94, 139, 131, 0.3)',
                width: 1.5,
                shadowColor: 'rgba(94, 139, 131, 0.8)',
                shadowBlur: 10,
                type: 'solid'
              }
            },
            splitArea: {
              show: true,
              areaStyle: {
                color: ['rgba(94, 139, 131, 0.03)', 'rgba(94, 139, 131, 0.05)']
              }
            },
            axisLine: {
              lineStyle: {
                color: 'rgba(94, 139, 131, 0.6)',
                width: 2,
                shadowColor: 'rgba(94, 139, 131, 0.8)',
                shadowBlur: 15,
                type: 'solid'
              }
            }
          },
          series: [{
            name: '心理状态九维度',
            type: 'radar',
            emphasis: {
              lineStyle: {
                width: 3
              }
            },
            data: [{
              value: radarData.map(item => item.value),
              name: '当前状态',
              areaStyle: {
                color: new echarts.graphic.RadialGradient(0.5, 0.5, 1, [
                  {
                    offset: 0,
                    color: 'rgba(94, 139, 131, 0.5)'
                  },
                  {
                    offset: 1,
                    color: 'rgba(130, 160, 155, 0.1)'
                  }
                ])
              },
              lineStyle: {
                color: '#5a9086',
                width: 2,
                shadowColor: 'rgba(94, 139, 131, 0.8)',
                shadowBlur: 10
              },
              itemStyle: {
                color: '#5a8b82',
                borderColor: '#fff',
                borderWidth: 2,
                shadowColor: 'rgba(94, 139, 131, 0.5)',
                shadowBlur: 5
              },
              symbolSize: 6
            }]
          }]
        };
        radarChart.setOption(option);
      }
    }

    // 初始化SDS历史折线图
    function initSdsLineChart() {
      if (sdsLine.value) {
        sdsLineChart = echarts.init(sdsLine.value);
        const option = {
          tooltip: {
            trigger: 'axis',
            formatter: '{b}<br />{a}: {c}分',
            textStyle: {
              fontSize: 10
            }
          },
          grid: {
            top: '15%',
            left: '3%',
            right: '4%',
            bottom: '10%',
            containLabel: true
          },
          xAxis: {
            type: 'category',
            boundaryGap: false,
            data: sdsHistoryData.dates,
            axisLine: {
              lineStyle: {
                color: 'rgba(90, 139, 130, 0.3)'
              }
            },
            axisLabel: {
              color: '#5a8b82',
              fontSize: 10
            }
          },
          yAxis: {
            type: 'value',
            name: '分数',
            nameTextStyle: {
              color: '#5a8b82',
              fontSize: 10
            },
            min: 20,
            max: 80,
            axisLine: {
              show: true,
              lineStyle: {
                color: 'rgba(90, 139, 130, 0.3)'
              }
            },
            axisLabel: {
              color: '#5a8b82',
              fontSize: 10
            },
            splitLine: {
              lineStyle: {
                color: 'rgba(90, 139, 130, 0.1)'
              }
            }
          },
          visualMap: {
            show: false,
            type: 'piecewise',
            dimension: 1,
            pieces: [
              {gte: 70, color: 'rgba(237, 63, 53, 0.7)'},  // 重度抑郁
              {gte: 60, lt: 70, color: 'rgba(234, 207, 25, 0.7)'},  // 中度抑郁
              {gte: 50, lt: 60, color: 'rgba(106, 158, 148, 0.65)'},  // 轻度抑郁
              {lt: 50, color: 'rgba(106, 204, 163, 0.7)'}  // 正常
            ]
          },
          series: [{
            name: 'SDS得分',
            type: 'line',
            data: sdsHistoryData.values,
            smooth: true,
            markArea: {
              silent: true,
              data: [
                [
                  {
                    yAxis: 70,
                    itemStyle: {color: 'rgba(237, 63, 53, 0.1)'}
                  },
                  {
                    yAxis: 80
                  }
                ],
                [
                  {
                    yAxis: 60,
                    itemStyle: {color: 'rgba(234, 207, 25, 0.1)'}
                  },
                  {
                    yAxis: 70
                  }
                ],
                [
                  {
                    yAxis: 50,
                    itemStyle: {color: 'rgba(106, 158, 148, 0.12)'}
                  },
                  {
                    yAxis: 60
                  }
                ]
              ]
            },
            lineStyle: {
              width: 3,
              color: new echarts.graphic.LinearGradient(0, 0, 1, 0, [
                { offset: 0, color: '#5a9086' },
                { offset: 1, color: '#4d7d75' }
              ]),
              shadowColor: 'rgba(94, 139, 131, 0.5)',
              shadowBlur: 10
            },
            symbol: 'circle',
            symbolSize: 8,
            itemStyle: {
              color: '#5a9086',
              borderColor: '#fff',
              borderWidth: 1,
              shadowColor: 'rgba(94, 139, 131, 0.5)',
              shadowBlur: 5
            },
            emphasis: {
              itemStyle: {
                color: '#fff',
                borderColor: '#5a9086',
                borderWidth: 2,
                shadowColor: 'rgba(94, 139, 131, 0.8)',
                shadowBlur: 10
              }
            }
          }]
        };
        sdsLineChart.setOption(option);
      }
    }

    // 初始化DJ27历史折线图
    function initDj27LineChart() {
      if (dj27Line.value) {
        dj27LineChart = echarts.init(dj27Line.value);
        const option = {
          tooltip: {
            trigger: 'axis',
            formatter: '{b}<br />{a}: {c}分',
            textStyle: {
              fontSize: 10
            }
          },
          grid: {
            top: '15%',
            left: '3%',
            right: '4%',
            bottom: '10%',
            containLabel: true
          },
          xAxis: {
            type: 'category',
            boundaryGap: false,
            data: dj27HistoryData.dates,
            axisLine: {
              lineStyle: {
                color: 'rgba(90, 139, 130, 0.3)'
              }
            },
            axisLabel: {
              color: '#5a8b82',
              fontSize: 10
            }
          },
          yAxis: {
            type: 'value',
            name: '分数',
            nameTextStyle: {
              color: '#5a8b82',
              fontSize: 10
            },
            min: 40,
            max: 100,
            axisLine: {
              show: true,
              lineStyle: {
                color: 'rgba(90, 139, 130, 0.3)'
              }
            },
            axisLabel: {
              color: '#5a8b82',
              fontSize: 10
            },
            splitLine: {
              lineStyle: {
                color: 'rgba(90, 139, 130, 0.1)'
              }
            }
          },
          visualMap: {
            show: false,
            type: 'piecewise',
            dimension: 1,
            pieces: [
              {gte: 80, color: 'rgba(237, 63, 53, 0.7)'},  // 严重
              {gte: 70, lt: 80, color: 'rgba(234, 207, 25, 0.7)'},  // 警戒
              {lt: 70, color: 'rgba(106, 204, 163, 0.7)'}  // 正常
            ]
          },
          series: [{
            name: 'DJ27得分',
            type: 'line',
            data: dj27HistoryData.values,
            smooth: true,
            markArea: {
              silent: true,
              data: [
                [
                  {
                    yAxis: 80,
                    itemStyle: {color: 'rgba(237, 63, 53, 0.1)'}
                  },
                  {
                    yAxis: 100
                  }
                ],
                [
                  {
                    yAxis: 70,
                    itemStyle: {color: 'rgba(234, 207, 25, 0.1)'}
                  },
                  {
                    yAxis: 80
                  }
                ]
              ]
            },
            lineStyle: {
              width: 3,
              color: new echarts.graphic.LinearGradient(0, 0, 1, 0, [
                { offset: 0, color: '#eacf19' },
                { offset: 1, color: '#ed3f35' }
              ]),
              shadowColor: 'rgba(237, 63, 53, 0.5)',
              shadowBlur: 10
            },
            symbol: 'circle',
            symbolSize: 8,
            itemStyle: {
              color: '#eacf19',
              borderColor: '#fff',
              borderWidth: 1,
              shadowColor: 'rgba(234, 207, 25, 0.5)',
              shadowBlur: 5
            },
            emphasis: {
              itemStyle: {
                color: '#fff',
                borderColor: '#eacf19',
                borderWidth: 2,
                shadowColor: 'rgba(234, 207, 25, 0.8)',
                shadowBlur: 10
              }
            }
          }]
        };
        dj27LineChart.setOption(option);
      }
    }

    // 监听窗口大小变化，重绘图表
    function resizeCharts() {
      if (radarChart) {
        radarChart.resize();
      }
      if (sdsLineChart) {
        sdsLineChart.resize();
      }
      if (dj27LineChart) {
        dj27LineChart.resize();
      }
    }

    onMounted(() => {
      // 首先获取学生信息
      fetchStudentInfo();

      // 然后初始化图表
      initRadarChart();
      initSdsLineChart();
      initDj27LineChart();

      // 监听窗口大小变化
      window.addEventListener('resize', resizeCharts);

      // 确保在页面完全加载后重新调整图表大小
      window.addEventListener('load', () => {
        setTimeout(resizeCharts, 300);
      });

      // 初始化后延迟执行一次resize以确保正确填充容器
      setTimeout(resizeCharts, 100);
    });

    onUnmounted(() => {
      window.removeEventListener('resize', resizeCharts);
      window.removeEventListener('load', resizeCharts);
      radarChart && radarChart.dispose();
      sdsLineChart && sdsLineChart.dispose();
      dj27LineChart && dj27LineChart.dispose();
    });

</script>

<style scoped>
/* 加载状态样式 */
.loading-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(255, 255, 255, 0.92);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

.loading-content {
  text-align: center;
  color: #5a8b82;
}

.loading-spinner-large {
  width: 50px;
  height: 50px;
  border: 4px solid rgba(90, 139, 130, 0.2);
  border-radius: 50%;
  border-top-color: #5a8b82;
  animation: spin 1s linear infinite;
  margin: 0 auto 20px;
}

.error-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(255, 255, 255, 0.92);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

.error-content {
  text-align: center;
  color: #ed3f35;
}

.retry-button {
  background: linear-gradient(to right, #5a9086, #6ba399);
  border: none;
  color: #fff;
  padding: 0.5rem 1rem;
  border-radius: 4px;
  cursor: pointer;
  margin-top: 1rem;
  transition: all 0.3s;
}

.retry-button:hover {
  background: linear-gradient(to right, #4f857b, #5f978c);
  box-shadow: 0 0 10px rgba(130, 160, 155, 0.7);
}
.viewport {
  width: 100%;
  height: 100vh;
  background-color: #f6f8f7;
  background-image:
    radial-gradient(ellipse 80% 60% at 15% 10%, rgba(142, 184, 175, 0.12) 0%, transparent 50%),
    radial-gradient(ellipse 70% 50% at 85% 90%, rgba(168, 196, 212, 0.14) 0%, transparent 50%),
    linear-gradient(165deg, #fafcfb 0%, #f2f5f4 45%, #f8faf9 100%);
  overflow: hidden;
  padding: 1.5rem 1rem 1rem;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  color: #2d3a38;
}

.spacing-top {
  height: 0.7rem;
  width: 100%;
  flex-shrink: 0;
}

.content-wrapper {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  height: calc(100% - 1.7rem);
  max-height: calc(100vh - 5.5rem); /* Account for navbar and padding */
  margin-top: 0;
}

.top-section {
  display: flex;
  gap: 1rem;
  height: calc(50% - 0.5rem);
  min-height: 0;
}

.bottom-section {
  display: flex;
  gap: 1rem;
  height: calc(50% - 0.5rem);
  min-height: 0;
}

.panel {
  position: relative;
  flex: 1;
  border: 1px solid rgba(130, 160, 155, 0.28);
  background-color: #ffffff;
  box-shadow:
    0 0 10px rgba(130, 160, 155, 0.3) inset,
    0 0 20px rgba(130, 160, 155, 0.2);
  box-sizing: border-box;
  overflow: hidden;
  height: 100%;
  display: flex;
  flex-direction: column;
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

.corner-br {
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

.inner {
  width: 100%;
  height: 100%;
  padding: 0.4rem;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

h3 {
  font-size: 0.85rem;
  color: #2d3a38;
  margin: 0 0 0.3rem 0;
  padding-bottom: 0.3rem;
  border-bottom: 1px solid rgba(130, 160, 155, 0.2);
  text-shadow: none;
  font-weight: 600;
}

.info-content {
  flex: 1;
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  overflow: hidden;
}

.student-avatar {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-right: 2rem;
  margin-right: 1rem;
  border-right: 1px solid rgba(130, 160, 155, 0.2);
  width: 30%;
  min-width: 120px;
  justify-content: space-between;
  padding-top: 1rem;
  padding-bottom: 1rem;
}

.avatar-circle {
  width: 5rem;
  height: 5rem;
  border-radius: 50%;
  background: linear-gradient(45deg, #5a9086, #6ba399);
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 0 15px rgba(130, 160, 155, 0.5);
  margin-bottom: 0;
  margin-top: 0;
  border: 2px solid rgba(255, 255, 255, 0.3);
}

.initials {
  font-size: 2rem;
  color: white;
  font-weight: bold;
  text-shadow: 0 0 10px rgba(0, 0, 0, 0.3);
}

.student-id {
  background-color: rgba(130, 160, 155, 0.1);
  padding: 0.3rem 0.9rem;
  border-radius: 4px;
  border: 1px solid rgba(130, 160, 155, 0.3);
  margin-bottom: 0.5rem;
  width: fit-content;
  margin-left: 0.5rem;
  max-width: 90%;
  margin-top: auto;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.id-label {
  font-size: 0.7rem;
  color: #5a8b82;
  font-weight: bold;
  text-shadow: 0 0 5px rgba(94, 139, 131, 0.3);
  margin-bottom: 0.2rem;
}

.id-number {
  font-size: 0.7rem;
  color: #5a8b82;
  font-weight: bold;
  text-shadow: 0 0 5px rgba(94, 139, 131, 0.3);
}

.info-details {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: space-around;
  overflow: hidden;
}

.info-item {
  margin-bottom: 0.3rem;
  display: flex;
  align-items: center;
  flex-wrap: nowrap;
  position: relative;
}

.label {
  color: #5a8b82;
  font-size: 0.75rem;
  width: 30%;
  min-width: 5rem;
  margin-right: 0;
}

.value {
  margin-left: -15px;
  color: #2d3a38;
  font-size: 0.75rem;
}

.status {
  margin-left: -1.5rem;
  padding: 0.1rem 0.3rem;
  font-size: 0.65rem;
  border-radius: 8px;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
}

.status:hover {
  transform: scale(1.05);
}

.status::after {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: radial-gradient(circle at center, rgba(255, 255, 255, 0.2) 0%, transparent 70%);
  opacity: 0;
  transition: opacity 0.3s ease;
}

.status:hover::after {
  opacity: 1;
}

.warning {
  background-color: rgba(234, 207, 25, 0.2);
  color: #eacf19;
  border: 1px solid rgba(234, 207, 25, 0.5);
  text-shadow: 0 0 5px rgba(234, 207, 25, 0.3);
}

.danger {
  background-color: rgba(237, 63, 53, 0.2);
  color: #ed3f35;
  border: 1px solid rgba(237, 63, 53, 0.5);
  text-shadow: 0 0 5px rgba(237, 63, 53, 0.3);
}

.normal {
  background-color: rgba(106, 204, 163, 0.2);
  color: #6acca3;
  border: 1px solid rgba(106, 204, 163, 0.5);
  text-shadow: 0 0 5px rgba(106, 204, 163, 0.3);
}

.processing {
  background-color: rgba(94, 139, 131, 0.2);
  color: #5a8b82;
  border: 1px solid rgba(94, 139, 131, 0.5);
  text-shadow: 0 0 5px rgba(94, 139, 131, 0.3);
}

.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.tag {
  font-size: 0.7rem;
  padding: 0.1rem 0.4rem;
  border-radius: 10px;
  background-color: rgba(90, 139, 130, 0.2);
  color: #5a8b82;
  border: 1px solid rgba(90, 139, 130, 0.5);
  text-shadow: 0 0 5px rgba(90, 139, 130, 0.3);
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
}

.tag:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(90, 139, 130, 0.2);
}

.tag::after {
  content: '';
  position: absolute;
  top: -50%;
  left: -50%;
  width: 200%;
  height: 200%;
  background: rgba(255, 255, 255, 0.1);
  transform: rotate(30deg);
  animation: shimmer 3s infinite linear;
}

@keyframes shimmer {
  0% {
    transform: translateX(-100%) rotate(30deg);
  }
  100% {
    transform: translateX(100%) rotate(30deg);
  }
}

.chart {
  flex: 1;
  width: 100%;
  height: 100%;
  overflow: hidden;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 0; /* Important for flex container */
}

.radar, .line {
  width: 100%;
  height: 100%;
}

.radar-chart {
  display: flex;
  flex-direction: column;
  position: relative;
  overflow: hidden;
}

.radar-chart::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: radial-gradient(circle at center, rgba(94, 139, 131, 0.05) 0%, transparent 70%);
  pointer-events: none;
  z-index: 0;
}

.radar-chart .inner {
  padding: 0.4rem 0.15rem;
  position: relative;
  z-index: 1;
}

.radar-chart h3 {
  font-size: 0.75rem;
  margin-bottom: 0.15rem;
  padding-bottom: 0.15rem;
}

.radar-chart .chart {
  padding: 0;
  margin-top: 0.15rem;
  flex-grow: 1;
  height: calc(100% - 1.2rem);
  overflow: visible;
}

.radar {
  width: 100%;
  height: 100%;
  margin: 0 auto;
  display: block;
  overflow: visible;
}

@media screen and (min-width: 1400px) {
  .radar-chart .chart {
    transform: scale(1.1);
    margin-top: 0.1rem;
    transform-origin: center center;
  }
}

@media screen and (max-width: 1400px) {
  .top-section,
  .bottom-section {
    flex-direction: row;
  }

  .panel {
    min-height: 250px;
  }

  .info-item {
    margin-bottom: 0.3rem;
  }

  .label {
    font-size: 0.7rem;
  }

  .value {
    font-size: 0.7rem;
  }

  h3 {
    font-size: 0.8rem;
    margin-bottom: 0.3rem;
  }

  .avatar-circle, .score-circle {
    width: 4rem;
    height: 4rem;
  }

  .initials {
    font-size: 1.5rem;
  }

  .score-value {
    font-size: 1.5rem;
  }

  .student-avatar, .test-summary {
    min-width: 100px;
  }
}

@media screen and (max-width: 1200px) {
  .info-content {
    flex-direction: column;
  }

  .student-avatar, .test-summary {
    width: 100%;
    flex-direction: row;
    justify-content: space-around;
    padding-right: 0;
    padding-bottom: 0.5rem;
    margin-bottom: 0.5rem;
    border-right: none;
    border-bottom: 1px solid rgba(130, 160, 155, 0.2);
  }

  .avatar-circle, .score-circle {
    margin-bottom: 0;
    margin-right: 1rem;
  }
}

@media screen and (max-width: 900px) {
  .top-section,
  .bottom-section {
    flex-direction: column;
    height: auto;
  }

  .content-wrapper {
    height: auto;
  }

  .panel {
    height: auto;
    min-height: 200px;
    margin-bottom: 1rem;
  }

  .viewport {
    height: auto;
  }

  .info-content {
    flex-direction: column;
  }

  .student-avatar, .test-summary {
    width: 100%;
    flex-direction: row;
    justify-content: flex-start;
    padding-bottom: 0.5rem;
    margin-bottom: 0.5rem;
    border-bottom: 1px solid rgba(130, 160, 155, 0.2);
  }
}

.sds-history .inner,
.dj27-history .inner {
  padding-top: 0.5rem;
}

.sds-history h3,
.dj27-history h3 {
  margin-bottom: 0.8rem;
}

.sds-history .chart,
.dj27-history .chart {
  padding-top: 0.5rem;
}

.line {
  width: 100%;
  height: 100%;
  margin-top: 0.5rem;
}

.psych-content {
  display: flex;
  flex-direction: row;
}

.test-summary {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-right: 2rem;
  margin-right: 1rem;
  border-right: 1px solid rgba(130, 160, 155, 0.2);
  width: 23%;
  min-width: 120px;
  justify-content: space-between;
  padding-top: 1rem;
  padding-bottom: 1rem;
}

.score-circle {
  width: 5rem;
  height: 5rem;
  border-radius: 50%;
  background: linear-gradient(45deg, #eacf19, #ed3f35);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  box-shadow: 0 0 15px rgba(234, 207, 25, 0.5);
  margin-bottom: 0;
  margin-top: 0;
  border: 2px solid rgba(255, 255, 255, 0.3);
  position: relative;
}

.score-value {
  font-size: 1.8rem;
  color: white;
  font-weight: bold;
  line-height: 1;
  text-shadow: 0 0 10px rgba(0, 0, 0, 0.3);
}

.score-label {
  font-size: 0.7rem;
  color: white;
  margin-top: 0.2rem;
  text-shadow: 0 0 5px rgba(0, 0, 0, 0.3);
}

.last-test {
  background-color: rgba(234, 207, 25, 0.1);
  padding: 0.2rem 0.5rem;
  border-radius: 4px;
  border: 1px solid rgba(234, 207, 25, 0.3);
  margin-bottom: 0.5rem;
  width: fit-content;
  max-width: 90%;
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: auto;
}

.test-label {
  font-size: 0.7rem;
  color: #eacf19;
  font-weight: bold;
  text-shadow: 0 0 5px rgba(234, 207, 25, 0.3);
  margin-bottom: 0.2rem;
}

.test-date {
  font-size: 0.7rem;
  color: #eacf19;
  font-weight: bold;
  text-shadow: 0 0 5px rgba(234, 207, 25, 0.3);
}

.psych-details {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: space-around;
}

.status-bar {
  height: 0.5rem;
  background-color: rgba(90, 139, 130, 0.1);
  border-radius: 2px;
  margin: 0 0.5rem;
  overflow: hidden;
  flex: 1;
}

.status-fill {
  height: 100%;
  border-radius: 2px;
  position: relative;
  overflow: hidden;
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0% {
    opacity: 0.7;
  }
  50% {
    opacity: 1;
  }
  100% {
    opacity: 0.7;
  }
}

.status-fill.warning {
  background: linear-gradient(to right, #eacf19, #ed9619);
}

.status-fill.danger {
  background: linear-gradient(to right, #ed9619, #ed3f35);
}

.status-fill.normal {
  background: linear-gradient(to right, #6acca3, #5a8b82);
}

.status-fill.processing {
  background: linear-gradient(to right, #5a8b82, #6ba399);
}

.status-wrapper {
  display: flex;
  align-items: center;
  flex-wrap: nowrap;
  margin-left: 0;
}

.intervention-details {
  margin-left: 0.2rem;
  font-size: 0.65rem;
  color: rgba(45, 58, 56, 0.65);
  font-style: italic;
  white-space: nowrap;
}
</style>