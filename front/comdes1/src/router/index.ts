// import { createRouter, createWebHistory } from 'vue-router'
// import { useTeacherStore } from '../stores/TeacherStore'

// const routes = [
//   {
//     path: '/',
//     redirect: '/dashboard'
//   },
//   {
//     path: '/login',
//     name: 'Login',
//     component: () => import('../views/Login.vue'),
//     meta: {
//       requiresAuth: false
//     }
//   },
//   {
//     path: '/dashboard',
//     name: 'Dashboard',
//     component: () => import('../../web/index2.vue'),
//     meta: {
//       requiresAuth: true
//     }
//   },
//   {
//     path: '/monitor',
//     name: 'Monitor',
//     component: () => import('../pages/index3.vue'),
//     meta: {
//       requiresAuth: true
//     }
//   },
//   {
//     path: '/ai',
//     name: 'AI',
//     component: () => import('../pages/index4.vue'),
//     meta: {
//       requiresAuth: true
//     }
//   },
//   {
//     path: '/index5',
//     name: 'StudentProfile',
//     component: () => import('../pages/index5.vue'),
//     meta: {
//       requiresAuth: true
//     }
//   }
// ]
//
// const router = createRouter({
//   history: createWebHistory(),
//   routes
// })
import { createRouter, createWebHashHistory } from 'vue-router' // 替换为Hash模式
import { useTeacherStore } from '../stores/TeacherStore'

const routes = [
  {
    path: '/',
    redirect: '/dashboard' // 根路径重定向到dashboard
  },
  {
    path: '/login',
    name: 'Login',
    component: () => import('../views/Login.vue'),
    meta: {
      requiresAuth: false
    }
  },
  {
    path: '/dashboard',
    name: 'Dashboard',
    component: () => import('../pages/index2.vue'), // 注意路径是否正确，打包时会检查
    meta: {
      requiresAuth: true
    }
  },
  {
    path: '/monitor',
    name: 'Monitor',
    component: () => import('../pages/index3.vue'),
    meta: {
      requiresAuth: true
    }
  },
  {
    path: '/ai',
    name: 'AI',
    component: () => import('../pages/index4.vue'),
    meta: {
      requiresAuth: true
    }
  },
  {
    path: '/index5/:id?',
    name: 'StudentProfile',
    component: () => import('../pages/index5.vue'),
    meta: {
      requiresAuth: true
    }
  }
]

const router = createRouter({
  history: createWebHashHistory(), // 改用Hash模式，无需Tomcat配置
  routes
})

// 全局守卫：身份验证逻辑保持不变
router.beforeEach((to: any, from: any, next: any) => {
  if (to.matched.some((record: any) => record.meta.requiresAuth)) {
    const teacherStore = useTeacherStore()
    if (!teacherStore.isLoggedIn) {
      next({ name: 'Login' })
    } else {
      next()
    }
  } else {
    next()
  }
})

export default router
// 全局守卫：在每个路由跳转前检查用户是否已经登录
// router.beforeEach((to: any, from: any, next: any) => {
//   // 检查路由是否需要身份验证
//   if (to.matched.some((record: any) => record.meta.requiresAuth)) {
//     // 获取用户状态管理
//     const teacherStore = useTeacherStore()
//
//     // 检查是否已登录
//     if (!teacherStore.isLoggedIn) {
//       // 如果未登录，重定向到登录页面
//       next({ name: 'Login' })
//     } else {
//       // 如果已登录，允许访问
//       next()
//     }
//   } else {
//     // 对于不需要身份验证的路由，直接放行
//     next()
//   }
// })
//
// export default router