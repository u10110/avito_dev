const { defineConfig } = require('@vue/cli-service')
module.exports = defineConfig({
  transpileDependencies: true,
  devServer: {
    proxy: {
      '^/graphql': {
        target: 'http://localhost:3020',
        ws: true,
        changeOrigin: true
      }
    }
  }
})
