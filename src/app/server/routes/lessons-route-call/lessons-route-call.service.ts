import { DefineService } from "@/app/functions/define-service.func";
import { APIRouteHandler } from "../../classes/api-route-handler.class";
import type { LessonCreationRequestPayload } from "@shared/routes";

class LessonRouteCallService extends APIRouteHandler {
    createLesson = (payload: LessonCreationRequestPayload) => this.httpCall<void>().post(payload)

    updateLesson = (lessonId: string, payload: LessonCreationRequestPayload) => this.httpCall<void>(lessonId).put(payload)
}

export const _LessonRouteCallService = DefineService("lesson-route-call-service", new LessonRouteCallService('lesson'))