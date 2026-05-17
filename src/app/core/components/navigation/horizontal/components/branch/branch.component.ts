import {Component, Input, ViewChild} from '@angular/core';
import {BooleanInput} from '@angular/cdk/coercion';
import {MatMenu, MatMenuItem, MatMenuTrigger} from '@angular/material/menu';
import {NavigationItem} from "../../../navigation.types";
import {NgClass, NgForOf, NgIf, NgTemplateOutlet} from "@angular/common";
import {HorizontalNavigationBasicItemComponent} from "../basic/basic.component";
import {HorizontalNavigationDividerItemComponent} from "../divider/divider.component";
import {MatTooltip} from "@angular/material/tooltip";

@Component({
    selector: 'c-horizontal-navigation-branch-item',
    templateUrl: './branch.component.html',
    imports: [
        NgIf,
        NgClass,
        MatMenuTrigger,
        NgTemplateOutlet,
        MatMenu,
        NgForOf,
        MatMenuItem,
        HorizontalNavigationBasicItemComponent,
        HorizontalNavigationDividerItemComponent,
        MatTooltip
    ],
    standalone: true
})
export class HorizontalNavigationBranchItemComponent {
    /* eslint-disable @typescript-eslint/naming-convention */
    static ngAcceptInputType_child: BooleanInput;
    /* eslint-enable @typescript-eslint/naming-convention */

    @Input() child: boolean = false;
    @Input() item: NavigationItem;
    @Input() name: string;
    @ViewChild('matMenu', {static: true}) matMenu: MatMenu;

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
