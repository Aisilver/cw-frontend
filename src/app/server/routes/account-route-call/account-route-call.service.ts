import { DefineService } from "@/app/functions/define-service.func";
import { APIRouteHandler } from "../../classes/api-route-handler.class";
import type { Account } from "@shared/entities";
import type { GetAccountQueryMap } from "@shared/routes";

class AccountRouteApiCallService extends APIRouteHandler {
    getAccount = (accountId?: string, query?: GetAccountQueryMap) => this.httpCall<Account | null>(accountId, query).get()
}

export const _AccountRouteApiCallService = DefineService("acct-route-call-service", new AccountRouteApiCallService("acct"))