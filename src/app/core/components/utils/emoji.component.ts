import {Component, Input} from '@angular/core';
import {BroadcastService} from "../../services/broadcast.service";
import {MatMenu, MatMenuTrigger} from "@angular/material/menu";
import {MatIconButton} from "@angular/material/button";
import {MatTooltip} from "@angular/material/tooltip";
import {NgForOf} from "@angular/common";

@Component({
    selector: 'emoji',
    template: `
        <button [matMenuTriggerFor]="cEmoji" mat-icon-button matTooltip="Icon" matTooltipPosition="right">
            <i class="fa-light fa-face-smile fa-icon icon-size-5"></i>
        </button>
        <mat-menu #cEmoji class="c-emoji" xPosition="after" yPosition="above">
            <div *ngFor="let i of emojis" class="px-1">
                <div class="title">{{ i.cat }}</div>
                <div *ngFor="let j of i.emoji">
                    <span *ngFor="let k of j" (click)="select(k)" class="emj">{{ k }}</span>
                </div>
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

export class EmojiComponent {
    emojis = EMOJI_SOURCE;
    @Input('insert-event') event: any;

    constructor(private broadcast: BroadcastService) {
    }

    select(emoji: any) {
        this.broadcast.broadcast(this.event, emoji);
    }
}

const EMOJI_SOURCE = [
    {
        cat: 'Frequently used',
        emoji: [
            ["👍", "😍", "😄", "😂", "😭", "😗", "😅", "🤝"]
        ]
    },
    {
        cat: 'Smileys & People',
        emoji: [
            ["😀", "😃", "😄", "😁", "😆", "😅", "😂", "🤣"],
            ["☺️", "😊", "😇", "🙂", "🙃", "😉", "😌", "😍"],
            ["😘", "😗", "😙", "😚", "😋", "😛", "😝", "😜"],
            ["🤓", "😎", "😣", "😖", "😫", "😩", "😢", "😭"],
            ["😏", "😒", "😞", "😔", "😟", "😕", "🙁", "☹️"],
            ["😤", "😠", "😡", "😳", "😱", "😨", "😰", "😥"],
            ["🤥", "😶", "😐", "😑", "😬", "🙄", "😯", "😦"],
            ["😓", "🤗", "🤔", "😧", "😮", "😲", "😴", "🤤"],
            ["😪", "😵", "🤐", "🤢", "🤧", "😷", "🤒", "🤕"],
            ["🤑", "🤠", "😈", "👿", "👹", "👺", "🤡", "💩"],
            ["👻", "💀", "☠️", "👽", "👾", "🤖", "🎃", "😺"],
            ["😸", "😹", "😻", "😼", "😽", "🙀", "😿", "😾"],
            ["👐", "🙌", "👏", "🤝", "👍", "👎", "👊", "✊"],
            ["🤛", "🤜", "🤞", "✌️", "🤘", "👌", "🖐", "🖖"],
            ["👈", "👉", "👆", "👇", "☝️", "✋", "🤚", "👋"],
            ["🤙", "💪", "🖕", "✍️", "🙏", "💄", "💋", "👄"],
            ["👅", "👂", "👃", "👣", "👁", "👀", "🗣", "👤"],
            ["👶", "👧", "👦", "👩", "👨", "👱‍♀️", "👱", "👱‍♂️"]
        ]
    },
    {
        cat: 'Food & Drink',
        emoji: [
            ["🍏", "🍎", "🍐", "🍊", "🍋", "🍌", "🍉", "🍇"],
            ["🍓", "🍈", "🍒", "🍑", "🍍", "🥝", "🌶", "🌽"],
            ["🍅", "🍆", "🥑", "🥒", "🥕", "🥔", "🍠", "🥐"],
            ["🥖", "🍞", "🧀", "🥚", "🍳", "🥞", "🍗", "🍖"],
            ["🥓", "🌭", "🍔", "🍟", "🍕", "🥙", "🌮", "🌯"],
            ["🥗", "🥘", "🍝", "🍜", "🍲", "🍛", "🍣", "🍱"],
            ["🍤", "🍙", "🍚", "🍘", "🍥", "🍢", "🍡", "🍧"],
            ["🍨", "🍦", "🍰", "🌰", "🥜", "🍯", "🥛", "🍼"],
            ["🎂", "🍮", "🍭", "🍬", "🍫", "🍿", "🍩", "🍪"],
            ["🍹", "🍶", "🍺", "🍻", "🥂", "🍷", "🥃", "🍸"],
            ["☕️", "🍵", "🍾", "🥄", "🍴", "🍽"],
        ]
    }
];
