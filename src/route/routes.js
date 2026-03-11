import Vue from 'vue'
import VueRouter from 'vue-router'
import MyLogin from '../components/Mylo.vue'
import MyShouye from '@/components/MyShouye.vue'
import Mymods from "../components/blog/shouye/mods/Mymods.vue"
import MyRegister from '@/components/MyRegister.vue'
// import { component } from 'vue/types/umd'
//告诉Vue我要使用这个工具
Vue.use(VueRouter)

//路由规则
const routes = [
  // 重定向,当用户访问http://localhost:8080,就显示/Login
  {
    path:'/',
    redirect:'/Login'
  },
  // requiresAuth不需要登录就可以访问
  {
    path: '/Login',
    component: MyLogin,
    meta:{
      requiresAuth:false,
      title:"登录"
    },
  },
  {
    path:'/Register',
    component:MyRegister,
    meta:{
      requiresAuth:false,
      title:"注册"
    }
  },
  {
    path:'/blog',
    component:MyShouye,
    meta:{
      requiresAuth:true,
      title:"博客"
    }
  },
  {
    path:'/mods',
    component:Mymods,
    meta:{
      requiresAuth:true,
      title:"模组"
    }
  }
]

//创建一个路由实例，将规则打包成router使用
const router = new VueRouter({
  routes  
})

//路由守卫(to:去哪里，from：从哪里来,next:下一步)
//每次跳转页面都会执行一遍这个

//next三种用法:
// 1. 直接放行
// next()  // 保安说：进去吧

// 2. 跳转到其他页面
// next('/login')  // 保安说：你不能去这里，去登录页
// next({ path: '/login', query: { redirect: '/blog' } })  // 带参数跳转

// 3. 不玩了，报错
// next(new Error('出错了'))  // 保安说：你别去了，出问题了

router.beforeEach((to,from,next) =>{
  // 当你登录成功，后端会给前端发送一个token(类似于身份证)，存储在浏览器中，下面这段代码
  // 则是从浏览器中拿到这个token，来判断是否是登录成功
  const token = localStorage.getItem("token")
  console.log("====== 路由守卫 ======")
  console.log("要去哪里:", to.path)
  console.log("从哪里来:", from.path)
  console.log("当前token:", token)
  console.log("是否需要登录:", to.meta.requiresAuth)

  if (to.path === from.path) {
    console.log('已经在目标页面，放行')
    next()
    return
  }
  
  // ⭐ 情况1：访问登录页或注册页
if (from.path === '/login' && to.path === '/blog') {
    if (token) {
      console.log("✅ 有token，放行")
      next()
    } else {
      console.log("⚠️ 登录后token还没存好，等待50ms...")
      // setTimeout为定时器
      setTimeout(() => {
        const retryToken = localStorage.getItem('token')
        if (retryToken) {
          console.log("✅ 50ms后token有了，放行")
          next()
        } else {
          console.log("❌ 50ms后还是没有token，去登录页")
          next('/Login')
        }
      }, 50)
    }
    return
  }
if (to.meta.requiresAuth) {
    if (token) {
      console.log("✅ 有token，放行")
      next()
      return
    } else {
      console.log("❌ 没有token，去登录")
      next('/Login')
      return
    }
  }
  next()
  return
})


export default router  //导出 router 实例