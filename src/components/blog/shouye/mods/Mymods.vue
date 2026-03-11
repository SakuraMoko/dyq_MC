<template>
  <div class="mods-page">
    <!-- 顶部导航栏（复用已有的） -->
    <MyHeader />
    
    <div class="container">
      <!-- 面包屑和搜索栏 -->
      <div class="top-bar">
        <div class="breadcrumb">
          <router-link to="/blog">首页</router-link>
          <span class="separator">></span>
          <span class="current">模组</span>
        </div>
        
        <div class="search-box">
          <input 
            type="text" 
            placeholder="搜索模组..." 
            v-model="searchKeyword"
            @keyup.enter="searchMods"
          >
          <button @click="searchMods">🔍</button>
        </div>
      </div>

      <!-- 主要内容区域：左右分栏 -->
      <div class="main-content">
        <!-- 左侧：模组列表 -->
        <div class="mods-list">
          <h2 class="section-title">📦 所有模组</h2>
          
          <div class="mod-grid">
            <div 
              v-for="mod in mods" 
              :key="mod.id"
              class="mod-card"
              @click="goToModDetail(mod.id)"
            >
            <!-- 传上去一个id,方法那边需要接收一个，将这个id做为url -->
              <!-- 使用img可以使用js下的照片路径 -->
              <div class="mod-image">
                <img :src="mod.image" :alt="mod.name">
                <!-- <span class="mod-image-icon">{{ mod.icon }}</span> -->
              </div>
              
              <!-- 文字信息区域 -->
              <div class="mod-info">
                <h3>{{ mod.title }}</h3>
                
                <div class="mod-stats">
                  <span class="hot">🔥 {{ mod.downloads }}</span>
                  <span class="count">📌 {{ mod.version }}</span>
                </div>
                
                <p class="mod-desc">{{ mod.description }}</p>
                
                <span class="mod-tag" :style="{backgroundColor: mod.tagColor}">{{ mod.tag }}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- 右侧：侧边栏（保持不变） -->
        <div class="sidebar">
          <!-- 热门模组 -->
          <div class="sidebar-section">
            <h3>🔥 热门模组</h3>
            <ul class="hot-mods">
              <li v-for="mod in hotMods" :key="mod.id">
                <router-link :to="`/mods/${mod.id}`">
                  <span class="mod-name">{{ mod.name }}</span>
                  <span class="mod-count">{{ mod.downloads }}</span>
                </router-link>
              </li>
            </ul>
          </div>

          <!-- 推荐模组 -->
          <div class="sidebar-section">
            <h3>⭐ 推荐模组</h3>
            <ul class="recommend-mods">
              <li v-for="mod in recommendMods" :key="mod.id">
                <router-link :to="`/mods/${mod.id}`">
                  {{ mod.name }}
                </router-link>
              </li>
            </ul>
          </div>

          <!-- 模组分类 -->
          <div class="sidebar-section">
            <h3>📂 模组分类</h3>
            <ul class="mod-categories">
              <li v-for="cat in categories" :key="cat.id">
                <a href="#">{{ cat.name }} ({{ cat.count }})</a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import MyHeader from '/src/components/shouye/MyShouye_ding.vue'
import {MCmods,hotMods,recommend,categories} from '@/components/data/MymodsMC';
export default {
  name: 'MymodsMC',
  components: {
    MyHeader
  },
  data() {
    return {
      searchKeyword: '',
      // 模组数据
      mods:MCmods,
      // 热门模组
      hotMods:hotMods,
      // 推荐模组
      recommendMods:recommend,
      // 分类
      categories:categories
    }
  },
  computed: {
    // 搜索过滤
    filteredMods() {
      if (!this.searchKeyword) return this.mods
      return this.mods.filter(mod => 
        mod.name.includes(this.searchKeyword) || 
        mod.description.includes(this.searchKeyword)
      )
    }
  },
  methods: {
    searchMods() {
      console.log('搜索:', this.searchKeyword)
    },
    goToModDetail(id) {
      this.$router.push(`/mods/${id}`)
    }
  }
}
</script>

<style scoped>
.mods-page {
  background-color: #f5f5f5;
  min-height: 100vh;
}

