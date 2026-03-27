<template>
  <div class="teacher-view">
    <el-row :gutter="20">
      <el-col :span="24">
        <el-card class="dark-card">
          <div slot="header">
            <span class="tech-text">学生心理测评历史 (全量表)</span>
          </div>
          <el-table :data="records" class="dark-table">
            <el-table-column prop="scaleName" label="测评量表"></el-table-column>
            <el-table-column prop="totalScore" label="得分"></el-table-column>
            <el-table-column prop="resultLevel" label="状态判定">
              <template slot-scope="scope">
                <el-tag :type="scope.row.totalScore > 60 ? 'danger' : 'success'">
                  {{ scope.row.resultLevel }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column prop="createTime" label="测评日期"></el-table-column>
          </el-table>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<style scoped>
.teacher-view {
  background-color: #0b1431; /* 深蓝背景 */
  padding: 20px;
  min-height: 100vh;
}
.dark-card {
  background-color: #111d4a;
  border: 1px solid #1e3a8a;
  color: #fff;
}
.tech-text {
  color: #409EFF;
  font-family: "Orbitron", sans-serif;
  letter-spacing: 1px;
}
/* 修改表格为暗色系 */
.dark-table {
  background-color: transparent !important;
  color: #c0c4cc;
}
::v-deep .el-table th, ::v-deep .el-table tr {
  background-color: #111d4a !important;
  color: #409EFF;
}
</style>