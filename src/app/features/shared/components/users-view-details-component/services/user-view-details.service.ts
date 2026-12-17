import { Subject } from "@/app/classes/subject-event/subject-event.class";
import { DefineService } from "@/app/functions/define-service.func";

class UserViewDetailsService {
    Event = new Subject<{target: "account" | "product", id: string}>()
}

export const _UserViewDetailsService = DefineService("user-view-details-service", new UserViewDetailsService())