import {Component, ViewEncapsulation} from '@angular/core';
import {LoadingBarComponent} from "../../../components/loading-bar/loading-bar.component";
import {RouterOutlet} from "@angular/router";
import {NgIf} from "@angular/common";

@Component({
    selector: 'empty-layout',
    templateUrl: './empty.component.html',
    encapsulation: ViewEncapsulation.None,
    imports: [
        LoadingBarComponent,
        RouterOutlet,
        NgIf
    ],
    standalone: true
})
export class EmptyLayoutComponent {
}
