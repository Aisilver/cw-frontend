import { APP_IMAGE_PATHs_CONFIGURATIONS } from "@/app/configurations/image-paths.config";
import bannerComponent from "@/app/features/shared/components/banner-component/banner-component.vue";
import loaderComponent from "@/app/features/shared/components/loader-component/loader.component.vue";
import { InjectService } from "@/app/functions/inject-service.func";
import { _LessonRouteCallService } from "@/app/server/routes/lessons-route-call/lessons-route-call.service";
import type { Product } from "@shared/entities";
import { defineComponent, ref } from "vue";
import productViewComponent from "./product-view/product-view.component.vue";
import iconComponent from "@/app/features/shared/components/icon-component/icon.component.vue";
import dropDownComponent from "@/app/features/shared/components/drop-down-component/drop-down.component.vue";
import { Subject } from "@/app/classes/subject-event/subject-event.class.ts";
import type { Subscription } from "@/app/classes/subject-event/types.ts";

type SortTypes = "subject" | "location" | "price" | "spaces"

type SortOrderTypes = 'acs' | 'desc'

export default defineComponent({
    components: {
        loaderComponent,
        bannerComponent,
        productViewComponent,
        iconComponent,
        dropDownComponent
    },

    setup(props, ctx) {
        const Loader = ref<InstanceType<typeof loaderComponent>>(),

        DropDown = ref<InstanceType<typeof dropDownComponent>>(),

        LessonsApiCall = InjectService(_LessonRouteCallService),

        Lessons = ref<Product[]>([]),

        SortBy = ref<SortTypes>('subject'),

        SortList = ref<SortTypes[]>(['subject', 'price', 'location', 'spaces']),

        SortOrder = ref<SortOrderTypes>('acs'),

        BannerImgUrl = APP_IMAGE_PATHs_CONFIGURATIONS.EMPTY,

        SortEvent = new Subject(),

        subs = ref<Subscription>()

        return { 
            Loader, 
            LessonsApiCall, 
            Lessons, 
            BannerImgUrl, 
            SortList, 
            SortOrder,
            SortBy,
            SortEvent,
            subs,
            DropDown
        }
    },

    computed: {
        hasLessons () {
            return this.Lessons.length > 0
        }
    },

    mounted() {
        this.Loader?.load(() => this.LessonsApiCall.getLessons(
            {include_teacherLessons: true}
        ), {"spinner-loader": {spinnerSize: 50, text: "loading lessons"}})

        .then(res => {
            if(!this.LessonsApiCall.responseChecker(res)) return

            this.Lessons = res.data

            this.Sort()
        })

        this.subs = this.SortEvent.subscribe(() => this.Sort())
    },

    methods: {
        SortByFunc(srt_by: SortTypes) {
            this.SortBy = srt_by

            this.SortEvent.emit()

            this.DropDown?.CloseDropDown()
        },

        SortOrderFunc (srt_ord: SortOrderTypes) {
            this.SortOrder = srt_ord

            this.SortEvent.emit()

            this.DropDown?.CloseDropDown()
        },

        Sort() {
            const direction = this.SortOrder == 'acs' ? 1 : -1

            switch (this.SortBy) {
                case "price":
                    this.Lessons.sort((a, b) => (a.price - b.price) * direction);
                    break;
                        
                case "location":
                    this.Lessons.sort((a, b) =>
                        a.location.localeCompare(b.location) * direction
                    );
                    break;
                
                case "subject":
                    this.Lessons.sort((a, b) =>
                        a.name.localeCompare(b.name) * direction
                    );
                    break;
                
                case "spaces":
                    this.Lessons.sort((a, b) => (a.availabaleSpaces - b.availabaleSpaces) * direction);
                    break;
            }
        }
    },

    beforeUnmount() {
        this.subs?.unsubscribe()
    }
})