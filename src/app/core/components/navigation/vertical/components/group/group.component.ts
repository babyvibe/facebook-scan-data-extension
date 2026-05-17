import {Component, forwardRef, Input} from '@angular/core';
import {BooleanInput} from '@angular/cdk/coercion';
import {NavigationItem} from "../../../navigation.types";
import {NgClass, NgForOf, NgIf} from "@angular/common";
import {MatIcon} from "@angular/material/icon";
import {VerticalNavigationBasicItemComponent} from "../basic/basic.component";
import {VerticalNavigationCollapsableItemComponent} from "../collapsable/collapsable.component";
import {VerticalNavigationDividerItemComponent} from "../divider/divider.component";
import {VerticalNavigationSpacerItemComponent} from "../spacer/spacer.component";

@Component({
    selector: 'c-vertical-navigation-group-item',
    templateUrl: './group.component.html',
    imports: [
        NgClass,
        NgIf,
        MatIcon,
        NgForOf,
        VerticalNavigationBasicItemComponent,
        forwardRef(() => VerticalNavigationCollapsableItemComponent),
        VerticalNavigationDividerItemComponent,
        VerticalNavigationSpacerItemComponent
    ],
    standalone: true
})
export class VerticalNavigationGroupItemComponent {
    /* eslint-disable @typescript-eslint/naming-convention */
    static ngAcceptInputType_autoCollapse: BooleanInput;
    /* eslint-enable @typescript-eslint/naming-convention */

    @Input() autoCollapse: boolean;
    @Input() item: NavigationItem;
    @Input() name: string;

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
