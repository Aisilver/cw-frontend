import { DefineService } from "@/app/functions/define-service.func";
import { APIRouteHandler } from "../../classes/api-route-handler.class";
import type { BigSearchOutput } from "@shared/common";

class SearchRouteCallService extends APIRouteHandler {
    bigSearch = (keyword: string) => this.httpCall<BigSearchOutput[]>([keyword]).get()
}

export const _SearchRouteCallService = DefineService("search-api-call-service", new SearchRouteCallService("search"))