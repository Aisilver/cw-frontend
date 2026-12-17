import { AssetsPathBuilder } from '../functions/asset-path-builder.func'

export const APP_IMAGE_PATHs_CONFIGURATIONS = {
  LOGO: AssetsPathBuilder({ name: 'logo', ext: 'png' }),

  LANDING_IMAGE: AssetsPathBuilder({ folder: 'images', name: 'landing-image', ext: 'png' }),

  MOBILE_LANDING_IMAGE: AssetsPathBuilder({
    folder: 'images',
    name: 'mobile-landing-image',
    ext: 'jpeg',
  }),

  CONNECTION_LOST: AssetsPathBuilder({
    folder: 'images',
    name: 'undraw_connection-lost_am29',
    ext: 'svg',
  }),

  USER_ICON: AssetsPathBuilder({ folder: 'images', name: 'user-icon', ext: 'png' }),

  NO_IMAGE: AssetsPathBuilder({ folder: 'images', name: 'no-image', ext: 'jpeg' }),

  SIGN_UP_PARENT_IMAGE: AssetsPathBuilder({
    folder: 'images',
    name: 'undraw_quality-time_ay6x',
    ext: 'svg',
  }),

  SIGN_UP_STUDENT_IMAGE: AssetsPathBuilder({
    folder: 'images',
    name: 'undraw_mathematics_0j2b',
    ext: 'svg',
  }),

  SIGN_UP_TEACHER_IMAGE: AssetsPathBuilder({
    folder: 'images',
    name: 'undraw_professor_d7zn',
    ext: 'svg',
  }),

  SIGN_UP_ACCOUNT_SETUP_IMAGE: AssetsPathBuilder({
    folder: 'images',
    name: 'undraw_secure-login_m11a',
    ext: 'svg',
  }),

  WELCOME: AssetsPathBuilder({ folder: 'images', name: 'undraw_welcome-cats_tw36', ext: 'svg' }),

  SERVER_FAILED: AssetsPathBuilder({
    folder: 'images',
    name: 'undraw_server-failure_syqp',
    ext: 'svg',
  }),

  HAPPY_ANNOUNCEMEENT: AssetsPathBuilder({
    folder: 'images',
    name: 'undraw_happy-announcement_23nf',
    ext: 'svg',
  }),

  SCHOOL_IMAGE: AssetsPathBuilder({ folder: 'images', name: 'school-image', ext: 'jpg' }),

  NO_SEARCH_MATCH: AssetsPathBuilder({folder: "images", name: "undraw_searching-everywhere_tffi", ext: "svg"}),

  MISSING_PIECE: AssetsPathBuilder({folder: "images", name: "undraw_missing-piece_ji4z", ext: "svg"}),

  EMPTY: AssetsPathBuilder({folder: "images", name: "undraw_empty_4zx0", ext: "svg"}),

  EMPTY_CART: AssetsPathBuilder({folder: 'images', name: "undraw_empty-cart_574u", ext: "svg"})
}
