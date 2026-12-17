import { InjectService } from "@/app/functions/inject-service.func";
import { _UserService } from "@/app/main-services/user-service/user.service";
import type { RouteLocationNormalizedGeneric, RouteLocationNormalizedLoadedGeneric } from "vue-router";

export async function AdminPanelGuard (to: RouteLocationNormalizedGeneric, from: RouteLocationNormalizedLoadedGeneric) {
    const userService = InjectService(_UserService)

    try {
        const {adminId} = userService.MyAccount

        if(!adminId) throw Error

        userService.onSwitchToAdmin()

    } catch (error: any) {
        return "/"
    }
}
