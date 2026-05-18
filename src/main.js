//main.js
//入口文件
import Vue from 'vue'
//import App from './App.vue'
//引入组件
import Manage from './Manage.vue'

//引入element-ui组件库
import ElementUI from 'element-ui';
import 'element-ui/lib/theme-chalk/index.css';

//使用element-ui组件库
Vue.use(ElementUI);

Vue.config.productionTip = false

new Vue({
  render: h => h(Manage),
}).$mount('#app')
