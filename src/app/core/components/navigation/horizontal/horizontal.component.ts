import {Component, Input, OnDestroy, OnInit, ViewEncapsulation} from '@angular/core';
import {Subject, takeUntil} from 'rxjs';
import {Navigation, NavigationItem} from "../navigation.types";
import {NavigationService} from "../navigation.service";
import {CAnimations} from "../../../config/animations";
import {UtilsService} from "../../../services/utils.service";
import {NgForOf, NgIf} from "@angular/common";
import {HorizontalNavigationBasicItemComponent} from "./components/basic/basic.component";
import {HorizontalNavigationBranchItemComponent} from "./components/branch/branch.component";
import {HorizontalNavigationSpacerItemComponent} from "./components/spacer/spacer.component";

@Component({
    selector: 'c-horizontal-navigation',
    templateUrl: './horizontal.component.html',
    styleUrls: ['./horizontal.component.scss'],
    animations: CAnimations,
    encapsulation: ViewEncapsulation.None,
    imports: [
        NgForOf,
        NgIf,
        HorizontalNavigationBasicItemComponent,
        HorizontalNavigationBranchItemComponent,
        HorizontalNavigationSpacerItemComponent
    ],
    standalone: true
})
export class HorizontalNavigationComponent implements OnInit, OnDestroy {
    @Input() name: string = this._utilsService.randomId();

    navigation: NavigationItem[];

    private _unsubscribeAll: Subject<any> = new Subject<any>();

    constructor(private _navigationService: NavigationService, private _utilsService: UtilsService) {
    }

    ngOnInit(): void {
        // Subscribe to navigation data
        this._navigationService.navigation
            .pipe(takeUntil(this._unsubscribeAll))
            .subscribe((navigation: Navigation) => {
                this.navigation = navigation.default;
            });

        // Make sure the name input is not an empty string
        if (this.name === '') {
            this.name = this._utilsService.randomId();
        }
    }

    ngOnDestroy(): void {
        // Unsubscribe from all subscriptions
        this._unsubscribeAll.next(null);
        this._unsubscribeAll.complete();
    }

    /**
     * Track by function for ngFor loops
     *
     * @param index
     * @param item
     */
    trackByFn(index: number, item: any): any {
        return item.id || index;
    }
}
