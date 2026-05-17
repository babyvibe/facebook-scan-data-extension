import {Component} from '@angular/core';
import {MatDialogActions, MatDialogClose, MatDialogContent} from "@angular/material/dialog";
import {MatProgressBar} from "@angular/material/progress-bar";
import {NgIf} from "@angular/common";
import {MatButton} from "@angular/material/button";

@Component({
    selector: 'export-component',
    templateUrl: './export.component.html',
    imports: [
        MatDialogContent,
        MatProgressBar,
        NgIf,
        MatDialogActions,
        MatButton,
        MatDialogClose
    ],
    standalone: true
})

export class ExportComponent {
    error = '';
}
