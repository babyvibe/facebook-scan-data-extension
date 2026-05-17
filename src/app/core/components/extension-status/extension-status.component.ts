import {Component, OnInit, OnDestroy} from '@angular/core';
import {NgIf} from "@angular/common";
import {MatTooltip} from "@angular/material/tooltip";
import {ExtensionService} from "../extension/extension.service";
import {Subject, takeUntil} from "rxjs";

@Component({
    selector: 'extension-status',
    templateUrl: './extension-status.component.html',
    standalone: true,
    imports: [
        NgIf,
        MatTooltip
    ]
})
export class ExtensionStatusComponent implements OnInit, OnDestroy {
    isInstalled: boolean = false;
    isChecking: boolean = true;
    private _unsubscribeAll: Subject<any> = new Subject<any>();

    constructor(private _extensionService: ExtensionService) {
    }

    ngOnInit(): void {
        // Subscribe to extension installation status
        this._extensionService.installed
            .pipe(takeUntil(this._unsubscribeAll))
            .subscribe((installed: boolean) => {
                this.isInstalled = installed;
                this.isChecking = false;
            });

        // Initial check
        setTimeout(() => {
            if (this.isChecking) {
                this.isChecking = false;
            }
        }, 5000); // Timeout after 5 seconds
    }

    ngOnDestroy(): void {
        // Unsubscribe from all subscriptions
        this._unsubscribeAll.next(null);
        this._unsubscribeAll.complete();
    }

    /**
     * Retry checking extension
     */
    retryCheck(): void {
        this.isChecking = true;
        this._extensionService.checkExtension();

        setTimeout(() => {
            if (this.isChecking) {
                this.isChecking = false;
            }
        }, 5000);
    }
}

