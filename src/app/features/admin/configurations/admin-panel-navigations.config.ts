import type { PanelNavigation } from '../../../interfaces/panel-navigation.type'

export const ADMIN_PANEL_NAVIGATIONS_CONFIGURATIONS: PanelNavigation[] = [
  {
    baseRoute: '/',
    accessibility: ['any'],
    nameConfig: {
      admin: 'dashboard',
      teacher: 'dashboard',
      parent: 'home',
      student: 'home',
    },
    iconConfig: {
      admin: {
        name: 'layout-dashboard',
      },
    },
  },

  {
    baseRoute: 'users',
    accessibility: ['admin'],
    iconConfig: {
      admin: {
        name: 'users',
      },
    },
  },

  {
    baseRoute: 'lessons',
    accessibility: ['admin'],
    iconConfig: {
      admin: {
        name: 'book-open',
      },
    },
  },

  {
    baseRoute: 'orders',
    accessibility: ['admin'],
    iconConfig: {
      admin: {
        name: 'shopping-bag',
      },
    },
  },
]
