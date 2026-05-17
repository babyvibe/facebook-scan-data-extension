import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnDestroy, OnInit, ViewEncapsulation} from '@angular/core';
import {MatIconButton, MatButton} from "@angular/material/button";
import {MatMenu, MatMenuItem} from "@angular/material/menu";
import {MatDivider} from "@angular/material/divider";
import {MatTooltip} from "@angular/material/tooltip";
import {RouterLink} from "@angular/router";
import {NgIf} from "@angular/common";
import {ExtensionService} from "../../../components/extension/extension.service";
import {PageService} from "../../../services/page.service";
import {FacebookUserService} from "../../../services/facebook-user.service";
import {Subject, takeUntil, filter} from "rxjs";

@Component({
    selector: 'user',
    templateUrl: './user.component.html',
    encapsulation: ViewEncapsulation.None,
    changeDetection: ChangeDetectionStrategy.OnPush,
    exportAs: 'user',
    imports: [
        MatIconButton,
        MatButton,
        MatMenu,
        MatDivider,
        MatTooltip,
        RouterLink,
        MatMenuItem,
        NgIf
    ],
    standalone: true
})
export class UserComponent implements OnInit, OnDestroy {
    private _unsubscribeAll: Subject<any> = new Subject<any>();

    // Lưu tên hiển thị của người dùng đăng nhập
    userDisplayName: string = 'Facebook User';

    // Facebook user info
    fbUserId: string | null = null;
    fbUserName: string | null = null;
    fbUserAvatar: string | null = null;
    isLoadingFbUser: boolean = true;

    // Extension status
    installedExtension: boolean = false;


    constructor(
        private _extensionService: ExtensionService,
        private _pageService: PageService,
        private _facebookUserService: FacebookUserService,
        private _changeDetectorRef: ChangeDetectorRef
    ) {
    }

    ngOnInit(): void {
        this._facebookUserService.fbUser$
            .pipe(takeUntil(this._unsubscribeAll))
            .subscribe(fbUser => {
                const oldUserId = this.fbUserId;
                const oldUserName = this.fbUserName;

                if (fbUser) {
                    this.fbUserId = fbUser.userId;
                    this.fbUserName = fbUser.userName;
                    this.fbUserAvatar = fbUser.userAvatar;
                    this.isLoadingFbUser = false;

                    // console.log('[UserComponent] FB User updated:', fbUser);

                    // Auto load pages và package nếu userId hoặc userName thay đổi hoặc force reload
                    // userName thay đổi = chuyển từ page -> profile hoặc ngược lại (cùng UID nhưng khác type)
                    if (oldUserId !== fbUser.userId || oldUserName !== fbUser.userName) {
                        this._pageService.loadPages(fbUser.userId);
                    } else if (!this._pageService.hasCache(fbUser.userId)) {
                        // console.log('[UserComponent] No pages cache, loading pages...');
                        this._pageService.loadPages(fbUser.userId);
                    } else {
                        // console.log('[UserComponent] User same and has cache, skip loading pages');
                    }
                } else {
                    this.fbUserId = null;
                    this.fbUserName = null;
                    this.fbUserAvatar = null;
                }

                this._changeDetectorRef.markForCheck();
            });

        // Subscribe to loading state
        this._facebookUserService.loading$
            .pipe(takeUntil(this._unsubscribeAll))
            .subscribe(loading => {
                this.isLoadingFbUser = loading;
                this._changeDetectorRef.markForCheck();
            });

        // Subscribe to extension installation status
        this._extensionService.installed
            .pipe(
                takeUntil(this._unsubscribeAll),
                filter((installed, index) => index === 0 || installed)
            )
            .subscribe(installed => {
                this.installedExtension = installed;
                if (installed) {
                    this._facebookUserService.loadUser();
                }
                this._changeDetectorRef.markForCheck();
            });
    }

    ngOnDestroy(): void {
        this._unsubscribeAll.next(null);
        this._unsubscribeAll.complete();
    }

    /**
     * Load Facebook user info from extension (with cache)
     */
    loadFacebookUser(forceReload: boolean = false): void {
        this._facebookUserService.loadUser(forceReload);
    }

    /**
     * Reload Facebook user (force refresh)
     */
    reloadFacebookUser(): void {
        this._pageService.clearCache();
        this._facebookUserService.reloadUser();
    }

    /**
     * Open Facebook login
     */
    openFacebookLogin(): void {
        window.open('https://www.facebook.com', '_blank');
    }
}

