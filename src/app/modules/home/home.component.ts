import {Component, OnInit, ViewEncapsulation} from '@angular/core';
import {NgForOf} from "@angular/common";

@Component({
    selector: 'home',
    templateUrl: './home.component.html',
    encapsulation: ViewEncapsulation.None,
    styles: [`
      home .mat-mdc-tab-body-content {
        overflow: visible !important;
      }
    `],
  imports: [
    NgForOf,
  ],
    standalone: true
})
export class HomeComponent implements OnInit {

  // Danh sách tính năng quét dữ liệu
  features = [
    {
      icon: 'fa-brands fa-searchengin',
      title: 'Quét UID ',
      items: [
        'Quét UID từ URL profile, fanpage hoặc nhóm',
      ]
    },
    {
      icon: 'fa-duotone fa-users',
      title: 'Quét data group',
      items: [
        'Quét nhóm theo từ khoá',
        'Quét thành viên nhóm',
      ]
    },
    {
      icon: 'fa-duotone fa-newspaper',
      title: 'Quét data bài viết',
      items: [
        'Quét bài viết theo từ khóa',
        'Quét danh sách thả cảm xúc',
        'Quét danh sách bình luận',
      ]
    },
    {
      icon: 'fa-brands fa-facebook-f',
      title: 'Quét data fanpage',
      items: [
        'Quét fanpage theo từ khóa',
        'Quét danh sách theo dõi page',
        'Quét danh sách page theo dõi',
      ]
    },
    {
      icon: 'fa-duotone fa-file-export',
      title: 'Xuất dữ liệu',
      items: [
        'Xuất danh sách UID ra file CSV/Excel',
      ]
    },
    {
      icon: 'fa-brands fa-osi',
      title: 'Open Source',
      items: [
        'Mã nguồn mở, miễn phí hoàn toàn',
        'Không thu thập dữ liệu người dùng, không lưu trữ thông tin quét được',
      ]
    },
  ];

  ngOnInit() {}
}
