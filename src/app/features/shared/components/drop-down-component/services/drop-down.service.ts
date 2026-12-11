import { Subject } from "@/app/classes/subject-event/subject-event.class";
import { DefineService } from "@/app/functions/define-service.func";

export type DropGroupEvent = {
    groupName?: string;
    dropId?: string;
    opened?: boolean;
    closeAll?: boolean
}

class DropDownService {
    DropDownGroupOpenCloseEvent = new Subject<DropGroupEvent>()

    closeAllInGroup(groupName: string) {
        this.DropDownGroupOpenCloseEvent.emit({groupName, closeAll: true})
    }
}

export const _DropDownService = DefineService("drop-down0service", new DropDownService())