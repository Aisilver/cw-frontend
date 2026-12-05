import { createApp } from 'vue'

import App from './app/app.component.vue'
import router from './router'
import { Initializers } from './app/initializers/initializer.ts'
import { _PingComponent } from './app/initializers/ping-server/ping-component.ts'

(async () => {
    _PingComponent.Initialize()

    try {
        for (const initializer of Initializers) {
            await initializer()
        }

        const app = createApp(App)

        app.use(router);

        app.mount('#app')

        _PingComponent.PingSuccessfull()
    } catch (error: any) {

        _PingComponent.Failed(
            "App Setup Failed", 
            `Oops sorry it seems we couldn't get "AfterClass" started. due to an unknown error.`
        )   
    }
})();

