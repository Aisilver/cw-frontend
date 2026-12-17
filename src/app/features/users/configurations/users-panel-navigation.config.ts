import type { PanelNavigation } from "@/app/interfaces/panel-navigation.type";

type UsersPagesKeys = "/" | "my-lessons" | "orders" | "my-kids"

export const USERS_PANEL_NAVIGATION_CONFIGURATION: PanelNavigation<UsersPagesKeys> = {
    panelBaseRoute: "",
    
    routes: [
        {
            baseRoute: "/",
            accessibility: ["any"],
            nameConfig: {
                'any': 'home'
            },
            iconConfig: {
                'any': {
                    name: "house"
                }
            }
        },

        {
            baseRoute: "orders",
            accessibility: ['parent', 'student'],
            nameConfig: {
                'any': 'orders'
            },
            iconConfig: {
                'any': {
                    name: "shopping-bag"
                }
            }
        },

        {
            baseRoute: "my-lessons",
            accessibility: ['teacher', 'student'],
            iconConfig: {
                'any': {
                    name: 'book-open'
                }
            },
            nameConfig: {
                'teacher': 'my lessons',
                'student' : 'enrollments'
            }
        },

        {
            baseRoute: "my-kids",
            accessibility: ['parent'],
            nameConfig: {
                'parent': "my kids"
            },
            iconConfig: {
                parent: {
                    name: 'users'
                }
            }
        }
    ]
}