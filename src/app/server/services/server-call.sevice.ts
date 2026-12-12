import { DefineService } from '../../functions/define-service.func'
import { InjectService } from '../../functions/inject-service.func'
import type { ApiResponse } from '@shared/common'
import type { ServerCallBehavior } from '../types'
import { fetchRetry, type RetryDecision } from '@/app/functions/fetch-retry.func'
import { _AuthService } from '@/app/main-services/auth-service/auth.service'
import { _AuthRouteCallService } from '../routes/auth-route-call/auth-route-call.service'

type CallMethods<Data = unknown> = {
  get(): Promise<ApiResponse<Data>>

  post(body: object): Promise<ApiResponse<Data>>

  put(body: object): Promise<ApiResponse<Data>>

  delete(): Promise<ApiResponse<Data>>
}

type FetchRequirements = {
  url: string, 
  method: keyof CallMethods, 
  headers: Headers, 
  data?: any
}

type FetchError = Error & Response & {body: ApiResponse | string}

class ServerCallService {

  private authService = InjectService(_AuthService)

  private get Enviroment() {
    return import.meta.env
  }

  call<Data = unknown>(params: (string | number)[] | string = '', queries = {}, opt: ServerCallBehavior = {}): CallMethods<Data> {

    const url = this.apiURLFormatter(params, queries),

    headers = new Headers(),
  
    { doNotIncludeAccessToken, bodyIsNotJSON, isAnInnerJob} = opt

    if(!bodyIsNotJSON) headers.append('Content-type', 'application/json; charset=utf-8')

    if (!doNotIncludeAccessToken) {
      const { AccessToken } = this.authService

      headers.append('Authorization', `Bearer ${AccessToken}`)
    }

    return {
      get: () => this.generateHttpPromise({headers, method: "get", url}, isAnInnerJob),

      post: (body: object) => this.generateHttpPromise({url, method: 'post', headers, data: bodyIsNotJSON ? body : JSON.stringify(body)}, isAnInnerJob),

      put: (body: object) => this.generateHttpPromise({url, method: 'put', headers, data: bodyIsNotJSON ? body : JSON.stringify(body)}, isAnInnerJob),

      delete: () => this.generateHttpPromise({headers, method: "get", url}, isAnInnerJob),
    }
  }

  apiURLFormatter(params?: (string | number)[] | string, queries = {}): string {
    let queryStr
    
    const { VITE_BASE_API_URL } = this.Enviroment,
      urlstr = () => {
        if (!params) return `${VITE_BASE_API_URL}`
      
        return typeof params == 'string'
          ? `${VITE_BASE_API_URL}/${params}`
          : [VITE_BASE_API_URL, ...params].join('/')
      }
    
    if (Object.entries(queries).length > 0) {
      
      queryStr = Object.entries(queries)
        
        .filter(([, value]) => value !== undefined && value !== null && value != "")

        .map((query) => {
          const [key, value] = query

        
          return `${key}=${value}` 
        })
        .join('&')
    }
  
    if (queryStr) return `${urlstr()}?${queryStr}`
    else return urlstr()
  }

  private async responseDeserizer (res: Response) {
    const content_type = res.headers.get('Content-type')

    if(content_type?.includes("json"))
      return await res.json()
    else
      return await res.text()
  }

  private async fetch (paylod: FetchRequirements) {
    const {headers, method, url, data} = paylod,
    
    response = await fetch(url, {
      headers,
      method,
      ...(data && {body: data }),
      credentials: "include"
    }),

    body = await this.responseDeserizer(response)

    if(!response.ok) {
      const {status, statusText} = response,

      error = Object.assign(new Error(statusText), {status, body})

      throw error
    }

    return body
  }

  private async generateHttpPromise<Data = undefined>(paylod: FetchRequirements, isAnInnerJob = false) {
    let finalResponse: ApiResponse<Data>

    try {

      finalResponse = await fetchRetry(() => this.fetch(paylod), {
        count: 2,
        delay: (err, retrycount) => {
          
          if(isAnInnerJob) return {continueRetry: false}

          return this.onRetry(err, retrycount)
        }
      })
      
    } catch (error: any) {
      finalResponse = {
        //@ts-ignore
        data: null,
        state: "failed",
        message: error.message
      }
    }

    return finalResponse
  }

  private async onRetry (err: FetchError, count: number): Promise<RetryDecision> {
    let retry = true

    try {    
      const {status, body} = err,

      {code} = body as ApiResponse

      if(typeof body != "string" && code == "ACCESS_TOKEN_EXPIRED" && status == 401) {
        const {state, data} = await this.call<string>(
          ['auth', 'access-token'], 
          undefined, 
          {
            doNotIncludeAccessToken: true, 
            isAnInnerJob: true
          }
        ).get()

        if(state !== "succeeded") throw Error

        this.authService.setAccessToken(data)
      }
      
    } catch {retry = false}

    return {continueRetry: retry}
  }
}

export const _ServerCallService = DefineService('server-call-service', new ServerCallService())