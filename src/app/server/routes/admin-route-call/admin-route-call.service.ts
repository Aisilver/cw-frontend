import { DefineService } from "@/app/functions/define-service.func";
import { APIRouteHandler } from "../../classes/api-route-handler.class";
import type { Admin } from "@shared/entities";

class AdminRouteCallService extends APIRouteHandler {
    createAdmin = (passPhrase: string) => this.httpCall<Admin>(passPhrase).get() 
}

export const _AdminRouteCallService = DefineService("admin-route-call-service", new AdminRouteCallService("admin"))