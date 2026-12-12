import { DefineService } from '@/app/functions/define-service.func'
import { type _RouterClassic } from 'vue-router'
import { _GCModalService } from '../../../modals/g-centered-modal.service'
import { InjectService } from '@/app/functions/inject-service.func'
import { _AuthRouteCallService } from '@/app/server/routes/auth-route-call/auth-route-call.service'
import { MainFeaturesRouter } from '../../../services/features-router.service'
import { _UserService } from '@/app/main-services/user-service/user.service'
import { _AuthService } from '@/app/main-services/auth-service/auth.service'
import { BehaviouralSubject } from '@/app/classes/subject-event/behavioural-subject-event.class'
import { Subject } from '@/app/classes/subject-event/subject-event.class'
import type { BigSearchCategory } from '@shared/common'
import type { Product } from '@shared/entities'

class PanelStructureService {
  private LogOut_doNotDisturbKey = 'logout_do_not_disturb'

  private gcModal = InjectService(_GCModalService)

  private AuthApiCall = InjectService(_AuthRouteCallService)

  private UserService = InjectService(_UserService)

  private AuthService = InjectService(_AuthService)

  SideBarToggleEvent = new BehaviouralSubject<boolean>(false)

  OrdersClickEvent = new Subject()

  BigSearchSelect = new Subject<{ category: keyof BigSearchCategory; data: Product }>()

  toggle_sidebar() {
    this.SideBarToggleEvent.emit(!this.SideBarToggleEvent.getValue())
  }

  async logOut(router: _RouterClassic) {
    if (localStorage.getItem(this.LogOut_doNotDisturbKey)) {
      const { answer, doNotAskAgain } = await this.gcModal.openConfirmDialogue({
        showDoNotAsk: true,
        message: 'are you sure you want to logout',
      })

      if (doNotAskAgain) localStorage.setItem(this.LogOut_doNotDisturbKey, String(doNotAskAgain))

      if (!answer) return
    }

    const featuresRouter = new MainFeaturesRouter(router),
      response = await this.gcModal.openLoader(() => this.AuthApiCall.logout(), 'logging out')

    if (!this.AuthApiCall.responseChecker(response)) return

    this.AuthService.logout()

    this.UserService.logout()

    featuresRouter.toAuth('login')
  }
}

export const _PanelStructureService = DefineService(
  'panel-nav-service',
  new PanelStructureService(),
)
