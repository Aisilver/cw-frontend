import type { Account, Product, User } from '@shared/entities'
import { CopyOf } from '../functions/copy-of.func'
import { APP_LESSON_LOCATIONS } from '../features/admin/routes/lessons/configurations/lesson-locations.config'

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

  PRODUCT: CopyOf<Product>({
    name: "",
    description: "",
    location: String(APP_LESSON_LOCATIONS[0]),
    totalSpaces: 20,
    availabaleSpaces: 20,
    price: 20,
    type: "lesson", 
  })
}
