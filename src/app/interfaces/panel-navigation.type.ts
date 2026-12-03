import type { Roles } from "@shared/common"
import type { IconConfig } from "./icon-configuration.type"

export type PagesKeys = "/" | "lessons" | "orders" | "users"

export type PanelNavigationNameConfig =  Partial<Record<Roles, string>>

export type PanelNavigationIconConfig = Partial<Record<Roles, IconConfig>>

export type PanelNavigationConfiguration = {
    nameConfig: PanelNavigationNameConfig,
    baseRoute: PagesKeys,
    active?: boolean,
    accessibility: (Roles | "any")[],
    iconConfig: PanelNavigationIconConfig
}

export type PanelNavigation = {
    panelBaseRoute: string,
    routes: PanelNavigationConfiguration []
}