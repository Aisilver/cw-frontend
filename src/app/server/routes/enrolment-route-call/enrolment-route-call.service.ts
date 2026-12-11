import { DefineService } from "@/app/functions/define-service.func";
import { APIRouteHandler } from "../../classes/api-route-handler.class";

class EnrolmentRouteCallService extends APIRouteHandler {
    checkAvailability = (lessonId: string) => this.httpCall<number>(lessonId).get()
}

export const _EnrolmentRouteCallService = DefineService("enrol-route-api-call-service", new EnrolmentRouteCallService("enrolment"))