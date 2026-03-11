<template>
  <div>
    <MyShouye_ding  
    :isLogin="isLogin" 
    :userInfo="userInfo" />
  <router-view/>
  </div>
</template>

<script>
import MyShouye_ding from './components/shouye/MyShouye_ding';
export default {  
  name:'App',
  isLogin:false,
  userInfo:{},
  components:{MyShouye_ding},
  data(){
    return {
    }
  },
  created(){
    this.checkLoginStatus()
    // 专门负责监听，一旦监听到user-login-changed，就执行this.checkLoginStatus方法
    window.addEventListener('user-login-changed', this.checkLoginStatus)
  },
  methods: {
    checkLoginStatus() {
      const token = localStorage.getItem('token')
      const userStr = localStorage.getItem('userInfo')
      
      //&&并且的意思，表示两边都成立的时候
      if (token && userStr) {
        this.isLogin = true
        this.userInfo = JSON.parse(userStr)
        console.log('已登录用户:', this.userInfo.username)
      } else {
        this.isLogin = false
        this.userInfo = {}
      }
    }
}
}
</script>

<style>

</style>
