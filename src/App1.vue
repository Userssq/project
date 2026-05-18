<!--template-->
<!--html-->
<template>
  <div id="app">
   <h1>this is a vue project</h1>
   <!--插值表达式-->
    <!--绑定数据-->
    <!-- 变量 -->
    <p>{{ msg }}</p>
    <!-- 字符串 -->
    <p>{{ "msg" }}</p>
    <!-- 打印数字2 -->
     <p>{{ "2" }}</p>
     <p>{{ 2 }}</p>
     <p>{{ val }}</p>

     <!-- 打印1+1 -->
      <!-- 表达式运算 -->
      <!-- 数字运算 -->
     <p>{{ 1+1 }}</p>  
     <!-- 字符拼接  -->
     <p>{{ "1"+"1" }}</p>
     <!-- 字符串和数字拼接 -->
     <p>{{ "1"+1 }}</p>
     <!-- 字符串和变量拼接 -->
     <p>{{ "姓名:"+name }}</p>
     <!-- 逻辑运算表达式 -->
      <p>{{ 1>2 ? "1大于2":"1不大于2" }}</p>
  </div>
</template>

<!--script-->
<!--javascript-->
<script>
//导出模块
export default {
  //组件名称
  name:'App',
  //组件数据(函数)
  data(){
    //返回值(JSON对象)
    return {
      msg:"hello world",
      val:2,
      name:"姚雨洁",
    }
  },
  //生命周期钩子函数
  //组件创建之前
  beforeCreate(){
    console.log("beforeCreate");
    console.log(this.$el);
    console.log(this.$data);
    console.log(this.msg);
  },
  //组件创建之后
  created(){
    console.log("created");
    console.log(this.$el);
    console.log(this.$data);
    console.log(this.msg);
  },
  //组件挂载之前
  beforeMount(){
    console.log("beforeMount");
    console.log(this.$el);
    console.log(this.$data);
    console.log(this.msg);
  },
  //组件挂载之后
  mounted(){
    console.log("mounted");
    console.log(this.$el);
    console.log(this.$data);
    console.log(this.msg);
  },
  //组件更新之前
  beforeUpdate(){
    console.log("beforeUpdate");
    console.log(this.$el);
    console.log(this.$data);
    console.log(this.msg);
  },
  //组件更新之后
  updated(){
    console.log("updated");
    console.log(this.$el);
    console.log(this.$data);
    console.log(this.msg);
  },
  //组件销毁之前
  beforeDestroy(){
    console.log("beforeDestroy");
    console.log(this.$el);
    console.log(this.$data);
    console.log(this.msg);
  },
  //组件销毁之后
  destroyed(){
    console.log("destroyed");
    console.log(this.$el);
    console.log(this.$data);
    console.log(this.msg);
  },




}
</script>

<!--style-->
<!--css-->
<style>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
  margin-top: 60px;
}
</style>
