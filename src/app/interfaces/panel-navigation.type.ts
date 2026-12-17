import type { Roles } from "@shared/common"
import type { IconConfig } from "./icon-configuration.type"

export type PanelNavigationNameConfig =  Partial<Record<Roles | 'any', string>>

export type PanelNavigationIconConfig = Partial<Record<Roles | "any", IconConfig>>

export type PanelNavigationConfiguration <PagesKeys = string> = {
    nameConfig: PanelNavigationNameConfig,
    baseRoute: PagesKeys,
    active?: boolean,
    accessibility: (Roles | "any")[],
    iconConfig: PanelNavigationIconConfig
}

export type PanelNavigation <PagesKeys = unknown> = {
    panelBaseRoute: string,
    routes: PanelNavigationConfiguration <PagesKeys> []
}