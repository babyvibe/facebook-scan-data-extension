import {Component, Input} from '@angular/core';
import {NavigationItem} from "../../../navigation.types";
import {NgClass} from "@angular/common";

@Component({
    selector: 'c-vertical-navigation-spacer-item',
    templateUrl: './spacer.component.html',
    imports: [
        NgClass
    ],
    standalone: true
})
export class VerticalNavigationSpacerItemComponent {
    @Input() item: NavigationItem;
    @Input() name: string;

}
