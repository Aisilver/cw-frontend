import { RouteHandler } from '@/app/abs-classes/route-handler.class'
import type { GetAccountQueryMap } from '@shared/routes'

export class PanelPageRouterService extends RouteHandler {
  toCreateLesson() {
    this.router.push('/panel/lessons/create-lessons')
  }

  toEditLesson(lessonId?: string) {
    this.router.push(`/panel/lessons/edit-lessons/${lessonId}`)
  }

  toLessonDetails(lessonId?: string) {
    this.router.push(`/panel/lessons/view-lessons/${lessonId}`)
  }

  toAccountView (accountId?: string, query?: GetAccountQueryMap) {
    if(accountId)
      this.router.push(`/panel/users/users-view/${accountId}`)
    else
      this.router.push({
        path: "/panel/users/users-view/",
        //@ts-ignore
        query: {...query}
      })
  }

  toOrders () {
    this.router.push("/panel/orders")
  }
}
