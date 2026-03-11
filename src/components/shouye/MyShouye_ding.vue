<template>
  <header class="site-header">
    <div class="header-container">
      <!-- 左侧：Logo -->
      <div class="logo">
        <a >MC 百科</a>
      </div>
      
      <!-- 导航菜单 - 绝对居中 -->
      <nav class="main-nav">
        <ul>
          <li 
            v-for="(item) in Mytop_mc"
            :key="item.id"
          >
            <router-link :to="item.path" tag="li">
              <a :class="{active:item.active}">{{ item.title }}</a>
            </router-link>
          </li>
        </ul>
      </nav>

      <!-- 右侧：搜索栏 + 登录/注册 -->
      <div class="right-section">
        <div class="user-actions" v-if="!isLogin">
          <a href="" @click="login" class="login-btn">登录</a>
          <span class="separator">/</span>
          <a href="" class="register-btn">注册</a>
        </div>

          <div class="user-dropdown" v-else>
            <div class="dropdown-trigger" @click="toggleDropdown">
              <!-- <span class="username">{{ userInfo.username }}</span> -->
              <!-- <span class="arrow">▼</span> -->
          </div>

        <!-- <div class="dropdown-menu" v-show="showDropdown">
          <a href="/profile" class="dropdown-item">个人首页</a>
          <a href="/settings" class="dropdown-item">设置</a>
          <div class="dropdown-divider"></div>
          <a href="javascript:void(0)" @click="logout" class="dropdown-item logout">退出登录</a>
        </div> -->

        <el-dropdown>
          <span class="my-dropdown-link">
            <span class="username-large" >{{ userInfo.username }}</span>
            <i class="el-icon-arrow-down el-icon--right"></i>
          </span>
          <el-dropdown-menu slot="dropdown">
            <el-dropdown-item>首页</el-dropdown-item>
            <!-- <el-dropdown-item>狮子头</el-dropdown-item>
            <el-dropdown-item>螺蛳粉</el-dropdown-item> -->
            <el-dropdown-item disabled>设置</el-dropdown-item>
            <el-dropdown-item divided @click.native="del_token">退出登入</el-dropdown-item>
          </el-dropdown-menu>
        </el-dropdown>

          <div class="search-bar">
            <input type="text" placeholder="搜索...">
            <button>🔍</button>
          </div>
        </div>
      </div>
    </div>
  </header>
</template>

<script>
import Mytop_mc from '../data/Mytop'
export default {
  name: 'MyShouye_ding',
//   mounted() {
//   console.log('当前路由：', this.$route)
// },
  props:{isLogin:{
    type:Boolean,
    default:false
  }, userInfo:{
    type:Object,
    default: () => ({})
  }},
  watch: {
    '$route': {
      handler(to){
        // console.log("跳转啦",to.path,from)
        // 菜单绿色
        const currentPath = to.path
        this.Mytop_mc.forEach(item =>{
          if(item.path === currentPath){
            item.active =true
          } else{
            item.active=false
          }
        })
      },
      immediate: true
    },
  },
  data () {
    return {
      Mytop_mc: Mytop_mc,
      showDropdown:false
    }
  },
  methods:{
  del_token(){
    console.log("查询到token为",localStorage.getItem('token'))
    localStorage.removeItem("token")
    localStorage.removeItem("userInfo")
    console.log('token已删除:', localStorage.getItem('token'))
    this.$router.replace('/Login')
    this.$parent.checkLoginStatus()

      // this.$route.push('/')
    }, 
  logout(){

    },
  toggleDropdown(){
    this.showDropdown = !this.showDropdown
    console.log('下拉菜单状态:', this.showDropdown)
    },
    login() {
      this.$router.push('/blog')
    },
    
    register() {
      // this.$router.push('/')
    },
  },
}
</script>

<style scoped>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

.site-header {
  background-color: #2d2d2d;
  color: #fff;
  font-family: Arial, sans-serif;
  border-bottom: 3px solid #4caf50;
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  width: 100%;
  min-width: 900px;
  overflow-x: auto;
}

:global(body) {
  padding-top: 63px;
  margin: 0;
  min-width: 900px;
  overflow-x: auto;
}

.header-container {
  max-width: 1400px;
  min-width: 900px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 60px;
  padding: 0 20px;
  position: relative;
  background-color: #2d2d2d;
}

/* Logo样式 - 靠左 */
.logo {
  display: flex;
  align-items: center;
  height: 100%;
  flex-shrink: 0;
  z-index: 2;
  width: 300px;
}

