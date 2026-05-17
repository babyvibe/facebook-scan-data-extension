import {Component, Input, OnInit} from '@angular/core';
import {IsActiveMatchOptions, RouterLink, RouterLinkActive} from '@angular/router';
import {NavigationItem} from "../../../navigation.types";
import {UtilsService} from "../../../../../services/utils.service";
import {NgClass, NgIf, NgTemplateOutlet} from "@angular/common";
import {MatTooltip} from "@angular/material/tooltip";
import {MatMenuItem} from "@angular/material/menu";

@Component({
    selector: 'c-horizontal-navigation-basic-item',
    templateUrl: './basic.component.html',
    imports: [
        NgClass,
        NgIf,
        RouterLink,
        RouterLinkActive,
        MatTooltip,
        NgTemplateOutlet,
        MatMenuItem
    ],
    standalone: true
})
export class HorizontalNavigationBasicItemComponent implements OnInit {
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
