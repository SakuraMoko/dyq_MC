<template>
  <div class="register-container">
    <!-- 背景图 -->
    <div class="background"></div>
    
    <!-- 注册框 -->
    <div class="register-box">
      <h2>注册博客</h2>
      <form>
        <!-- 用户名 -->
        <div class="input-group">
          <label>用户名</label>
          <input type="text" v-model="username" placeholder="请输入用户名">
        </div>
        
        <!-- 邮箱 -->
        <div class="input-group">
          <label>邮箱</label>
          <input type="email" v-model="email" placeholder="请输入邮箱">
        </div>
        
        <!-- 验证码（邮箱+验证码一行） -->
        <div class="input-group code-group">
          <input type="text" v-model="code" placeholder="请输入验证码">
          <button class="code-btn" @click="cyzm"  :disabled="codeBtnDisabled">{{ yzm }}</button>
        </div>
        
        <!-- 密码 -->
        <div class="input-group">
          <label>密码</label>
          <input type="password" v-model="password" placeholder="请输入密码">
        </div>
        
        <!-- 确认密码 -->
        <div class="input-group">
          <label>确认密码</label>
          <input type="password" v-model="confirmPassword" placeholder="请再次输入密码">
        </div>
        
        <!-- 注册按钮 -->
        <button class="register-btn" @click="yz_MCRegister">注册</button>
      </form>
      
      <!-- 跳转登录 -->
      <a class="login-link" @click="logie">已有账号？点击登录</a>
    </div>
  </div>
</template>

<script>
import axios from 'axios'
export default {
  name: 'MyRegister',
  data() {
    return {
      username: '',
      email: '',
      code: '',
      password: '',
      confirmPassword: '',
      Allpassword:'',
      yzm:'获取验证码',
      codeBtnDisabled:false,
      daojishi:60,
      time:null
    }
  },
  methods :{
    MCRegister() {
      // if (!this.username){
      //   alert("需要填写用户名哦")
      // }
      let error=[]
      if(!this.username){
         error.push("用户名") 
      }
      if(!this.email){
        error.push("邮箱")
      } 
      if(!this.password){
        error.push("密码")
      } 
      if(!this.code){
        error.push("验证码")
      } 
      //join类似于两个字符串拼接中间拼接的是什么
      if(error.length >0){
        alert("请完善:  "+error.join(' '))
        return false
      }
      return true
  },
    async yz_MCRegister(){
        const rere= this.MCRegister()
        if (!rere) {
          return 
    }
        if (this.password !== this.confirmPassword){
          alert("两次密码不相同")
          return
      }
      this.Allpassword = this.password
        console.log("准备发送的数据:", {
        username: this.username,
        password: this.Allpassword,
        code: this.code,
        email: this.email
    })
    try{
          const res = await axios.post("http://localhost:8000/login/register/",
          {
            username:this.username,
            password:this.Allpassword,
            email:this.email
          })
            if(res.data.success){
              alert("验证成功马上跳转登录页面")
              this.$router.push("/")
              return
            }else{
              alert(res.data.message)
              return
            }
        }catch(error){
          console.log("错误")
    }
    try{
      const MCcode = await axios.post("http://localhost:8000/login/MCemail/",
        {
          code:this.code,
          email:this.email
        })
        alert(MCcode.data.message)
    }catch(error){
        console.log("出错啦")
    }
    return true
    },
    startjishiqi(){
      // 启用灰色按钮
      this.codeBtnDisabled = true
      this.yzm=`${this.daojishi}秒后重新获取`
      // 每秒执行以下代码，存储再timer中
      this.time = setInterval(() =>{
        this.daojishi--
        this.yzm=`${this.daojishi}秒后重新获取`
        // 小于0时关闭计时
        if (this.daojishi<=0){
          this.resetdaoji() 
        }
      },1000)
    },
    resetdaoji(){
      // 判断timer是否存在
      if (this.time){
        // 清除计时器
        clearInterval(this.time)
        // 重置
        this.time = null
      }
      this.codeBtnDisabled = false
      this.codeBtnText = '获取验证码'
      this.daojishi= 60 
    },
    async cyzm() {
      // console.log("被点击了")'
      if(!this.email){
        alert("请填写邮箱")
        return
      }
      this.startjishiqi()
      try{
        const res = await axios.post("http://localhost:8000/login/test-email/",
          {
            email:this.email,
            code:this.code
          })
          // console.log('yes',res.data)
          alert(res.data)
      }catch(error){
        console.log("no")
        this.resetdaoji()
      }
    },
  logie() {
    this.$router.push("/")
  },
}
}
</script>

<style scoped>
/* 整个容器占满屏幕 */
.register-container {
  width: 100vw;
  height: 100vh;
  position: relative;
  overflow: hidden;
}

/* 背景图层 */
.background {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-image: url('@/assets/1.png');
  background-size: cover;
  background-position: center;
  filter: blur(3px);
  transform: scale(1.1);
}

/* 注册框 - 居中 + 透明效果 */
.register-box {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  
  width: 400px;
  padding: 40px;
  
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(10px);
  border-radius: 10px;
  box-shadow: 0 0 20px rgba(0, 0, 0, 0.2);
  
  z-index: 1;
}

/* 标题样式 */
.register-box h2 {
  text-align: center;
  margin-bottom: 30px;
  color: #333;
}

/* 输入框组 */
.input-group {
  margin-bottom: 20px;
}

.input-group label {
  display: block;
  margin-bottom: 5px;
  color: #555;
  font-size: 14px;
}

.input-group input {
  width: 100%;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 5px;
  font-size: 16px;
  box-sizing: border-box;
}

.input-group input:focus {
  outline: none;
  border-color: #007bff;
  box-shadow: 0 0 5px rgba(0, 123, 255, 0.3);
}

/* 验证码组 - 输入框和按钮在一行 */
.code-group {
  display: flex;
  gap: 10px;
}

.code-group input {
  flex: 1;
}

.code-btn {
  width: 100px;
  padding: 10px;
  background-color: #4caf50;
  color: white;
  border: none;
  border-radius: 5px;
  font-size: 14px;
  cursor: pointer;
  white-space: nowrap;
}

.code-btn:hover {
  background-color: #45a049;
}

/* 注册按钮 */
.register-btn {
  width: 100%;
  padding: 12px;
  background-color: #007bff;
  color: white;
  border: none;
  border-radius: 5px;
  font-size: 16px;
  cursor: pointer;
  transition: background-color 0.3s;
  margin-top: 10px;
}

.register-btn:hover {
  background-color: #0056b3;
}

/* 跳转登录链接 */
.login-link {
  display: block;
  text-align: center;
  margin-top: 15px;
  color: #4caf50;
  text-decoration: none;
  cursor: pointer;
}

.login-link:hover {
  text-decoration: underline;
}
</style>