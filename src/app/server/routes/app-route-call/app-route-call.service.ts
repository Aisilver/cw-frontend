import { DefineService } from '@/app/functions/define-service.func'
import { APIRouteHandler } from '../../classes/api-route-handler.class'
import type { AppSettings } from '@shared/common'

class AppRouteCallService extends APIRouteHandler {
  ping = () => this.httpCall('ping', undefined, { doNotIncludeAccessToken: true }).get()

  getAppSettings = () =>
    this.httpCall<AppSettings>('settings', undefined, { doNotIncludeAccessToken: true }).get()
}

export const _AppRouteCallService = DefineService(
  'app-route-call-service',
  new AppRouteCallService('app'),
)
