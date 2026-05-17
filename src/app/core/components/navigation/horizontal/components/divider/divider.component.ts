import {Component, Input} from '@angular/core';
import {NavigationItem} from "../../../navigation.types";
import {NgClass} from "@angular/common";

@Component({
    selector: 'c-horizontal-navigation-divider-item',
    templateUrl: './divider.component.html',
    imports: [
        NgClass
    ],
    standalone: true
})
export class HorizontalNavigationDividerItemComponent {
    @Input() item: NavigationItem;
    @Input() name: string;

}
