<template>
    <div class="container">
        <!--1.具名插槽---->
        <slot name="header">
            <h2>这是记录页面的头部内容</h2>
        </slot>
        <!--2.匿名插槽---->
        <slot>
            <p>这是记录页面的默认按钮</p>
        </slot>


        <!-- el-table 表格 -->
        <!-- slot -->
        <!-- 数据 -->
        <el-table :data="tableData" border style="width: 100%;">
            <!-- 表格列表 -->
            <el-table-column type="index" label="序号" width="80">
                <!-- 修改表格标题或内容样式 -->
                <!-- slot 具名插槽 -->
                <template slot="header">
                    <span style="color: #409EFF;">序号</span>
                </template>
                <template slot="cell" slot-scope="scope">
                    <span style="color: #67C23A;">{{ scope.$index + 1 }}</span>
                </template>
            </el-table-column>
            <el-table-column prop="date" label="日期" width="180">
                <template slot="header">
                    <span style="color: #409EFF;">日期</span>
                </template>
            </el-table-column>
            <el-table-column prop="name" label="姓名" width="180">
                <template slot="header">
                    <span style="color: #409EFF;">姓名</span>
                </template>
            </el-table-column>
            <el-table-column prop="address" label="地址" width="300">
                <template slot="header">
                    <span style="color: #409EFF;">地址</span>
                </template>
            </el-table-column>

            <!-- 操作列 -->
            <!-- 作用域插槽 -->
            <el-table-column label="操作" width="220">
                <!-- slot -->
                <template slot-scope="scope">
                    <el-button size="mini" type="primary" @click="handleEdit(scope.row)">编辑</el-button>
                    <el-button size="mini" type="danger" @click="handleDelete(scope.row)">删除</el-button>
                </template>
            </el-table-column>
        </el-table>
    </div>
</template>

<script>

export default {
    name: 'TablePage',
    props: {
        tableData: {
            type: Array,
            default: () => []
        }
    },
    methods: {
        // 处理编辑操作
        handleEdit(row) {
            this.$message.info('编辑:' + JSON.stringify(row));
            this.$emit('edit', row); // 触发父组件的 edit 事件，并传递当前行数据
        },
        // 处理删除操作
        handleDelete(row) {
            // 删除逻辑
            this.tableData = this.tableData.filter(item => item !== row);
            this.$message.info('删除:' + JSON.stringify(row));
            this.$emit('delete', row); // 触发父组件的 delete 事件，并传递当前行数据
        }
    }
}

</script>
