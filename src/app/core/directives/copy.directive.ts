import {Component, Directive, HostListener, Inject, Input} from "@angular/core";
import {Clipboard} from "@angular/cdk/clipboard";
import {MAT_SNACK_BAR_DATA, MatSnackBar} from "@angular/material/snack-bar";

@Directive({
    selector: '[copy]',
    standalone: true
})
export class CopyDirective {
    @Input() copy: any;

    constructor(private clipboard: Clipboard, private snackBar: MatSnackBar) {
    }

    @HostListener('click') OnClick() {
        this.clipboard.copy(this.copy);

        this.snackBar.openFromComponent(CopiedComponent, {
            data: this.copy,
            duration: 800,
            horizontalPosition: 'right',
            verticalPosition: 'top',
            panelClass: 'snackBarSuccess',
        });
    }
}

@Component({
    selector: 'copied-snackbar',
    template: `
        <div class="truncate"><i class="fa-light fa-copy icon-size-3.5 mr-2"></i>Đã copy: {{text}}</div>
    `
})
export class CopiedComponent {
    constructor(@Inject(MAT_SNACK_BAR_DATA) public text?: string) {
    }
}
