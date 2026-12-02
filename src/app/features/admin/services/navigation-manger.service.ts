import { RouteHandler } from '@/app/abs-classes/route-handler.class'
import { ADMIN_PANEL_NAVIGATIONS_CONFIGURATIONS } from '@/app/features/admin/configurations/admin-panel-navigations.config'
import { DefineService } from '@/app/functions/define-service.func'
import type { PagesKeys, PanelNavigation } from '@/app/interfaces/panel-navigation.type'
import { _UserService } from '@/app/main-services/user-service/user.service'
import type { Roles } from '@shared/common'
import type { Account } from '@shared/entities'
import { useRouter, type _RouterClassic } from 'vue-router'

class PanelNavigationService extends RouteHandler {
  protected router: _RouterClassic = useRouter()

  declare private username: string

  declare private role: Roles

  Navigations: PanelNavigation[] = []

  Init(acct: Account, role: Roles) {
    this.username = acct.userName

    this.role = role
  }

  setNavigationsFor() {
    this.Navigations = ADMIN_PANEL_NAVIGATIONS_CONFIGURATIONS.filter((nav) => {
      const { accessibility } = nav

      return (
        accessibility.includes('any') ||
        accessibility.findIndex((access) => access == this.role) > -1
      )
    })
  }

  RouteTo(route?: PagesKeys) {
    const actualroute = route ? `/${route}` : '/'

    this.router.push(`/@${this.username}${actualroute}`)
  }
}

export const _PanelNavigationService = DefineService(
  'panel-nav-service',
  new PanelNavigationService(),
)
