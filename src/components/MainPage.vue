<template>
  <div class="main-container">
    <a-layout>
      <a-layout-header class="header">
        <div class="header-content">
          <h1 class="title">Work Order Management</h1>
          <div class="user-info">
            <span class="role-badge">
              {{ userState.isAdmin ? 'Admin' : 'User' }}
            </span>
            <a-button type="default" @click="handleLogout">
              Logout
            </a-button>
          </div>
        </div>
      </a-layout-header>
      
      <a-layout-content class="content">
        <div class="work-order-section">
          <h2>Work Order List</h2>
          <a-table
            :columns="columns"
            :data-source="workOrders"
            row-key="id"
            bordered
          >
            <template #bodyCell="{ column, record }">
              <template v-if="column.key === 'overtime'">
                <a-tag :color="record.overtime ? 'red' : 'green'">
                  {{ record.overtime ? 'Yes' : 'No' }}
                </a-tag>
              </template>
              <template v-if="column.key === 'actions'">
                <a-button
                  v-if="userState.isAdmin"
                  type="danger"
                  size="small"
                  @click="handleDelete(record.id)"
                >
                  Delete
                </a-button>
              </template>
            </template>
          </a-table>
        </div>
        
        <div class="chart-section">
          <h2>Project Hours Distribution</h2>
          <div ref="chartRef" class="chart-container"></div>
        </div>
      </a-layout-content>
    </a-layout>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted, watch, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { getUserState, logout } from '../stores/user'
import * as echarts from 'echarts'

const router = useRouter()
const userState = getUserState()

const workOrders = reactive([
  { id: '001', project: 'Road Project A', overtime: true, hours: 3.5, created_at: '2024-04-10 10:30' },
  { id: '002', project: 'Bridge Maintenance B', overtime: false, hours: 2, created_at: '2024-04-09 13:00' },
  { id: '003', project: 'Pipeline Fix C', overtime: true, hours: 4.5, created_at: '2024-04-08 08:00' },
  { id: '004', project: 'Bridge Maintenance B', overtime: true, hours: 3, created_at: '2024-04-07 16:45' },
  { id: '005', project: 'Tunnel Cleaning D', overtime: false, hours: 8.1, created_at: '2024-04-03 11:43' }
])

const columns = [
  { title: 'ID', dataIndex: 'id', key: 'id' },
  { title: 'Project', dataIndex: 'project', key: 'project' },
  { title: 'Overtime', dataIndex: 'overtime', key: 'overtime' },
  { title: 'Hours', dataIndex: 'hours', key: 'hours' },
  { title: 'Created At', dataIndex: 'created_at', key: 'created_at' },
  { title: 'Actions', key: 'actions' }
]

const chartRef = ref(null)
let chartInstance = null

function handleLogout() {
  logout()
  router.push('/')
}

function handleDelete(id) {
  const index = workOrders.findIndex(item => item.id === id)
  if (index !== -1) {
    workOrders.splice(index, 1)
  }
}

function getChartData() {
  const projectHours = {}
  workOrders.forEach(order => {
    if (!projectHours[order.project]) {
      projectHours[order.project] = 0
    }
    projectHours[order.project] += order.hours
  })
  return {
    projects: Object.keys(projectHours),
    hours: Object.values(projectHours)
  }
}

function initChart() {
  if (chartRef.value) {
    chartInstance = echarts.init(chartRef.value)
    updateChart()
  }
}

function updateChart() {
  if (!chartInstance) return
  
  const data = getChartData()
  const option = {
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'shadow'
      }
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      containLabel: true
    },
    xAxis: {
      type: 'category',
      data: data.projects,
      axisLabel: {
        rotate: 30
      }
    },
    yAxis: {
      type: 'value'
    },
    series: [
      {
        name: 'Hours',
        type: 'bar',
        data: data.hours,
        itemStyle: {
          color: '#1890ff'
        }
      }
    ]
  }
  chartInstance.setOption(option)
}

function handleResize() {
  chartInstance?.resize()
}

onMounted(() => {
  initChart()
  window.addEventListener('resize', handleResize)
})

onUnmounted(() => {
  window.removeEventListener('resize', handleResize)
  chartInstance?.dispose()
})

watch(workOrders, () => {
  updateChart()
}, { deep: true })
</script>

<style lang="less" scoped>
.main-container {
  min-height: 100vh;
  background: #f0f2f5;
}

.header {
  background: #001529;
  padding: 0 24px;
}

.header-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 100%;
}

.title {
  color: #fff;
  font-size: 20px;
  margin: 0;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 12px;
}

.role-badge {
  background: #1890ff;
  color: #fff;
  padding: 4px 12px;
  border-radius: 4px;
  font-size: 12px;
}

.content {
  padding: 24px;
}

.work-order-section {
  background: #fff;
  padding: 24px;
  margin-bottom: 24px;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.work-order-section h2 {
  margin: 0 0 16px 0;
  font-size: 18px;
}

.chart-section {
  background: #fff;
  padding: 24px;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.chart-section h2 {
  margin: 0 0 16px 0;
  font-size: 18px;
}

.chart-container {
  width: 100%;
  height: 400px;
}
</style>