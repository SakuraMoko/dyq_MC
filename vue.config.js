const { defineConfig } = require('@vue/cli-service')

module.exports = defineConfig({
  transpileDependencies: true,
  devServer: {
    allowedHosts: 'all',
    host: '0.0.0.0',
    port: 8080,
    // 关闭 WebSocket 热更新
    client: {
      webSocketURL: {
        hostname: '0.0.0.0',
        pathname: '/ws',
        port: 0,  // 使用当前端口
        protocol: 'ws'  // 强制使用 ws 协议
      }
    },
    // 或者直接禁用
    hot: false,
    liveReload: false
  }
})