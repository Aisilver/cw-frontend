import { defineComponent } from "vue";
import imageComponent from "../image-component/image.component.vue";
import { InjectService } from "@/app/functions/inject-service.func.ts";
import { _UserService } from "@/app/main-services/user-service/user.service.ts";
import type { Account } from "@shared/entities/account.entity.js";
import type { Media } from "@shared/entities/media.entity.js";

export default defineComponent({
    components: {
        imageComponent
    },

    props: {
        isUser: {
            type: Boolean
        },

        acct: {
            type: Object
        },

        size: {
            type: Number,
            required: false
        }
    },

    setup(props) {
        const Userservice = InjectService(_UserService),

        Acct: Account = props.isUser ? Userservice.MyAccount : (props.acct as any),

        ProfileImg: Media | undefined = Acct.profileImg

        return { Userservice, ProfileImg }
    }
})  