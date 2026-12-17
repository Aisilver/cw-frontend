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

  toAccountView(accountId?: string, query?: GetAccountQueryMap) {
    this.router.push({
      path: `/panel/view-user/${accountId}`,
      //@ts-ignore
      query: { ...query },
    })
  }

  toPanelHome() {
    this.router.push('/panel/')
  }
}
