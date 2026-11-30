import { DefineService } from '../../functions/define-service.func'
import { InjectService } from '../../functions/inject-service.func'
import type { ApiResponse } from '@shared/common'
import type { ServerCallBehavior } from '../types'
import { fetchRetry } from '@/app/functions/fetch-retry.func'
import { _AuthService } from '@/app/main-services/auth-service/auth.service'

type CallMethods<Data = unknown> = {
  get(): Promise<ApiResponse<Data>>

  post(body: object): Promise<ApiResponse<Data>>

  put(body: object): Promise<ApiResponse<Data>>

  delete(): Promise<ApiResponse<Data>>
}

class ServerCallService {

  private get Enviroment() {
    return import.meta.env
  }

  call<Data = unknown>(
    params: (string | number)[] | string = '',
    queries = {},
    opt: ServerCallBehavior = {},
  ): CallMethods<Data> {
    const url = this.urlFormatter(params, queries),
      headers = new Headers(),
      { doNotIncludeAccessToken, bodyIsNotJSON } = opt

    if(!bodyIsNotJSON) headers.append('Content-type', 'application/json; charset=utf-8')

    if (!doNotIncludeAccessToken) {
      const { AccessToken } = InjectService(_AuthService)

      headers.append('Authorization', `Bearer ${AccessToken}`)
    }

    return {
      get: () => this.generateHttpPromise(url, 'get', headers),

      post: (body: object) => this.generateHttpPromise(url, 'post', headers, bodyIsNotJSON ? body : JSON.stringify(body)),

      put: (body: object) => this.generateHttpPromise(url, 'put', headers, bodyIsNotJSON ? body : JSON.stringify(body)),

      delete: () => this.generateHttpPromise(url, 'delete', headers),
    }
  }

  private async generateHttpPromise<Data = undefined>(url: string, method: keyof CallMethods, headers: Headers, data?: any) {
    let finalResponse: ApiResponse<Data>

    const requestfetch = fetch(url, {
      headers,
      method,
      ...(data && {body: data })
    })

    try {
      const response = await fetchRetry(() => requestfetch, { count: 1,
        delay: async (err, retryCount) => {
          
          const decision = await this.onRetry(err, retryCount)
          
          return {
            continueRetry: decision
          }
        
        }
      })

      finalResponse = await response.json()
    } catch (error: any) {
      //@ts-ignore
      finalResponse = {
        state: "failed",
        message: error.message
      }
    }

    return finalResponse
  }

  private urlFormatter(params?: (string | number)[] | string, queries = {}): string {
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
        .map((query) => {
          const [key, value] = query

          return `${key}=${value}` 
        })
        .join('&')
    }

    if (queryStr) return `${urlstr()}?${queryStr}`
    else return urlstr()
  }

  private async onRetry (err: any, count: number): Promise<boolean> {
    let retry = true

    try {
      
    
    } catch {
      
      retry = false

    } finally {
      return retry
    }
  }
}

export const _ServerCallService = DefineService('server-call-service', new ServerCallService())