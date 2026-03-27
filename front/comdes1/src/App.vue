<script setup lang="ts">
import NavBar from './components/NavBar.vue'
</script>

<template>
  <div id="app">
    <NavBar />
    <router-view />
  </div>
</template>

<style>
html, body {
  margin: 0;
  padding: 0;
  width: 100%;
  height: 100%;
  overflow: hidden;
  background-color: #080a20;
}

#app {
  width: 100vw;
  height: 100vh;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

/* 确保所有路由组件占据全宽 */
#app > *:not(style) {
  width: 100%;
}

/* 确保导航栏占据全宽 */
#app > .navbar {
  width: 100%;
  box-sizing: border-box;
}

/* 确保路由视图占据剩余空间 */
#app > .router-view-container,
#app > div[data-v-app] {
  flex: 1;
  width: 100%;
  overflow: auto;
}
</style>