.container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 20px;
}

/* 顶部栏 */
.top-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
  background: white;
  padding: 15px 20px;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
}

.breadcrumb a {
  color: #4caf50;
  text-decoration: none;
}

.breadcrumb a:hover {
  text-decoration: underline;
}

.breadcrumb .separator {
  margin: 0 8px;
  color: #999;
}

.breadcrumb .current {
  color: #333;
  font-weight: 500;
}

.search-box {
  display: flex;
  gap: 8px;
}

.search-box input {
  padding: 8px 12px;
  border: 1px solid #ddd;
  border-radius: 4px;
  width: 250px;
  font-size: 14px;
}

.search-box input:focus {
  outline: none;
  border-color: #4caf50;
}

.search-box button {
  padding: 8px 12px;
  background: #4caf50;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.search-box button:hover {
  background: #45a049;
}

/* 主要内容区域 */
.main-content {
  display: flex;
  gap: 30px;
}

/* 左侧模组列表 */
.mods-list {
  flex: 3;
  background: white;
  border-radius: 8px;
  padding: 20px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
}

.section-title {
  font-size: 22px;
  color: #333;
  margin-bottom: 20px;
  padding-bottom: 10px;
  border-bottom: 2px solid #4caf50;
}

.mod-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
}

/* 修改卡片为纵向布局 */
.mod-card {
  display: flex;
  flex-direction: column;  /* 改为纵向排列 */
  background: #f9f9f9;
  border-radius: 8px;
  overflow: hidden;
  cursor: pointer;
  transition: all 0.3s;
  height: 100%;
}

.mod-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 4px 12px rgba(76, 175, 80, 0.2);
}

/* 图片区域 - 改成横条 */
.mod-image {
  width: 100%;
  height: 300px;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;
}

.mod-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;  /* 图片铺满，可能会裁剪 */
  /* 如果想看完整图片但可能留白，用 contain */
  /* object-fit: contain; */
  display: block;
  transition: transform 0.3s;
}

.mod-card:hover .mod-image img {
  transform: scale(1.05);  /* 悬停时图片稍微放大 */
}

.mod-image-icon {
  font-size: 48px;
  color: white;
  text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
}

/* 信息区域 */
.mod-info {
  padding: 15px;
  flex: 1;
  display: flex;
  flex-direction: column;
}

.mod-info h3 {
  font-size: 18px;
  margin-bottom: 8px;
  color: #333;
}

.mod-stats {
  display: flex;
  gap: 15px;
  margin-bottom: 8px;
  font-size: 15px;
}

.mod-stats .hot {
  color: #ff4444;
}

.mod-stats .count {
  color: #ff9800;
}

.mod-desc {
  font-size: 13px;
  color: #666;
  margin-bottom: 12px;
  line-height: 1.4;
  flex: 1;
}

.mod-tag {
  display: inline-block;
  padding: 4px 10px;
  color: white;
  font-size: 15px;
  border-radius: 4px;
  align-self: flex-start;
}

/* 右侧边栏保持不变 */
.sidebar {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.sidebar-section {
  background: white;
  border-radius: 8px;
  padding: 20px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
}

.sidebar-section h3 {
  font-size: 18px;
  color: #4caf50;
  margin-bottom: 15px;
  padding-bottom: 8px;
  border-bottom: 1px solid #eee;
}

.sidebar-section ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.sidebar-section li {
  margin-bottom: 10px;
}

.sidebar-section a {
  display: flex;
  justify-content: space-between;
  color: #555;
  text-decoration: none;
  padding: 5px 0;
  transition: color 0.2s;
}

.sidebar-section a:hover {
  color: #4caf50;
}

.hot-mods .mod-count {
  color: #ff9800;
  font-size: 15px;
}

.mod-categories a {
  display: flex;
  justify-content: space-between;
}

/* 响应式 */
@media (max-width: 992px) {
  .main-content {
    flex-direction: column;
  }
  
  .mod-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 768px) {
  .top-bar {
    flex-direction: column;
    gap: 15px;
  }
  
  .search-box input {
    width: 100%;
  }
}
</style>