import { DefineService } from "@/app/functions/define-service.func"
import { RouteHandler } from "../../classes/route-handler.class"
import type { AppSettings } from "@shared/common"

class AppRouteCallService extends RouteHandler {
    ping = () => this.httpCall("ping", undefined, {doNotIncludeAccessToken: true}).get()

    getAppSettings = () => this.httpCall<AppSettings>("settings", undefined, {doNotIncludeAccessToken: true}).get()
}

export const _AppRouteCallService = DefineService("app-route-call-service", new AppRouteCallService("app"))