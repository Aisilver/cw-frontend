import { DefineService } from "@/app/functions/define-service.func";
import type { Roles } from "@shared/common";
import type { Account, Admin, Enrollment, TeacherLesson } from "@shared/entities";

class UserService {
    private declare _MyAccount: Account;

    private switchedToAdmin = false

    LoggedOut = false

    get MyAccount () {
        if(!this._MyAccount) throw Error("User has not logged in yet")

        return this._MyAccount
    }

    get isLoggedIn () {
        try {
            return !this.MyAccount == false && this.LoggedOut != true
        } catch {
            return false 
        }
    }

    get Role (): Roles {
        if(this.switchedToAdmin) return "admin"

        //@ts-ignore
        return this.getRole(this.MyAccount)
    }

    logout () {
        this.LoggedOut = true
    }

    setAccount (acct: Account) {
        this._MyAccount = acct

        this.LoggedOut = false
    }

    getRole(acct?: Account) {
        if(!acct) return 'unknown'
            
        const {studentId, teacherId, parentId} = acct
    
        if(teacherId)
            return "teacher"
        else if(parentId)
            return "parent"
        else if(studentId)
            return "student"
    }

    setAdmin(admin: Admin) {
        this.MyAccount.admin = admin
    }

    setEnrollments (enrollments: Enrollment[]) {
        this.MyAccount.myEnrolments = [...(this.MyAccount.myEnrolments ?? []), ...enrollments]
    }

    setTeacherLesson (t_lesson: TeacherLesson) {
        this.MyAccount.myLessons = [...(this.MyAccount.myLessons ?? []), t_lesson]
    }

    onSwitchToAdmin(){
        this.switchedToAdmin = true
    }

    onSwitchToUser() {
        this.switchedToAdmin = false
    }
}

export const _UserService = DefineService("user-service", new UserService())