import {Component, Input} from '@angular/core';
import {IsActiveMatchOptions, RouterLink, RouterLinkActive} from '@angular/router';
import {NavigationItem} from "../../../navigation.types";
import {UtilsService} from "../../../../../services/utils.service";
import {NgClass, NgIf, NgTemplateOutlet} from "@angular/common";
import {MatTooltip} from "@angular/material/tooltip";

@Component({
    selector: 'c-vertical-navigation-basic-item',
    templateUrl: './basic.component.html',
    imports: [
        NgClass,
        NgIf,
        RouterLink,
        RouterLinkActive,
        MatTooltip,
        NgTemplateOutlet
    ],
    standalone: true
})
export class VerticalNavigationBasicItemComponent {
    @Input() item: NavigationItem;
    @Input() name: string;

    isActiveMatchOptions: IsActiveMatchOptions;

    constructor(private _utilsService: UtilsService) {
        // Set the equivalent of {exact: false} as default for active match options.
        // We are not assigning the item.isActiveMatchOptions directly to the
        // [routerLinkActiveOptions] because if it's "undefined" initially, the router
        // will throw an error and stop working.
        this.isActiveMatchOptions = this._utilsService.subsetMatchOptions;
    }

    ngOnInit(): void {
        // Set the "isActiveMatchOptions" either from item's
        // "isActiveMatchOptions" or the equivalent form of
        // item's "exactMatch" option
        this.isActiveMatchOptions =
            this.item.isActiveMatchOptions ?? this.item.exactMatch
                ? this._utilsService.exactMatchOptions
                : this._utilsService.subsetMatchOptions;
    }
}
