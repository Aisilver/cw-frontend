import { type _RouterClassic } from "vue-router";

export abstract class RouteHandler {
    protected router: _RouterClassic

    constructor ($router: _RouterClassic) {
        this.router = $router
    }
}