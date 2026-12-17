import { Subject } from "@/app/classes/subject-event/subject-event.class";
import { CopyOf } from "@/app/functions/copy-of.func";
import { DefineService } from "@/app/functions/define-service.func";
import type { Enrollment, Product, Student } from "@shared/entities";

class CartService {
    private cart: Enrollment[] = []

    private ProductsPriceMap = new Map<string, number> 

    readonly onCartUpDate = new Subject<void>() 

    private createEnrolment (productId: string, studentId: string): Enrollment{
        return {
            status: "pending",
            productId,
            studentId
        }
    }

    private addToCart(...enrolments: Enrollment[]) {
        this.cart = [...this.cart, ...enrolments]

        this.onCartUpDate.emit()
    }

    private findEnrollmentId (enrollment: Partial<Enrollment>) {
        const {productId, studentId} = enrollment

        return this.cart.findIndex(en => en.productId == String(productId) && en.studentId == String(studentId))
    }

    private priceMapKeyGen (studentId: string, productId: string) {
        return `${studentId}-${productId}`
    }

    private addToPriceMap (studentId: string, product: Product) {
        this.ProductsPriceMap.set(this.priceMapKeyGen(studentId, String(product._id)), product.price)
    }

    private deleteFromPriceMap (studentId: string, productId: string) {
        this.ProductsPriceMap.delete(this.priceMapKeyGen(studentId, productId))
    }

    getEnrolmentsInCart = () => CopyOf(this.cart)

    getGrandTotal() {
        return [...this.ProductsPriceMap.values()].reduce((prev, curr) => prev + curr, 0)
    }

    alreadyPurchsedFor (studentId?: string, productId?: string) {
        return this.findEnrollmentId({studentId, productId}) != -1
    }

    deleteFromCart (enrollment: Partial<Enrollment>) {
        const {studentId, productId} = enrollment,
        
        foundEnrolmentIndex = this.findEnrollmentId(enrollment)
        
        if(foundEnrolmentIndex < 0) return 

        this.cart.splice(foundEnrolmentIndex, 1)

        this.deleteFromPriceMap(String(studentId), String(productId))

        this.onCartUpDate.emit()
    }

    addSingle(studentId: string, product: Product) {
        this.addToPriceMap(studentId, product)

        this.addToCart(this.createEnrolment(String(product._id), String(studentId)))
    }

    clearCart() {
        this.cart = []

        this.ProductsPriceMap.clear()

        this.onCartUpDate.emit()
    }
}

export const _CartService = DefineService("cart-service", new CartService())