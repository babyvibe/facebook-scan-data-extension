import {httpInterceptorProviders} from "./http-interceptors";
import {APP_INITIALIZER, Provider} from "@angular/core";
import {MATERIAL_SANITY_CHECKS} from "@angular/material/core";
import {MAT_FORM_FIELD_DEFAULT_OPTIONS} from "@angular/material/form-field";
import {provideTransloco, Translation, TranslocoService} from "@ngneat/transloco";
import {sysConfig} from "./config/system";
import {Observable} from "rxjs";
import {Settings} from "luxon";

Settings.defaultLocale = "vi";

export const coreProvider = (): Array<Provider> => {
    return [
        httpInterceptorProviders,
        {
            // Disable 'theme' sanity check
            provide: MATERIAL_SANITY_CHECKS,
            useValue: {
                doctype: true,
                theme: false,
                version: true
            }
        },
        {
            // Use the 'fill' appearance on Angular Material form fields by default
            provide: MAT_FORM_FIELD_DEFAULT_OPTIONS,
            useValue: {
                appearance: 'outline'
            }
        },
        // Transloco Config
        provideTransloco({
            config: {
                availableLangs: [
                    {
                        id: 'vn',
                        label: 'Việt Nam'
                    },
                    {
                        id: 'en',
                        label: 'English'
                    },
                ],
                defaultLang: 'en',
                fallbackLang: 'vi',
                reRenderOnLangChange: true,
                prodMode: sysConfig.production
            },
            // loader: TranslocoHttpLoader,
        }),
        {
            // Preload the default language before the app starts to prevent empty/jumping content
            provide: APP_INITIALIZER,
            deps: [TranslocoService],
            useFactory: (translocoService: TranslocoService) => (): Observable<Translation> => {
                const defaultLang = translocoService.getDefaultLang();
                translocoService.setActiveLang(defaultLang);

                return translocoService.load(defaultLang);
            },
            multi: true
        },
    ]
}
