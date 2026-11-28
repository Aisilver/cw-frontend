import { DefineService } from "@/app/functions/define-service.func";

class ImageComponentService {
    ImgRecord = new Map<string, boolean>()
}

export const _ImageComponentService = DefineService("image-comp-service", new ImageComponentService)