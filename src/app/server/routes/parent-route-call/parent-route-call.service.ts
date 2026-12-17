import type { Student } from "@shared/entities";
import type { GetKidsQueryMap } from "@shared/routes/parent-route/get-kids-query-map";
import { APIRouteHandler } from "../../classes/api-route-handler.class";
import type { SignUpRequestPayload } from "@shared/routes";
import { DefineService } from "@/app/functions/define-service.func";

class ParentRouteCallService extends APIRouteHandler {
    getMyKids = (query?: GetKidsQueryMap) => this.httpCall<Student[]>("get-kids", query).get()

    registerChild = (data: SignUpRequestPayload) => this.httpCall<Student>("register-child").post(data)
}

export const _ParentRouteCallService = DefineService("parent-route-call-service", new ParentRouteCallService("parent"))