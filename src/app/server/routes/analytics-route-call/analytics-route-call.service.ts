import { DefineService } from "@/app/functions/define-service.func";
import { APIRouteHandler } from "../../classes/api-route-handler.class";
import type { Analytics } from "@shared/entities/analytics.entity"

class AnalyticsRouteApiCallService extends APIRouteHandler {
    getAnalytics = () => this.httpCall<Analytics>().get()
} 

export const _AnalyticsRouteApiCallService = DefineService("analytics-route-api-call-service", new AnalyticsRouteApiCallService("analytics"))