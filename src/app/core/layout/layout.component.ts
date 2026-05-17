import {Component, Inject, OnDestroy, OnInit, Renderer2, ViewEncapsulation} from '@angular/core';
import {DOCUMENT, NgIf} from '@angular/common';
import {Subject, takeUntil} from 'rxjs';
import {Layout} from "./layout.types";
import {PlatformService} from "../services/platform.service";
import {themeConfig} from "../config/theme";
import {EmptyLayoutComponent} from "./layouts/empty/empty.component";
import {ModernLayoutComponent} from "./layouts/modern/modern.component";
import {ActivatedRoute, NavigationEnd, Router} from "@angular/router";
import {filter} from "rxjs/operators";

@Component({
    selector: 'layout',
    templateUrl: './layout.component.html',
    styleUrls: ['./layout.component.scss'],
    encapsulation: ViewEncapsulation.None,
    imports: [
        EmptyLayoutComponent,
        ModernLayoutComponent,
        NgIf
    ],
    standalone: true
})
export class LayoutComponent implements OnInit, OnDestroy {
    layout: Layout = themeConfig.layout;
    private _unsubscribeAll: Subject<any> = new Subject<any>();

    constructor(
        private _activatedRoute: ActivatedRoute,
        @Inject(DOCUMENT) private _document: any,
        private _renderer2: Renderer2,
        private _router: Router,
        private _platformService: PlatformService
    ) {
    }

    ngOnInit(): void {
        // Add class name for the currently selected scheme
        this._document.body.classList.add(themeConfig.scheme);
        // Add class name for the currently selected theme
        this._document.body.classList.add(themeConfig.theme);

        // Subscribe to NavigationEnd event
        this._router.events.pipe(
            filter(event => event instanceof NavigationEnd),
            takeUntil(this._unsubscribeAll)
        ).subscribe(() => {

            // Cập nhật layout tương ứng với mỗi router
            this._updateLayout();
        });

        // Set the OS name
        this._renderer2.addClass(this._document.body, this._platformService.osName);
    }

    ngOnDestroy(): void {
        // Unsubscribe from all subscriptions
        this._unsubscribeAll.next(null);
        this._unsubscribeAll.complete();
    }

    /**
     * Update the selected layout
     */
    private _updateLayout(): void {
        // Get the current activated route
        let route = this._activatedRoute;
        while (route.firstChild) {
            route = route.firstChild;
        }

        // 1. Set the layout from the config
        this.layout = themeConfig.layout;

        // 2. Get the query parameter from the current route and
        // set the layout and save the layout to the config
        // const layoutFromQueryParam = (route.snapshot.queryParamMap.get('layout') as Layout);
        // if (layoutFromQueryParam) {
        //     this.layout = layoutFromQueryParam;
        //     if (this.config) {
        //         this.config.layout = layoutFromQueryParam;
        //     }
        // }

        // 3. Iterate through the paths and change the layout as we find
        // a config for it.
        //
        // The reason we do this is that there might be empty grouping
        // paths or componentless routes along the path. Because of that,
        // we cannot just assume that the layout configuration will be
        // in the last path's config or in the first path's config.
        //
        // So, we get all the paths that matched starting from root all
        // the way to the current activated route, walk through them one
        // by one and change the layout as we find the layout config. This
        // way, layout configuration can live anywhere within the path and
        // we won't miss it.
        //
        // Also, this will allow overriding the layout in any time so we
        // can have different layouts for different routes.
        const paths = route.pathFromRoot;
        paths.forEach((path) => {

            // Check if there is a 'layout' data
            if (path.routeConfig && path.routeConfig.data && path.routeConfig.data.layout) {
                // Set the layout
                this.layout = path.routeConfig.data.layout;
            }
        });
    }
}
