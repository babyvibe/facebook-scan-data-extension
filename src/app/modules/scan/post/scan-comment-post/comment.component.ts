import {Component, ElementRef, OnDestroy, OnInit, ViewChild, ViewEncapsulation} from '@angular/core';
import {Subject, takeUntil} from "rxjs";
import {MatSnackBar} from "@angular/material/snack-bar";
import {MatTableModule} from "@angular/material/table";
import {SharedModule} from "../../../../shared/shared.module";
import {AlertComponent} from "../../../../core/components/alert/alert.component";
import {ExportService} from "../../../../core/components/export/export.service";
import {TableComponent} from "../../../../core/components/table/table.component";
import {ExtensionService} from "../../../../core/components/extension/extension.service";
import {TimeService} from "../../../../core/services/time.service";

@Component({
  selector: 'post-comment',
  templateUrl: './comment.component.html',
  encapsulation: ViewEncapsulation.None,
  imports: [
    SharedModule,
    AlertComponent,
    MatTableModule
  ],
  providers: [
    ExportService
  ],
  standalone: true
})
export class CommentComponent extends TableComponent implements OnInit, OnDestroy {
  @ViewChild('tableScroll') tableScroll: ElementRef | undefined;

  private _unsubscribeAll: Subject<any> = new Subject<any>();

  // Kiểm tra cài đặt extension
  installedExtension = false;

  // Link người dùng nhập vào tra cứu
  inputLink: any;
  // Url đã được xử lý từ inputLink, dùng để truyền sang extension cào dữ liệu
  crawlUrl: any;

  // Chứa UID cho việc copy UID
  uidClipboad = '';

  // Biến đánh dấu đang cào dữ liệu
  isFinding = false;

  constructor(private _snackBar: MatSnackBar,
              private _extension: ExtensionService,
              private _exportService: ExportService,
              private _timeService: TimeService
) {
    super();

    // Khai báo các cột hiển thị table
    this.tableData.columns = [
      'index',
      'uid',
      'name',
      'link'
    ];
  }

  ngOnInit(): void {
    // Theo dõi người dùng cài đặt extension
    this._extension.installed.pipe(takeUntil(this._unsubscribeAll)).subscribe(s => {
      this.installedExtension = s
    });
    // Theo dõi event từ extension
    this._extension.event.pipe(takeUntil(this._unsubscribeAll)).subscribe(ev => {
      this.handleEventExtension(ev);
    });
  }

  ngOnDestroy(): void {
    // Unsubscribe from all subscriptions
    this._unsubscribeAll.next(null);
    this._unsubscribeAll.complete();
  }

  async handleEventExtension(e: any) {
    switch (e.data.type) {
      case "SCAN_FACEBOOK_SCAN_POST_COMMENT_SUCCESS":
        if (e.data?.data?.params && Object.keys(e.data.data.params).length) {
          if (e.data.data.params?.before) {
            this._extension.postMessage({
              from: "SCAN_FACEBOOK_WEB",
              type: "SCAN_FACEBOOK_SCAN_POST_COMMENT",
              url: this.crawlUrl,
              params: e.data.data.params
            })
          } else if (!e.data.data.params?.level) {
            this.isFinding = false;
          }
        }
        break;
      case "SCAN_FACEBOOK_SCAN_POST_COMMENT_LEVEL":
        if (e.data) {
          let docId = e.data.docId;
          let userId = e.data.userId;
          let level = e.data.nextLevel;
          let feedbackIds = e.data.feedbackIds;
          if (this.crawlUrl && docId && userId && level && Object.keys(feedbackIds).length) {
            await this.processFeedbacks(feedbackIds, docId, userId, level);
          }
        }
        break;
      case "SCAN_FACEBOOK_SCAN_POST_COMMENT_ITEM":
        if (e.data.uIds && e.data.uIds.length) {
          for (const uId of e.data.uIds) {
            const parts = uId.split('|');
            const uid = parts[0] ?? '';
            if (!this.uidClipboad.includes(uid)) {
              // replace xóa bỏ các thẻ span dạng tên phụ đằng sau
              const name = parts[1] ? parts[1].replace(/<\/?[^>]+(>|$)/g, "") : '';
              this.tableData.items.push({
                uid: uid,
                name: name,
                link: 'https://www.facebook.com/' + uid
              })
              this.uidClipboad += uid + '|' + name + '\n'
            }
          }
          // Render lại bảng khi chèn dữ liệu
          this._table.renderRows();

          // Scroll xuống cho có cảm giác đang load
          if (this.tableScroll) this.tableScroll.nativeElement.scrollTop = this.tableScroll.nativeElement.scrollHeight;
        }
        break;
      case "SCAN_FACEBOOK_SCAN_POST_COMMENT_FAILURE":
        if (e.data.error) {
          this.openSnackBar(e.data.error, "snackBarError")
        }
        this.stop(3)
        break;
    }
  }

