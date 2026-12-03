import type { PanelNavigation } from '../../../interfaces/panel-navigation.type'

export const ADMIN_PANEL_NAVIGATIONS_CONFIGURATIONS: PanelNavigation = {
  panelBaseRoute: "panel",

  routes: [
    {
      baseRoute: '/',
      accessibility: ['admin'],
      active: true,
      nameConfig: {
        admin: 'dashboard',
        teacher: 'dashboard',
        parent: 'home',
        student: 'home',
      },
      iconConfig: {
        admin: {
          name: 'dashboard',
        },
      },
    },

    { 
      nameConfig: {
        "admin": "users"
      },
      baseRoute: 'users',
      accessibility: ['admin'],
      iconConfig: {
        admin: {
          name: 'users',
        },
      },
    },

    {
      nameConfig: {
        "admin": "lessons"
      },
      baseRoute: 'lessons',
      accessibility: ['admin'],
      iconConfig: {
        admin: {
          name: 'book-open',
        },
      },
    },

    {
      nameConfig: {
        "admin": "orders"
      },
      baseRoute: 'orders',
      accessibility: ['admin'],
      iconConfig: {
        admin: {
          name: 'shopping-bag',
        },
      },
    },
  ]
}