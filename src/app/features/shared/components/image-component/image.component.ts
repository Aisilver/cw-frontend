import { Animator } from '@/app/classes/animator/animator.class'
import { defineComponent, ref } from 'vue'
import loaderComponent from '../loader-component/loader.component.vue'
import { APP_IMAGE_PATHs_CONFIGURATIONS } from '@/app/configurations/image-paths.config.ts'
import { InjectService } from '@/app/functions/inject-service.func.ts'
import { _ImageComponentService } from './services/image-component.service.ts'

type DefaultImageTypes = 'no-user' | 'no-image'

export default defineComponent({
  components: {
    loaderComponent,
  },

  props: {
    src: {
      type: String,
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

    service = InjectService(_ImageComponentService)

    return { ImgElement, animator, loader, service }
  },

  mounted() {
    this.setImageFit(this.objectFit)

    this.loadImage()
  },

  watch: {
    src() {
      this.loadImage()
    },

    objectFit(value) {
      this.setImageFit(value)
    }
  },
  
  methods: {
    setImageFit (fit = "cover") {
      //@ts-ignore
      if(this.ImgElement) this.animator.set(this.ImgElement, { objectFit: fit })
    },

    getDefaultImage(imgKey: DefaultImageTypes = 'no-image') {
      const {USER_ICON, NO_IMAGE} = APP_IMAGE_PATHs_CONFIGURATIONS

      switch (imgKey) {
        case 'no-user':
          return USER_ICON

        default:
          return NO_IMAGE
      }
    },

    async animateImgElement (duration = 3) {
      if(this.ImgElement) 
      await this.animator.from(this.ImgElement, {opacity: "0", duration})
    },

    async loadImage() {
      if(!this.src || !this.ImgElement) return

      if(!this.service.ImgRecord.has(this.src)) {
        const finalSrc = await this.loadImageWithLoader()

        this.service.ImgRecord.set(String(finalSrc), true)
      } else {
        this.ImgElement.src = this.src

        this.animateImgElement(1)
      }
    },

    async loadImageWithLoader() {
        if(!this.loader) return

        const defaultImage = this.getDefaultImage(this.defaultImage as DefaultImageTypes)
        
        let url = this.src ?? defaultImage

        await this.loader.load(() => new Promise<void>((res) => {
          if(!this.ImgElement) throw Error("image element cannot be found")

          this.ImgElement.onload = () => res()

          this.ImgElement.onerror = () => {
            url = defaultImage

            if(this.ImgElement) 
              this.ImgElement.src = url

              res()
          }

          this.ImgElement.src = url
        }))

        await this.animateImgElement()

        return url
    }
  },
})
