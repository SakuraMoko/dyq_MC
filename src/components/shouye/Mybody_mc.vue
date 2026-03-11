<template>
  <div class="home-page">
    <!-- 顶部大图 -->
    <section class="hero-section">
      <div class="hero-image">
        <img src="@/assets/mc1.jpg" alt="Minecraft世界">
        <div class="hero-overlay">
          <h1>欢迎来到我的世界百科</h1>
          <p>探索无限可能的方块世界</p>
        </div>
      </div>
    </section>

    <!-- 主要内容区域：左右分栏 -->
    <section class="main-content">
      <div class="container">
        <!-- 左边：教程区 -->
        <div class="left-column">
          <div class="section-header">
            <h2>📚 教程专区</h2>
            <span class="more-link">更多 ></span>
          </div>
          <div class="'tutorial-list'">
          <div
          class="tutorial-item"
          v-for="(item) in tutorialData"
          :key="item.id"
          >
          <div class="tutorial-icon">{{ item.icon }}</div>
          <div class="tutorial-info">
            <h3>{{ item.title }}</h3>
            <p>{{ item.description }}</p>
            <span class="tag">{{ item.tag }}</span>
          </div>
        </div>
        </div>
        </div>
        <!-- 右边：科普导航 -->
        <div class="right-column">
          <div class="section-header">
            <h2>🌍 世界百科</h2>
            <span class="more-link">全部 ></span>
          </div>
          
          <div class="wiki-nav">
            <div class="wiki-category" 
            v-for="(item) in Myword"
            :key="item.id">
              <h3>{{ item.icon }}</h3>
              <ul>
                <li v-for="(list,index) in item.title" :key="index">
                  <a href="#">{{ list }}</a>
                </li>
              </ul>
            </div>           
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
import tutorialData from '../data/tutorialData';
import Myword from '../data/World_Encyclopedia'
export default {
  data () {
    return {
      tutorialData:tutorialData,
      Myword:Myword
    }
  },
  name: 'MyShouye',
  methods:{
    introduction() {
      this.$router.push('/blog/shouye/active')
    }
  }
}
</script>

<style scoped>
/* 全局样式 */
.home-page {
  background-color: #f5f5f5;
}

/* 顶部大图区域 */
.hero-section {
  width: 100%;
  height: 400px;
  overflow: hidden;
}

.hero-image {
  position: relative;
  width: 100%;
  height: 100%;
}

.hero-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;  /* 保证图片铺满不变形 */
  display: block;
}

.hero-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.7));
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  color: white;
  text-align: center;
}

.hero-overlay h1 {
  font-size: 48px;
  margin-bottom: 20px;
  text-shadow: 2px 2px 4px rgba(0,0,0,0.5);
}

.hero-overlay p {
  font-size: 24px;
  text-shadow: 1px 1px 2px rgba(0,0,0,0.5);
}

/* 主要内容区域 */
.main-content {
  max-width: 1400px;
  margin: 40px auto;
  padding: 0 20px;
}

.container {
  display: flex;
  gap: 30px;
}

/* 左右列通用样式 */
.left-column,
.right-column {
  flex: 1;
  background: white;
  border-radius: 8px;
  padding: 25px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
}

/* 区块头部 */
.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 25px;
  padding-bottom: 10px;
  border-bottom: 2px solid #4caf50;
}

.section-header h2 {
  font-size: 24px;
  color: #333;
}

.more-link {
  color: #4caf50;
  cursor: pointer;
  font-size: 14px;
}

.more-link:hover {
  text-decoration: underline;
}

/* 左侧教程列表 */
.tutorial-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.tutorial-item {
  display: flex;
  gap: 15px;
  padding: 15px;
  background: #f9f9f9;
  border-radius: 6px;
  transition: transform 0.2s, box-shadow 0.2s;
}

.tutorial-item:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(76, 175, 80, 0.2);
}

.tutorial-icon {
  font-size: 32px;
  width: 50px;
  height: 50px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #4caf50;
  color: white;
  border-radius: 8px;
}

.tutorial-info {
  flex: 1;
}

.tutorial-info h3 {
  font-size: 18px;
  margin-bottom: 5px;
  color: #333;
}

.tutorial-info p {
  color: #666;
  font-size: 14px;
  margin-bottom: 8px;
  line-height: 1.5;
}

.tag {
  display: inline-block;
  padding: 3px 8px;
  background: #e8f5e9;
  color: #4caf50;
  font-size: 12px;
  border-radius: 4px;
}

/* 右侧科普导航 */
.wiki-nav {
  display: flex;
  flex-direction: column;
  gap: 25px;
}

.wiki-category h3 {
  font-size: 18px;
  color: #4caf50;
  margin-bottom: 12px;
  padding-left: 8px;
  border-left: 4px solid #4caf50;
}

.wiki-category ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.wiki-category li {
  margin-bottom: 8px;
}

.wiki-category a {
  display: block;
  padding: 8px 12px;
  color: #555;
  text-decoration: none;
  border-radius: 4px;
  transition: all 0.2s;
  background: #f5f5f5;
}

.wiki-category a:hover {
  background: #4caf50;
  color: white;
  transform: translateX(5px);
}

/* 响应式：小屏幕时左右堆叠 */
@media (max-width: 768px) {
  .hero-section {
    height: 300px;
  }
  
  .hero-overlay h1 {
    font-size: 32px;
  }
  
  .hero-overlay p {
    font-size: 18px;
  }
  
  .container {
    flex-direction: column;
  }
  
  .left-column,
  .right-column {
    width: 100%;
  }
}
</style>