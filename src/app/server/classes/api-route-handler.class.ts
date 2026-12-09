import { InjectService } from '@/app/functions/inject-service.func'
import { _ServerCallService } from '../services/server-call.sevice'
import type { ServerCallBehavior } from '../types'
import type { ApiResponse } from '@shared/common'

export abstract class APIRouteHandler {
  declare private routePrefix: string

  constructor(routePrefix: string) {
    if(routePrefix) this.routePrefix = routePrefix
  }

  protected httpCall<Data = unknown>(
    params: (string | number)[] | string = "",
    queries = {},
    opt: ServerCallBehavior = {},
  ) {
    const serverCallService = InjectService(_ServerCallService)

    if(!params)
      params = [this.routePrefix]
    else if(typeof params == "string")
      params = [this.routePrefix, params]
    else 
      params = [this.routePrefix, ...params]

    return serverCallService.call<Data>(params, queries, opt)
  }

  responseChecker<ResponseData = unknown>(
    response: ApiResponse<ResponseData>,
    onSuccess?: (data: ResponseData) => void,
    onFail?: (errMessage?: string) => void,
  ) {
    const { state, data, message } = response

    if (onSuccess && state == 'succeeded') onSuccess(data as any)
    else if (onFail && state == 'failed') onFail(message)

    return state == 'succeeded'
  }
}
