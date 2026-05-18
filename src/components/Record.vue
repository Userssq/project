<template>
  <div class="container">
    <h1>记录页面</h1>

    <TablePage :tableData="tableData" @edit="handleEdit" @delete="handleDelete">


      <!-- 1. 具名插槽填充 -->
      <!-- vue2 不支持v-slot -->
      <template slot="header">
          <h2 style="color: blue;">这是具名插槽填充的内容</h2>
      </template>

      <!-- 2. 匿名插槽填充 -->
      <!-- 匿名插槽：替换子组件默认按钮区域 -->
      <div style="margin:10px 0">
        <el-button type="success">新增记录</el-button>
        <el-button type="warning">批量导出</el-button>
      </div>


    </TablePage>


  </div>
</template>

<script>
import TablePage from './Table.vue';
export default {
  name: 'RecordPage',
  components: {
    TablePage
  },
  data() {
    return {
      tableData: [
        {
          date: '2016-05-02',
          name: 'A',
          address: '上海市普陀区金沙江路 1518 弄'
        },
        {
          date: '2016-05-04',
          name: 'B',
          address: '上海市普陀区金沙江路 1517 弄'
        },
        {
          date: '2016-05-01',
          name: 'C',
          address: '上海市普陀区金沙江路 1519 弄'
        },
        {
          date: '2016-05-03',
          name: 'D',
          address: '上海市普陀区金沙江路 1516 弄'
        }
      ]

    }
  },
  methods: {
    // 处理编辑操作
    handleEdit(row) {
      this.$message.info('编辑:' + JSON.stringify(row));
    },
    // 处理删除操作
    handleDelete(row) {
      // 删除逻辑
      this.tableData = this.tableData.filter(item => item !== row);
      this.$message.info('删除:' + JSON.stringify(row));
    }
  }
}
</script>

<style scoped></style>
