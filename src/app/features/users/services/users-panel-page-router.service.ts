import { RouteHandler } from '@/app/abs-classes/route-handler.class'
import { InjectService } from '@/app/functions/inject-service.func'
import { _UserService } from '@/app/main-services/user-service/user.service'
import type { GetAccountQueryMap } from '@shared/routes'

export class UserPanelPageRouterService extends RouteHandler {
  private userService = InjectService(_UserService)

  private get BaseUri () {
    return `/@${this.userService.MyAccount.userName}`
  }

  toLesson(productId: string) {
    this.router.push(`${this.BaseUri}/lesson/${productId}`)
  }

  toAcct (accountId?: string, query?: GetAccountQueryMap) {
    this.router.push({
      path: `${this.BaseUri}/user-view/${accountId}`,
      //@ts-ignore
      query: {
        ...query
      }
    })
  }
}
