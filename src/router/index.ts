import { createRouter, createWebHashHistory } from 'vue-router'
import { AutoLoginGuard } from './guards/auto-login.guard.ts'
import { AuthAutoLoginGuard } from './guards/auth-auto-login.guard.ts'
import { AdminPanelGuard } from './guards/admin-panel.guard.ts'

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
          beforeEnter: AuthAutoLoginGuard
        },
        {
          path: "/auth/signup",
          component: () => import("../app/features/auth/pages/signup-component/sign-up.component.vue")
        }
      ]
    },

    {
      path: "/panel",
      component: () => import("../app/features/admin/admin-panel.component.vue"),
      beforeEnter: [AutoLoginGuard, AdminPanelGuard],
      children: [
        {
          path: "/panel",
          component: () => import("../app/features/admin/routes/base/panel-base.component.vue")
        },
        {
          path: "/panel/lessons",
          component: () => import("../app/features/admin/routes/lessons/lessons.component.vue"),
          children: [
            {
              path: "/panel/lessons/",
              component: () => import("../app/features/admin/routes/lessons/routes/lessons-page/lessons-page.component.vue")
            },
            {
              path: "/panel/lessons/create-lessons",
              component: () => import("../app/features/admin/routes/lessons/routes/create-lessons/create-lessons.component.vue")
            },
            {
              path: "/panel/lessons/edit-lessons/:lessonId",
              component: () => import("../app/features/admin/routes/lessons/routes/edit-lessons/edit-lessons.component.vue")
            },
            {
              path: "/panel/lessons/view-lessons/:lessonId",
              component: () => import("../app/features/admin/routes/lessons/routes/lessons-view/lessons-view.component.vue")
            }
          ]
        },
        {
          path: "/panel/users",
          component: () => import("../app/features/admin/routes/users-page/users-page.component.vue"),
        },

        {
          path: "/panel/view-user/:accountId",
          component: () => import("../app/features/shared/components/users-view-component/users-view.component.vue")
        }
      ]
    },

    {
      path: "/:username", 
      component: () => import("../app/features/users/users-panel.component.vue"),
      beforeEnter: AutoLoginGuard,
      children: [
        {
          path: "/:username", 
          component: () => import("../app/features/users/routes/base/users-panel-base.component.vue")
        },
        {
          path: "/:username/orders",
          component: () => import("../app/features/users/routes/orders/orders.component.vue")
        },

        {
          path: "/:username/my-lessons",
          component: () => import("../app/features/users/routes/users-lessons/users-lessons.component.vue")
        },

        {
          path: "/:username/my-kids",
          component: () => import("../app/features/users/routes/my-kids/my-kids.component.vue")
        },

        {
          path: "/:username/lesson/:lessonId",
          component: () => import("../app/features/users/routes/users-lesson-view/users-lesson-view.component.vue")
        },

        {
          path: "/:username/user-view/",
          component: () => import("../app/features/shared/components/users-view-component/users-view.component.vue")
        },

        {
          path: "/:username/user-view/:accountId",
          component: () => import("../app/features/shared/components/users-view-component/users-view.component.vue")
        },
      ]
    }
  ],
})

export default router