  start() {
    if (!this.inputLink || !this.installedExtension || this.isFinding) {
      return;
    }

    // Kiểm tra link facebook nhập vào
    if (!this.inputLink.includes('www.facebook.com') || !this.inputLink.includes('https')) {
      this.openSnackBar("Link facebook bạn nhập không đúng", "snackBarError")
      return;
    }

    // Open affiliate link (once every 12 hours)

    // Đánh dấu đang tìm kiếm dữ liệu
    this.isFinding = true;

    // Reset data
    this.resetData();

    // Xử lý input link sang crawl url
    // kiểm tra và xóa ký tự / ở cuối của inputLink
    if (this.inputLink.endsWith("/")) {
      this.inputLink = this.inputLink.slice(0, -1);
    }

    this.crawlUrl = this.inputLink;
    this._extension.postMessage({
      from: "SCAN_FACEBOOK_WEB",
      type: "SCAN_FACEBOOK_SCAN_POST_COMMENT",
      url: this.crawlUrl
    })

  }

  /**
   * Xuất excel dữ liệu.
   */
  exportData() {
    // Open affiliate link (once every 12 hours)

    this._exportService.export({
      jsonData: {
        fileName: `Danh_sach_binh_luan_bai_viet_${this._timeService.getStringTime()}.xlsx`,
        sheetName: 'DS_binh_luan',
        header: [
          {field: 'uid', name: 'UID', type: 's', with: 25},
          {field: 'name', name: 'Tên', type: 's', with: 30},
          // Xuất loại hyperlink
          {field: 'link', name: 'Facebook', type: 'l', with: 65},
        ],
        items: this.tableData.items
      }
    });
  }

  resetData() {
    this.tableData.items = [];
    this.uidClipboad = '';
  }

  stop(type = 1) {
    this.isFinding = false;
    this.crawlUrl = '';

    if (type == 1) {
      this.openSnackBar("Đã quét hết dữ liệu", "snackBarSuccess")
    } else if (type == 2) {
      this.openSnackBar("Dừng quét dữ liệu", "snackBarWarn")
    }
  }

  openSnackBar(message: string, className: any = null) {
    this._snackBar.open(message, '', {
      duration: 5000,
      horizontalPosition: 'right',
      verticalPosition: 'top',
      panelClass: className
    });
  }

  delay(delayInms: any) {
    return new Promise(resolve => setTimeout(resolve, delayInms));
  }

  async processFeedbacks(feedbackIds: any, docId: any, userId: any, level: any) {
    for (const item of feedbackIds) {
      await this.delay(700)
      this._extension.postMessage({
        from: "SCAN_FACEBOOK_WEB",
        type: "SCAN_FACEBOOK_SCAN_POST_COMMENT",
        params: {
          userId: userId,
          docId: docId,
          level: level,
          feedbackTargetID: item.id,
          expansionToken: item.expansionToken,
        }
      })
    }
  }

}
