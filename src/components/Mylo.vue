<template>
  <div class="login-container">
    <!-- 背景图 -->
    <div class="background"></div>
    
    <!-- 登录框 -->
    <div class="login-box">
      <h2>登录博客</h2>
      <!--@submit.prevent="handleLogin"-->
      <form>
        <div class="input-group">
          <label>用户名</label>
          <input type="text" v-model.trim="username" placeholder="请输入用户名">
        </div>
        <div class="input-group">
          <label>密码</label>
          <input type="password" v-model.trim="password" placeholder="请输入密码">
        </div>
        <button @click='tiaozhuan_test'>登录</button>
      </form>
      <a @click="MyRegister" class="register-link">没有账号？点击注册</a>
    </div>
  </div>
</template>

<script>
import axios from 'axios'

export default {
    name:'MyLogin',
    data () {
      return {
      username:'',
      password:''
      }
    },
    methods:{
      // tiaozhuanblog(){
      //   this.$router.push('/blog')
      // },
      async tiaozhuan_test() {
        // this.$router.push('/blog')
        if (!this.username){
          alert("请输入用户名")
          return 
        }
        if(!this.password){
          alert("请输入密码")
          return 
        }
        try{
          const res = await axios.post("http://localhost:8000/login/",{
          username:this.username,
          password:this.password
        })
        console.log('yes',res.data)

        if (res.data.status === true){
            alert(res.data.success)
            const token = res.data.token
            const userInfo = {
            username:res.data.username  
        }
        // 存起来
          // localStorage.setItem('userInfo', JSON.stringify(userInfo))          localStorage.setItem('token',token)          
          console.log("接收的token",token)
          localStorage.setItem('token',token)
          localStorage.setItem('userInfo',JSON.stringify(userInfo))
          console.log("接收的用户",userInfo)
          console.log('存储的token:', localStorage.getItem('token'))

          // 通知所有组件 (new Event创建一个消息，消息内容是user-login-changed) 
          window.dispatchEvent(new Event('user-login-changed'))
          // 等待vue把页面更新好后执行
          this.$nextTick(() => {
        // 再次确认token存在
          const checkToken = localStorage.getItem('token')
          if (checkToken) {
            console.log('token确认存在，跳转')
            this.$router.push('/blog')
          } else {
            console.log('token还没存好，等50ms再试')
            setTimeout(() => {
            }, 50)
          }
        })

      }else{
        alert(res.data.success)
      }
        
        }catch(error){
          console.log(error)
          alert(error)
          return
        }
      },
      MyRegister(){
        this.$router.push('/Register')
      }
    }
}
</script>


<style scoped>
/* 整个容器占满屏幕 */
.login-container {
  width: 100vw;
  height: 100vh;
  position: relative;
  overflow: hidden;
}

/* 背景图层 - 你放自己喜欢的图 */
.background {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-image: url('@/assets/1.png');  /* 改成你的图片路径 */
  background-size: cover;
  background-position: center;
  filter: blur(3px);  /* 背景模糊一点，让登录框更明显 */
  transform: scale(1.1);  /* 稍微放大，避免模糊后露出白边 */
}

/* 登录框 - 居中 + 透明效果 */
.login-box {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);  /* 这五行就是让元素居中 */
  
  width: 400px;
  padding: 40px;
  
  background: rgba(255, 255, 255, 0.9);  /* 白色半透明，0.9是不透明度 */
  backdrop-filter: blur(10px);  /* 毛玻璃效果，让后面的背景更模糊 */
  border-radius: 10px;
  box-shadow: 0 0 20px rgba(0, 0, 0, 0.2);  /* 一点阴影，更有层次 */
  
  z-index: 1;  /* 让登录框在背景上面 */
}

/* 标题样式 */
.login-box h2 {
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
  box-sizing: border-box;  /* 让padding不影响宽度 */
}

.input-group input:focus {
  outline: none;
  border-color: #007bff;
  box-shadow: 0 0 5px rgba(0, 123, 255, 0.3);
}

/* 登录按钮 */
button {
  width: 100%;
  padding: 12px;
  background-color: #007bff;
  color: white;
  border: none;
  border-radius: 5px;
  font-size: 16px;
  cursor: pointer;
  transition: background-color 0.3s;
}

button:hover {
  background-color: #0056b3;
}

.register-link {
  display: block;        /* 让它独占一行 */   /* 文字居中 */
  margin-top: 15px;      /* 和上面的按钮拉开距离 */
  color: #405bb3;        /* 绿色 */
  text-decoration: none; /* 去掉下划线 */
  cursor: pointer;       /* 鼠标变手 */
}

.register-link:hover {
  text-decoration: underline;  /* 悬停时加下划线 */
}

</style>