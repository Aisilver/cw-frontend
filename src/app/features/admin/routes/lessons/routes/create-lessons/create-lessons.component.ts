import iconComponent from "@/app/features/shared/components/icon-component/icon.component.vue";
import { defineComponent } from "vue";
import lessonsManagementComponent from "../../components/lessons-mangement/lessons-management.component.vue";
import loaderComponent from "@/app/features/shared/components/loader-component/loader.component.vue";

export default defineComponent({
    components: {
        iconComponent,
        loaderComponent,
        lessonsManagementComponent
    }
})