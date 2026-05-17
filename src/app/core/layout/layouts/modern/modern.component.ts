import {Component, Inject, OnInit, ViewEncapsulation} from '@angular/core';
import {DOCUMENT, NgIf} from "@angular/common";
import {HorizontalNavigationComponent} from "../../../components/navigation/horizontal/horizontal.component";
import {LoadingBarComponent} from "../../../components/loading-bar/loading-bar.component";
import {UserComponent} from "../../common/user/user.component";
import {RouterLink, RouterOutlet} from "@angular/router";
import {ExtensionStatusComponent} from "../../../components/extension-status/extension-status.component";
import {ExtensionService} from "../../../components/extension/extension.service";

@Component({
    selector: 'modern-layout',
    templateUrl: './modern.component.html',
    encapsulation: ViewEncapsulation.None,
    imports: [
        LoadingBarComponent,
        NgIf,
        HorizontalNavigationComponent,
        UserComponent,
        RouterOutlet,
        RouterLink,
        ExtensionStatusComponent
    ],
    standalone: true
})
export class ModernLayoutComponent implements OnInit {
    isDark = false;
    isExtensionConnected = false;

    constructor(
        @Inject(DOCUMENT) private _document: Document,
        private _extensionService: ExtensionService
    ) {}

    ngOnInit(): void {
        this.isDark = this._document.body.classList.contains('dark');
        this._extensionService.installed.subscribe(v => this.isExtensionConnected = v);
    }

    toggleScheme(): void {
        const body = this._document.body;
        if (this.isDark) {
            body.classList.remove('dark');
            body.classList.add('light');
            this.isDark = false;
        } else {
            body.classList.remove('light');
            body.classList.add('dark');
            this.isDark = true;
        }
    }
}
