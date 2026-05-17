import {ChangeDetectionStrategy, Component, Input} from '@angular/core';
import {NavigationItem} from "../../../navigation.types";
import {NgClass} from "@angular/common";

@Component({
    selector: 'c-horizontal-navigation-spacer-item',
    templateUrl: './spacer.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        NgClass
    ],
    standalone: true
})
export class HorizontalNavigationSpacerItemComponent {
    @Input() item: NavigationItem;
    @Input() name: string;

}
