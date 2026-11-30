import { createRouter, createWebHashHistory } from 'vue-router'
import { AutoLoginGuard } from './guards/auto-login.guard.ts'

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      component: () => import('../app/features/home/home.component.vue')
    },

    {
      path:"/auth",
      component: () => import('../app/features/auth/auth.component.vue'),
      children: [
        {
          path: "/auth",
          component: () => import("../app/features/auth/pages/login-component/login.component.vue"),
          beforeEnter: AutoLoginGuard
        },
        {
          path: "/auth/signup",
          component: () => import("../app/features/auth/pages/signup-component/sign-up.component.vue")
        }
      ]
    },

    {
      path: "/:username",
      component: () => import("../app/features/panel/panel.component.vue"),
      beforeEnter: AutoLoginGuard
    }
  ],
})

export default router