.logo a {
  color: #fff;
  text-decoration: none;
  font-size: 20px;
  font-weight: bold;
  background-color: #4caf50;
  padding: 8px 15px;
  border-radius: 4px;
  transition: background-color 0.3s;
  line-height: 1;
  display: inline-block;
  white-space: nowrap;
}

.logo a:hover {
  background-color: #45a049;
}

/* 导航菜单 - 绝对居中 */
.main-nav a {
  color: #fff;
  text-decoration: none;
  padding: 0 2px;
  font-size: 15px;
  border-radius: 4px;
  transition: all 0.3s;
  line-height: 36px;
  display: inline-block;
  white-space: nowrap;
  cursor: pointer;
  position: relative;  /* 确保在导航区域内 */
  z-index: 11;  /* 确保链接本身在最高层 */
  position: relative;
   right: 150px;
  
}

.main-nav ul {
  display: flex;
  list-style: none;
  gap: 2px;
  margin: 0;
  padding: 0;
  align-items: center;
  height: 100%;
}

.main-nav li {
  height: 100%;
  display: flex;
  align-items: center;
}

.main-nav a {
  color: #fff;
  text-decoration: none;
  padding: 0 12px;
  font-size: 15px;
  border-radius: 4px;
  transition: all 0.3s;
  line-height: 36px;
  display: inline-block;
  white-space: nowrap;
  cursor: pointer;
}

.main-nav a.active,
.main-nav a:hover {
  background-color: #4caf50;
  color: white;
}

/* 右侧区域 - 靠右 */
.right-section {
  display: flex;
  align-items: center;
  gap: 20px;
  height: 100%;
  z-index: 5;  /* 降低右侧区域的层级 */
  
}

/* 搜索栏样式 */
.search-bar {
  display: flex;
  width: 250px;
  height: 36px;
  border: 1px solid #555;
  border-radius: 18px;
  overflow: hidden;
  background-color: #fff;
  margin-right: -700px;
  transform: translateX(calc(-300px));
  /* margin-left:200px */
  margin-top: -18px;
}

.search-bar input {
  flex: 1;
  border: none;
  padding: 0 12px;
  outline: none;
  font-size: 14px;
}

.search-bar button {
  width: 40px;
  border: none;
  background: #4caf50;
  color: white;
  cursor: pointer;
  font-size: 16px;
}

.search-bar button:hover {
  background: #45a049;
}

/* 用户操作按钮 */
.user-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  white-space: nowrap;
  flex-shrink: 0;
  margin-top: -5px;
}

.login-btn,
.register-btn {
  color: #ffffff;
  text-decoration: none;
  font-size: 15px;
  padding: 0;
  line-height: 36px;
  display: inline-block;
  transition: color 0.3s;
  white-space: nowrap;
  cursor: pointer;
}

.login-btn:hover,
.register-btn:hover {
  color: #4caf50;
}

.separator {
  color: #ffffff;
  font-size: 15px;
  opacity: 0.6;
  line-height: 36px;
}

/* 响应式 */
@media (max-width: 1000px) {
  .header-container {
    flex-wrap: wrap;
    height: auto;
    padding: 10px 20px;
  }
  
  .main-nav {
  position: absolute;
  left: 50%;
  transform: translateX(calc(-50% +50px));
  height: 100%;
  display: flex;
  align-items: center;
  z-index: 10;  /* 提高导航的层级 */
}
  .main-nav ul {
    flex-wrap: wrap;
    justify-content: center;
  }
  
  .right-section {
    margin-left: auto;
  }
}

@media (max-width: 600px) {
  .header-container {
    flex-direction: column;
    gap: 15px;
  }
  
  .logo {
    margin-right: 0;
  }
  
  .right-section {
    width: 100%;
    justify-content: space-between;
  }
  
  .search-bar {
    width: 180px;
  }

  .user-dropdown {
  position: relative;  /* ⭐ 重要：让下拉菜单相对于这个容器定位 */
  cursor: pointer;
  }

  .dropdown-trigger {
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 5px 10px;
  border-radius: 4px;
  transition: background-color 0.3s;
}
  ::v-deep .custom-dropdown-menu .el-dropdown-menu__item {
  font-size: 16px;        /* 字体大小 */
  padding: 12px 24px;      /* 内边距，让选项大一点 */
  color: #333;             /* 文字颜色 */
  transition: all 0.3s;    /* 动画效果 */
}

}
</style>