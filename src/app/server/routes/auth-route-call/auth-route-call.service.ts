import { DefineService } from '@/app/functions/define-service.func'
import { APIRouteHandler } from '../../classes/api-route-handler.class'
import type { ItExists } from '@shared/common'
import type { SigninCredentials, SigninResponseData, SignUpRequestPayload } from '@shared/routes'

class AuthRouteCallService extends APIRouteHandler {
  verifyUsername = (username: string) =>
    this.httpCall<ItExists>(['verify-username', username], undefined, {
      doNotIncludeAccessToken: true,
    }).get()

    verifyPhoneNumber = (phoneNumber: string) => 
      this.httpCall<ItExists>(['verify-phoneNumber', phoneNumber], undefined, {
        doNotIncludeAccessToken: true
      }).get()

  createAccount = (payload: SignUpRequestPayload) =>
    this.httpCall<void>('create-account', undefined, { doNotIncludeAccessToken: true }).post(
      payload,
    )

  login = (cred: SigninCredentials) =>
    this.httpCall<SigninResponseData>('login', undefined, { doNotIncludeAccessToken: true }).post(
      cred,
    )

  initAccount = () =>
    this.httpCall<SigninResponseData>('init-user', undefined, {
      doNotIncludeAccessToken: true,
    }).get()

  renewAccessToken = () =>
    this.httpCall<string>('access-token', undefined, { doNotIncludeAccessToken: true }).get()

  logout = () => this.httpCall<void>(['logout']).get()
}

export const _AuthRouteCallService = DefineService(
  'auth-route-call-service',
  new AuthRouteCallService('auth'),
)
