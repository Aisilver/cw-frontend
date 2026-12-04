import { DefineService } from '@/app/functions/define-service.func'
import { type _RouterClassic } from 'vue-router'
import { _GCModalService } from '../../../modals/g-centered-modal.service'
import { InjectService } from '@/app/functions/inject-service.func'
import { _AuthRouteCallService } from '@/app/server/routes/auth-route-call/auth-route-call.service'
import { MainFeaturesRouter } from '../../../services/features-router.service'
import { _UserService } from '@/app/main-services/user-service/user.service'
import { _AuthService } from '@/app/main-services/auth-service/auth.service'

class PanelNavigationService {
  private gcModal = InjectService(_GCModalService)

  private AuthApiCall = InjectService(_AuthRouteCallService)

  private UserService = InjectService(_UserService)

  private AuthService = InjectService(_AuthService)

  private featuresRouter = new MainFeaturesRouter()

  async logOut () {
    const {answer} = await this.gcModal.openConfirmDialogue(
      {
        showDoNotAsk: true,
        message: "are you sure you want to logout"
      }
    )
 
    if(!answer) return

    const response = await this.gcModal.openLoader(() => this.AuthApiCall.logout())

    if(!this.AuthApiCall.responseChecker(response)) return

    this.AuthService.logout()

    this.UserService.logout()

    this.featuresRouter.toHome()
  }
}

export const _PanelNavigationService = DefineService(
  'panel-nav-service',
  new PanelNavigationService(),
)
