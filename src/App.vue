<template>
  <div class="login-page">
    <div class="login-box">
      <h1 class="main-title">{{ title }}</h1>
      <h2>App</h2>
      <RecordPage/>
      <!-- <h2>用户名: {{ user.name }}</h2>
      <h2>密码: {{ user.password }}</h2>
      <h2>用户类型: {{ user.type }}</h2> -->
      <!-- 3.使用组件 -->
      <!-- 父组件向子组件传递数据 -->
      <!-- :title和 不带title的区别 -->
      <!-- 带冒号表示绑定的是变量，不带冒号表示传递的是字符串 -->
      <!-- "''" 表示字符串 -->
       <!-- @update:user 事件监听 -->
      <LoginPage v-if="!showRegister" :title="'Login'" :user="user" :val="[1,'123']" @update:user="handleUpdateUser"/>
      <!-- 2.配置传递子组件的数据 -->
      <!-- 5.绑定监听的事件 -->
      <RegisterPage v-else :title="'Register'" :user="user" @update:user="handleUpdateUser"/>
      <!-- 组件间数据传递 -->
      <!-- 父组件向子组件传递数据 -->
      <!-- 数据自动同步 -->

      <!-- 子组件向父组件传递数据 -->
      <!-- 通过自定义事件 update:user 将子组件的数据传递给父组件 -->
      <!-- 需要子组件主动触发事件 this.$emit('event', data) -->

      <!-- 子组件向子组件传递数据 -->
      <!-- 通过父组件作为中介，子组件A触发事件传递数据给父组件，父组件接收数据后再传递给子组件B -->
      <!-- 需要父组件监听子组件A的事件，并将数据传递给子组件B -->

      <el-button type="text" @click="showRegister = !showRegister" style="display: block; margin: 20px auto">
        {{ !showRegister ? "没有账号？点击注册" : "已有账号？点击登录" }}
      </el-button>
    </div>
  </div>
</template>


<script>

// 1.引入组件
import LoginPage from './components/Login.vue';
import RecordPage from './components/Record.vue';
import RegisterPage from './components/Register.vue';
export default {
  name: 'App',
  // 2.注册组件
  components: {
    LoginPage,
    RegisterPage,
    RecordPage
  },
  data() {
    return {
      title: "管理系统项目",
      showRegister: true,
      user:{
        name: "admin",
        password: "123456",
        type: "admin"
      }
    }
  },
  methods:{
      // 父组件更新用户信息，触发父组件更新
      // 6.处理主组件更新
      handleUpdateUser(newUser) {
        this.user.name = newUser.username; // 更新父组件的数据，触发父组件更新
        this.user.password = newUser.password; // 更新父组件的数据，触发父组件更新
        this.user.type = newUser.type; // 更新父组件的数据，触发父组件更新
      }
    },
    created() {
      console.log("App组件创建了");
  },
  updated() {
    console.log("App组件更新了");
    // 组件更新了：数据发生变化，在Login.vue
    // console.log(this.loginForm);
  },
  beforeDestroy(){
    console.log("App组件即将销毁");
  },
  destroyed(){
    console.log("App组件销毁了");
  }
}
</script>

<style scoped>
.login-page {
  width: 100vw;
  height: 100vh;
  background: #f5f5f5;
  display: flex;
  align-items: center;
  justify-content: center;
}

.login-box {
  width: 450px;
  padding: 30px;
  background: white;
  border-radius: 8px;
  box-shadow: 0 0 10px #ccc;
}

.main-title {
  text-align: center;
  font-size: 26px;
  color: #333;
  margin-bottom: 10px;
}

.err-tip {
  color: red;
  font-size: 12px;
  margin: 10px 0;
}

.toggle-btn {
  margin-top: 20px;
  display: block;
  margin-left: auto;
  margin-right: auto;
}
</style>

