import { Subject } from "@/app/classes/subject-event/subject-event.class";
import { DefineService } from "@/app/functions/define-service.func";

class DropDownService {
    DropDownGroupOpenCloseEvent = new Subject<string>()
}

export const _DropDownService = DefineService("drop-down0service", new DropDownService())