import { RouteHandler } from "@/app/abs-classes/route-handler.class";

export class LessonsPageRouterService extends RouteHandler {
    toCreateLesson() {
        this.router.push("/panel/lessons/create-lessons")
    }

    toEditLesson (lessonId?: string) {
        this.router.push(`/panel/lessons/edit-lessons/${lessonId}`)
    }

    toLessonDetails (lessonId?: string) {
        this.router.push(`/panel/lessons/view-lessons/${lessonId}`)
    }
}