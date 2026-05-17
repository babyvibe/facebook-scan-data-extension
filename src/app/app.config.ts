import {APP_INITIALIZER, ApplicationConfig, DEFAULT_CURRENCY_CODE, importProvidersFrom, LOCALE_ID} from "@angular/core";
import {APP_BASE_HREF, registerLocaleData} from "@angular/common";
import vi from "@angular/common/locales/vi";
import {provideAnimations} from "@angular/platform-browser/animations";
import {HttpClientModule} from "@angular/common/http";
import {PreloadAllModules, provideRouter, withInMemoryScrolling, withPreloading} from "@angular/router";
import {coreProvider} from "./core/core.provider";
import {NavigationService} from "./core/components/navigation/navigation.service";
import {navigationACL} from "./core/config/navigation.data";
import {appRoutes} from "./app.routes";

registerLocaleData(vi);

export const appConfig: ApplicationConfig = {
    providers: [
        provideAnimations(),
        importProvidersFrom(HttpClientModule),
        provideRouter(appRoutes,
            withPreloading(PreloadAllModules),
            withInMemoryScrolling({scrollPositionRestoration: 'enabled'}),
        ),
        // Core
        coreProvider(),
        // Other config
        {provide: APP_BASE_HREF, useValue: '/'},
        {provide: LOCALE_ID, useValue: 'vi'},
        {provide: DEFAULT_CURRENCY_CODE, useValue: 'VND'},
        {
            // Khởi chạy đầu tiên nhất.
            provide: APP_INITIALIZER,
            deps: [NavigationService],
            useFactory: initAppFactory,
            multi: true
        }
    ]
}

function initAppFactory(_navigationService: NavigationService) {
  return () => new Promise<void>((resolve, reject) => {
    console.log('Initializing application...');
    _navigationService.init(navigationACL).then(() => {
        console.log('NavigationService initialized.');
        resolve();
      })
      .catch(error => {
        console.error('Error initializing NavigationService:', error);
        reject(error);
      });
  });
}
