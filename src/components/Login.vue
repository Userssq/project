<template>
  <div>
    <h2> 用户登录 </h2>
    <!-- v-if -->
    <div v-if="isLogin">
      <!-- 列表渲染 -->
      <!-- v-for -->
      <!-- v-bind绑定 通常省略成: 一个冒号-->
      <!-- <li v-for="item in typeList" :key="item.value">
          {{ item.label }} - {{ item.value }}
        </li> -->

      <!-- element-ui的表单组件 -->
      <!-- model 属性用于绑定表单数据对象 -->
      <!-- rules 属性用于指定表单的校验规则 -->
      <!-- ref 属性用于给表单组件注册一个引用，以便在其他地方通过 this.$refs 访问表单实例 -->
      <el-form :model="loginForm" :rules="rules" ref="loginForm" label-width="80px">

        <!-- 用户名 -->
        <el-form-item label="用户名" prop="username">
          <!-- 数据的双向绑定v-model -->
          <el-input v-model="loginForm.username" placeholder="请输入用户名"></el-input>
        </el-form-item>

        <!-- 密码 -->
        <el-form-item label="密 码" prop="password">
          <!-- 数据的双向绑定v-model -->
          <el-input v-model="loginForm.password" placeholder="请输入密码" type="password"></el-input>
        </el-form-item>

        <!-- 用户角色选择 -->
        <el-form-item label="用户角色">
          <!-- 数据的双向绑定v-model -->
          <el-radio-group v-model="loginForm.type">
            <el-radio v-for="item in typeList" :key="item.value" :label="item.value">
              {{ item.label }}
            </el-radio>
          </el-radio-group>
        </el-form-item>

        <el-form-item>
          <!-- v-on 元素绑定事件 -->
          <!-- 如果无参情况，可以省略括号 -->
          <!-- v-on: 省略成 @ -->
          <el-button type="primary" @click="handleLogin">登录</el-button>
          <el-button @click="handleReset">重置</el-button>
          <el-button @click="handleRegister">注册</el-button>
        </el-form-item>
      </el-form>
    </div>
    <!-- v-else -->
    <!-- 与之相对于的v-if -->
    <div v-else-if="isRun" class="maintain-tip">
      用户登录模块正在维护中，请稍后再试...
    </div>
    <div v-else class="maintain-tip">
      系统停止运营！
    </div>
    <!-- v-show -->
    <!-- 使用CSS中的display属性 none 不显示但是元素渲染 占据空间 -->
    <!-- v-if/show -->
    <!-- v-if消耗大，v-show消耗小 -->
    <!-- 不经常切换隐藏/显示时使用v-if， 否则使用v-show -->
    <div v-show="isLogin">
      <h3>用户登录提示</h3>
    </div>
  </div>
</template>

<script>
export default {
  name: 'LoginPage',
  data() {
    return {
      isLogin: true,
      isRun: false,
      typeList: [
        { label: '管理员', value: "admin" },
        { label: '普通用户', value: "user" },
        { label: '游客', value: "visitor" }
      ],
      // 登录表单数据
      loginForm: {
        username: "",
        password: "",
        type: "admin"
      },
      // 表单验证规则
      rules: {
        username: [
          { required: true, message: "请输入用户名", trigger: "blur" },
          { min: 3, max: 10, message: "长度必须在3-10之间", trigger: "blur" }
        ],
        password: [
          { required: true, message: "请输入密码", trigger: "blur" },
          { min: 6, max: 20, message: "长度必须在6-20之间", trigger: "blur" }
        ]
      }
    }
  },
  methods: {
    // 定义方法
    // v-on:click="handleLogin" 事件绑定
    // 处理登录
    handleLogin() {
      this.$refs.loginForm.validate((valid) => {
        if (valid) {
          // 校验成功
          if (this.loginForm.username === "admin" && this.loginForm.password === "123456") {
            // 登录成功
            let msg = ''
            switch (this.loginForm.type) {
              case "admin": msg = "管理员登录成功"; break;
              case "user": msg = "普通用户登录成功"; break;
              case "visitor": msg = "游客登录成功"; break;
            }
            this.$message.success(msg);
          } else {
            // 登录失败
            this.$message.error("登录失败，请检查输入信息");
          }
        } else {
          // 校验失败
          this.$message.error("登录失败，请检查输入信息");
        }
      });
    },
    handleReset() {
      this.$refs.loginForm.resetFields();
      this.$message.info("表单已重置");
    },
    handleRegister() {
      this.$message.info("注册功能正在开发中...");
    }
  },
  beforeCreate() {
    console.log("Login组件即将创建");
  }, 
  created() {
    console.log("Login组件创建完成");
    console.log("Login组件的数据:", this.loginForm);
    console.log("Login组件的DOM元素:", this.$el); // 组件创建完成时，DOM元素还未挂载，所以是undefined
  },
  beforeMount() {
    console.log("Login组件即将挂载");
    console.log("Login组件的数据:", this.loginForm);
    console.log("Login组件的DOM元素:", this.$el); // 组件即
  },
  mounted() { 
    console.log("Login组件挂载完成");
    console.log("Login组件的数据:", this.loginForm);
    console.log("Login组件的DOM元素:", this.$el); // 组件挂
  },
  beforeUpdate() {
    console.log("Login组件即将更新");
    console.log("Login组件的数据:", this.loginForm);
    console.log("Login组件的DOM元素:", this.$el);
  },
  updated() {
    console.log("Login组件更新了");
    console.log("Login组件的数据:", this.loginForm);
    console.log("Login组件的DOM元素:", this.$el);
  },
  beforeDestroy() {
    console.log("Login组件即将销毁");
    console.log("Login组件的数据:", this.loginForm);
    console.log("Login组件的DOM元素:", this.$el);
  },
  destroyed() {
    console.log("Login组件销毁了");
    console.log("Login组件的数据:", this.loginForm);
    console.log("Login组件的DOM元素:", this.$el);
  }
}
</script>

<style scoped>
.maintain-tip {
  color: orange;
  padding: 40px 0;
  text-align: center;
}
</style>

