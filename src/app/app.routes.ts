import {Route} from '@angular/router';
import {LayoutComponent} from "./core/layout/layout.component";

export const appRoutes: Route[] = [
    // Routes for authenticated users
    {
        path: '',
        component: LayoutComponent,
        children: [
            {
                path: 'dashboards',
                loadChildren: () => import('./modules/home/home.routes')
            },
            {
                path: 'scan',
                loadChildren: () => import('./modules/scan/scan.routers')
            },
            {
                path: 'tool',
                loadChildren: () => import('./modules/tool/tool.routes')
            },
            {
                path: '**',
                redirectTo: 'dashboards'
            }
        ]
    }
]
