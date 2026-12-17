import { DefineService } from "@/app/functions/define-service.func";
import { APIRouteHandler } from "../../classes/api-route-handler.class";
import type { GetLessonQueryMap, LessonCreationRequestPayload } from "@shared/routes";
import type { ItExists } from "@shared/common";
import type { Enrollment, Product, TeacherLesson } from "@shared/entities";

class LessonRouteCallService extends APIRouteHandler {
    createLesson = (payload: LessonCreationRequestPayload) => this.httpCall<void>().post(payload)

    updateLesson = (lessonId: string, payload: LessonCreationRequestPayload) => this.httpCall<void>(lessonId).put(payload)

    verifylessonName = (lessonName: string) => this.httpCall<ItExists>(["verify-lesson-name", lessonName]).get()

    getLesson = (lessonId: string, query?: GetLessonQueryMap) => this.httpCall<Product | null>(lessonId, query).get()

    getLessons = (query?: GetLessonQueryMap) => this.httpCall<Product[]>(undefined, query).get()

    getMyEnrollments = (studentId: string) => this.httpCall<Enrollment[]>(['my-enrolments', studentId]).get()

    getMyTeacherLessons = (teacherId: string) => this.httpCall<TeacherLesson[]>(['my-teacher-lessons', teacherId]).get()

    teachLesson = (lessonId: string) => this.httpCall<TeacherLesson>(["teach-lesson", lessonId]).get()
}

export const _LessonRouteCallService = DefineService("lesson-route-call-service", new LessonRouteCallService('lessons'))