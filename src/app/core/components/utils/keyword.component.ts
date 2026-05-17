import {Component, Input} from '@angular/core';
import {BroadcastService} from "../../services/broadcast.service";
import {MatMenu, MatMenuTrigger} from "@angular/material/menu";
import {MatIconButton} from "@angular/material/button";
import {MatTooltip} from "@angular/material/tooltip";
import {NgForOf} from "@angular/common";

@Component({
    selector: 'chat-keyword',
    template: `
        <button [matMenuTriggerFor]="cKeyword" mat-icon-button matTooltip="Từ khóa" matTooltipPosition="right">
            <i class="fa-duotone fa-quote-left fa-icon icon-size-5"></i>
        </button>
        <mat-menu #cKeyword xPosition="after" yPosition="above" class="pt-2">
            <div *ngFor="let k of keywordOptions" class="px-3 mb-2">
                <button (click)="insertKeyword(k.value)"
                        matTooltip="{{k.title}}" matTooltipPosition="left"
                        class="bg-stone-200 text-sm px-2 py-1 rounded-3xl">
                    {{ k.value }}
                </button>
            </div>
        </mat-menu>`,
    imports: [
        MatMenuTrigger,
        MatIconButton,
        MatTooltip,
        MatMenu,
        NgForOf
    ],
    standalone: true
})

export class KeywordComponent {
    @Input('insert-event') event: string;
    keywordOptions = [
        {
            value: '{{FULL_NAME}}',
            title: 'Tên khách hàng'
        },
        {
            value: '{{CONTENT1|CONTENT2|CONTENT3}}',
            title: 'Ngẫu nhiên chọn 1 nội dung (cách nhau bởi dấu |)'
        },
    ];

    constructor(private broadcast: BroadcastService) {
    }

    insertKeyword(keyword: string) {
        this.broadcast.broadcast(this.event, keyword);
    }
}
