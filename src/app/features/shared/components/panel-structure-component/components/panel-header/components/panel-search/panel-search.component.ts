import { Debouncer } from "@/app/classes/debouncer/debouncer.class";
import { APP_IMAGE_PATHs_CONFIGURATIONS } from "@/app/configurations/image-paths.config";
import bannerComponent from "@/app/features/shared/components/banner-component/banner-component.vue";
import dropDownComponent from "@/app/features/shared/components/drop-down-component/drop-down.component.vue";
import iconComponent from "@/app/features/shared/components/icon-component/icon.component.vue";
import imageComponent from "@/app/features/shared/components/image-component/image.component.vue";
import loaderComponent from "@/app/features/shared/components/loader-component/loader.component.vue";
import { InjectService } from "@/app/functions/inject-service.func";
import { _SearchRouteCallService } from "@/app/server/routes/search-route-call/search-route-call.service";
import type { BigSearchCategory, BigSearchOutput } from "@shared/common";
import { defineComponent, ref } from "vue";
import { _PanelNavigationService } from "../../../../services/panel-navigation-manager.service";
import { TextDeserializer } from "@/app/functions/text-deseralizer.func";

export default defineComponent({
    components: {
        iconComponent,
        dropDownComponent,
        loaderComponent,
        bannerComponent,
        imageComponent
    },

    setup() {
        const debouncer = new Debouncer(1000),

        SearchApiCall = InjectService(_SearchRouteCallService),

        PanelNavService = InjectService(_PanelNavigationService),

        DropDown = ref<InstanceType<typeof dropDownComponent>>(),

        Searchtext = ref(""),

        Loader = ref<InstanceType<typeof loaderComponent>>(),

        SearchOutput = ref<BigSearchOutput<"activites" | "lesson">[]>([]),

        BannerImgUrl = APP_IMAGE_PATHs_CONFIGURATIONS.NO_SEARCH_MATCH

        return { debouncer, Searchtext, DropDown, Loader, SearchApiCall, SearchOutput, BannerImgUrl, PanelNavService }
    },

    computed: {
        hasNoValuesAtAll() {
            const [lessonOutput, activityOutput] = this.SearchOutput,

            lessonCount = lessonOutput?.likeables.length ?? 0,

            activityCount = activityOutput?.likeables.length ?? 0

            return (lessonCount + activityCount) < 1
        }
    },

    methods: {
        OnInput () {
            this.debouncer.debounce(() => {
                if(this.Searchtext)
                    if(this.DropDown?.Opened)
                        this.Search()
                    else this.DropDown?.ToggleDropDown()
            })
        },

        async Search () {
            if(!this.Loader) return

            const response = await this.Loader?.load(() => this.SearchApiCall.bigSearch(this.Searchtext),
                {
                    "spinner-loader": {
                        text: "searching", 
                        spinnerSize: 40
                    }
                }
            )

            if(!this.SearchApiCall.responseChecker(response)) return

            this.SearchOutput = response.data
        },

        Select (category: keyof BigSearchCategory, data: any) {
            this.PanelNavService.BigSearchSelect.emit({
                category,
                data
            })

            this.DropDown?.CloseDropDown()
        },

        hasValues (output: BigSearchOutput) {
            return output.likeables.length > 0
        },

        OnDropClose () {
            this.SearchOutput = []
        },

        bannerText () {
            if(this.Searchtext)
                return `No results found for "${this.Searchtext}".`
            else 
                return "Enter a valid keyword..."
        },

        deseralize (str: string) {
            return TextDeserializer(str)
        }
    }
})