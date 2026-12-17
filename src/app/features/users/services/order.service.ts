import { LocalStorage } from '@/app/classes/client-storage/clientStorage.class'
import { _GCModalService } from '@/app/features/shared/modals/g-centered-modal.service'
import { _CartService } from '@/app/features/users/services/cart.service'
import { InjectService } from '@/app/functions/inject-service.func'
import { _UserService } from '@/app/main-services/user-service/user.service'
import { _LessonRouteCallService } from '@/app/server/routes/lessons-route-call/lessons-route-call.service'
import { _OrdersRouteApiCallService } from '@/app/server/routes/orders-route-call/orders-route-call.service'
import type { ApiResponse } from '@shared/common'
import type { Order, Product } from '@shared/entities'

export class OrderService {
  private DoNotAskAgain_toTeach_localKey = 'd-n-a-ag-to-teach'

  private cartService = InjectService(_CartService)

  private userService = InjectService(_UserService)

  private GC_Modal = InjectService(_GCModalService)

  private lessonApiCall = InjectService(_LessonRouteCallService)

  private orderApiCall = InjectService(_OrdersRouteApiCallService)

  private storage = new LocalStorage()

  private get MyAcct() {
    return this.userService.MyAccount
  }

  private alreadyEnrolled(productId?: string) {
    const foundEnrolmentIndex = (this.MyAcct.myEnrolments ?? []).findIndex(
      (en) => en.productId == String(productId),
    )

    return foundEnrolmentIndex != -1
  }

  runCanTeacherTeachLessonCheck(product: Product) {
    for (const { teacherId } of product.teacherLessons ?? []) {
        if (teacherId == String(this.MyAcct.teacherId)) return false
      }

      return true
  }

  runCanStudentBuyLessonCheck(product: Product) {
    const { _id, availabaleSpaces } = product

    try {
      if (this.alreadyEnrolled(_id)) throw Error

      if (this.cartService.alreadyPurchsedFor(this.MyAcct.studentId, _id)) throw Error

      return availabaleSpaces > 1
    } catch {
      return false
    }
  }

  AddToCartForStudent(product: Product) {
    this.cartService.addSingle(String(this.MyAcct.studentId), product)
  }

  AddToCartForParent(product: Product) {
    this.GC_Modal.openParentChildEnrolSelect(product)
  }

  async teachLesson(product: Product) {
    let TaughtLesson

    const { name, _id, type } = product

    try {
      if (!this.storage.get<boolean>(this.DoNotAskAgain_toTeach_localKey)) {
        const { answer, doNotAskAgain } = await this.GC_Modal.openConfirmDialogue({
          title: `teaching ${name} class`,
          message: `are you sure you want to teach "${name}"`,
        })

        if (doNotAskAgain) this.storage.set(this.DoNotAskAgain_toTeach_localKey, true)

        if (!answer) {
          
          TaughtLesson = false

          return
        }
      }

      const response = await this.GC_Modal.openLoader(
        () => this.lessonApiCall.teachLesson(String(_id)),
        'assigning teacher',
      )

      if (!this.lessonApiCall.responseChecker(response)) throw Error(response.message)

      await this.GC_Modal.openDialogue({
        title: 'assignment confirmed',
        message: `you have successfully been assigned as a teacher for "${name}" ${type}.`,
        type: 'success',
      })

      this.userService.setTeacherLesson(response.data)

      TaughtLesson = true

    } catch (error: any) {
      await this.GC_Modal.openDialogue({
        title: 'assignment failed',
        message: `Oops unfortunately we encountered an issue assigning you to teach "${name}", try again later`,
        type: 'warning',
      })

      TaughtLesson = false
    }

    return TaughtLesson
  }

  async placeOrder (order: Order): Promise<ApiResponse<any>>{
    let res: ApiResponse<any>

    const createOrderResponse = await this.orderApiCall.createOrder(order)

    if(!this.orderApiCall.responseChecker(createOrderResponse)) throw Error(createOrderResponse.message)

    res = await this.orderApiCall.processOrder(createOrderResponse.data)

    if(!this.orderApiCall.responseChecker(res)) throw Error(res.message)

    return res
  }
}
