import { RouteHandler } from "@/app/abs-classes/route-handler.class";
import { InjectService } from "@/app/functions/inject-service.func";
import { _UserService } from "@/app/main-services/user-service/user.service";

export class MainFeaturesRouter extends RouteHandler {
    private userService = InjectService(_UserService)

    goBack (returnBase: "home" | "panel" | "user") {
        if (window.history.state.back) {
            this.router.back();
        } else {
            switch(returnBase) {
                case "home": this.toHome()
                    break
                case "panel": this.toPanel()
                    break
                case "user": this.toApp()
                break
            }
        }
    }

    toHome() {
        this.router.push("/")
    }

    toAuth(where: "login" | "signup" = "login") {
        if(where == "login")
            this.router.push(`/auth`)
        else
            this.router.push(`/auth/${where}`)
    }

    toApp () {
        const {userName} = this.userService.MyAccount

        this.router.push(`/@${userName}`)
    }

    toPanel () {
        this.router.push(`/panel`)
    }
}