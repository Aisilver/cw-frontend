import type { Roles } from "@shared/common"
import type { IconConfig } from "./icon-configuration.type"

export type PagesKeys = "/" | "lessons" | "orders" | "users"

export type PanelNavigation = {
    nameConfig?: Partial<Record<Roles, string>>,
    baseRoute: PagesKeys,
    active?: boolean,
    accessibility: (Roles | "any")[],
    iconConfig: Partial<Record<Roles, IconConfig>>
}