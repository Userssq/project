<template>
    <div>
        <h2>注册页面</h2>
        <!--注册表单-->
        <!--model属性绑定表单数据对象-->
        <!--rules属性绑定表单验证规则对象-->
        <!--ref属性用于给表单组件注册一个引用，以便在其他地方通过this.$refs.获取表单组件实例对象-->
        <el-form :model="registerForm" :rules="rules" ref="registerForm" lable-width="80px">
            <el-form-item label="用户名" prop="username">
                <el-input v-model="registerForm.username"></el-input>
            </el-form-item>

            <el-form-item label="密码" prop="password">
                <el-input v-model="registerForm.password"></el-input>
            </el-form-item>

            <el-form-item label="确认密码" prop="confirmPassword">
                <el-input v-model="registerForm.confirmPassword"></el-input>
            </el-form-item>

            <el-form-item label="用户角色">
                <el-radio-group v-model="registerForm.type">
                    <el-radio v-for="item in typeList" :key="item.value" :label="item.value">
                        {{ item.lable }}
                    </el-radio>
                </el-radio-group>
            </el-form-item>

            <el-form-item>
                <el-button type="primary" @click="handleRegister">注册</el-button>
                <el-button @click="handleReset">重置</el-button>
                <el-button @click="handleBack">返回登录</el-button>
            </el-form-item>
        </el-form>
    </div>
</template>

<script>
export default {
    //error Component must have a name property
    name: 'RegisterPage',
    data() {
        return {
            // 注册表单数据
            registerForm: {
                username: "",
                password: "",
                confirmPassword: "",  //确认密码
                type: ""
            },
            // 用户类型列表
            typeList: [
                { lable: '普通用户', value: "user" },
                { lable: '游客', value: "visitor" },
            ],
            // 表单验证规则
            rules: {
                username: [
                    { required: true, message: "请输入用户名", trigger: "blur" },
                    { min: 3, max: 5, message: "长度在 3-10 个字符", trigger: "blur" }
                ],
                password: [
                    { required: true, message: "请输入密码", trigger: "blur" },
                    { min: 6, max: 10, message: "长度在 6-20 个字符", trigger: "blur" }
                ],
                confirmPassword: [
                    { required: true, message: "请输入确认密码", trigger: "blur" },
                    { min: 6, max: 10, message: "长度在 6-20 个字符", trigger: "blur" },
                    // 自定义验证规则
                    // 第一个参数为输入的值
                    // value为输入的值
                    // callback为校验成功或者失败的回调函数
                    {
                        validator: (rule, value, callback) => {
                            if (value !== this.loginForm.password) {
                                callback(new Error("两次输入的密码不一致"))
                            } else {
                                callback();
                            }
                        }, trigger: "blur"
                    }
                ]
            }
        }
    },
    methods: {
        //处理注册逻辑
        handleRegister() {
            // 表单验证
            this.$refs.registerForm.validate(valid => {
                if (valid) {
                    // 验证成功
                    this.$message("注册成功")
                    //返回登录页面
                } else {
                    console.log("注册失败");
                    return false;
                }
            });
        },
        // 重置表单
        handleReset() {
            this.$refs.registerForm.resetFields();
        },
        // 返回登录页面
        handleBack() {
            this.$message("返回登录页面，请稍后...");
            // 返回登录界面(待补充)
        }
    }
}
</script>
