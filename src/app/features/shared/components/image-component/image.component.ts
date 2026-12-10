import { Animator } from '@/app/classes/animator/animator.class'
import { defineComponent, ref } from 'vue'
import loaderComponent from '../loader-component/loader.component.vue'
import { APP_IMAGE_PATHs_CONFIGURATIONS } from '@/app/configurations/image-paths.config.ts'
import { InjectService } from '@/app/functions/inject-service.func.ts'
import { _ImageComponentService } from './services/image-component.service.ts'
import type { Media } from '@shared/entities/media.entity.js'
import { _ServerCallService } from '@/app/server/services/server-call.sevice.ts'

type DefaultImageTypes = 'no-user' | 'no-image'

export default defineComponent({
  components: {
    loaderComponent,
  },

  props: {
    src: {
      required: false
    },

    defaultImage: {
      type: String,
    },

    objectFit: {
      type: String,
    },
  },

  setup() {
    const ImgElement = ref<HTMLImageElement | null>(null),
      animator = new Animator(),
      loader = ref<InstanceType<typeof loaderComponent> | null>(null),
      service = InjectService(_ImageComponentService),
      serverCallService = InjectService(_ServerCallService)

    return { ImgElement, animator, loader, service, serverCallService }
  },

  mounted() {
    this.setImageFit(this.objectFit)

    this.loadImage()

    console.log(this.src)
  },

  watch: {
    src() {
      this.loadImage()
    },

    objectFit(value) {
      this.setImageFit(value)
    },
  },

  methods: {
    setImageFit(fit = 'cover') {
      //@ts-ignore
      if (this.ImgElement) this.animator.set(this.ImgElement, { objectFit: fit })
    },

    getDefaultImage() {
      const { USER_ICON, NO_IMAGE } = APP_IMAGE_PATHs_CONFIGURATIONS

      switch (this.defaultImage as DefaultImageTypes) {
        case 'no-user':
          return USER_ICON

        default:
          return NO_IMAGE
      }
    },

    async animateImgElement(duration = 3) {
      if (this.ImgElement) await this.animator.from(this.ImgElement, { opacity: '0', duration })
    },

    async loadImage() {
      if (!this.ImgElement) return

      const url = this.srcDeserializer(this.src)

      if (!this.service.ImgRecord.has(url)) {
        const finalSrc = await this.loadImageWithLoader()

        this.service.ImgRecord.set(String(finalSrc), true)
      } else {
        this.ImgElement.src = url ?? this.getDefaultImage()

        this.animateImgElement(1)
      }
    },

    async loadImageWithLoader() {
      if (!this.loader) return

      let url = this.srcDeserializer(this.src)

      await this.loader.load(
        () =>
          new Promise<void>((res) => {
            if (!this.ImgElement) throw Error('image element cannot be found')

            this.ImgElement.onload = () => res()

            this.ImgElement.onerror = () => {
              url = this.getDefaultImage()

              if (this.ImgElement) this.ImgElement.src = url

              res()
            }

            this.ImgElement.src = url
          }),
      )

      await this.animateImgElement()

      return url
    },

    srcDeserializer (src?: any) {
      if(!src) 
        return this.getDefaultImage()
      else if(typeof src == "string")
        return src
      else {
        const {name, ext} = src as Media

        return this.serverCallService.apiURLFormatter(["media", `${name}.${ext}`])
      }
    }
  },
})
