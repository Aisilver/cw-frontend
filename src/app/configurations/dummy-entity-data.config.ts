import type { Account, User } from '@shared/entities'
import { CopyOf } from '../functions/copy-of.func'

export const APP_ENTITY_DUMMY_DATA = {
  USER: CopyOf<User>({
    firstName: '',
    lastName: '',
    gender: 'male',
    phoneNumber: "",
    maritalStatus: 'single',
  }),

  ACCOUNT: CopyOf<Account>({
    userName: '',
    password: '',
    type: "primary"
  }),
}
