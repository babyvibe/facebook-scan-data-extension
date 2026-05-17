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
  selector: 'scanFanpage',
  templateUrl: './scanFanpage.component.html',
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
export class ScanFanpageComponent extends TableComponent implements OnInit, OnDestroy {
  @ViewChild('tableScroll') tableScroll: ElementRef | undefined;

  private _unsubscribeAll: Subject<any> = new Subject<any>();

  // Kiểm tra cài đặt extension
  installedExtension = false;

  // Text người dùng nhập vào tra cứu
  inputText: any;

  // crawlText đã được xử lý từ inputText, dùng để truyền sang extension cào dữ liệu
  crawlText: any;

  // Chứa UID cho việc copy UID
  uidClipboad = '';

  // Biến đánh dấu đang cào dữ liệu
  isFinding = false;

  // Biến đếm số lượng kết quả
  resultNumber = 100;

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
      'picture',
      'name',
      'followers',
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

  handleEventExtension(e: any) {
    switch (e.data.type) {
      case "SCAN_FACEBOOK_SCAN_PAGE_KEYWORD_SUCCESS":
        if (this.isFinding && e.data?.data?.params && Object.keys(e.data.data.params).length) {
          this._extension.postMessage({
            from: "SCAN_FACEBOOK_WEB",
            type: "SCAN_FACEBOOK_SCAN_PAGE_KEYWORD",
            text: this.crawlText,
            params: e.data.data.params
          })
        } else {
          this.stop()
        }
        break;
      case "SCAN_FACEBOOK_SCAN_PAGE_KEYWORD_ITEM":
        if (e.data.uIds && e.data.uIds.length) {
          for (const item of e.data.uIds) {
            this.tableData.items.push({
              uid: item.uid,
              name: item.name,
              picture: item.picture,
              followers: item.followers,
              link: 'https://www.facebook.com/' + item.uid
            })
            this.uidClipboad += item.uid + '|' + item.name + '\n'
          }
          if (this.tableData.items.length >= this.resultNumber) {
            this.stop()
          }
          // Render lại bảng khi chèn dữ liệu
          this._table.renderRows();

          // Scroll xuống cho có cảm giác đang load
          if (this.tableScroll) this.tableScroll.nativeElement.scrollTop = this.tableScroll.nativeElement.scrollHeight;
        }
        break;
      case "SCAN_FACEBOOK_SCAN_PAGE_KEYWORD_FAILURE":
        if (e.data.error) {
          this.openSnackBar(e.data.error, "snackBarError")
        }
        this.stop(3)
        break;
    }
  }

  start() {
    if (!this.inputText || !this.installedExtension || this.isFinding || !this.resultNumber) {
      return;
    }
    if (this.resultNumber > 10000) {
      this.openSnackBar('Không hỗ trợ quét quá 10000', "snackBarError");
      this.resultNumber = 100;
      return;
    }
    // Open affiliate link (once every 12 hours)

    // Đánh dấu đang tìm kiếm dữ liệu
    this.isFinding = true;

    // Reset data
    this.resetData();

    this.crawlText = this.inputText;

    this._extension.postMessage({
      from: "SCAN_FACEBOOK_WEB",
      type: "SCAN_FACEBOOK_SCAN_PAGE_KEYWORD",
      text: this.crawlText
    })
  }

  /**
   * Xuất excel dữ liệu.
   */
  exportData() {
    // Open affiliate link (once every 12 hours)

    this._exportService.export({
      jsonData: {
        fileName: `Danh_sach_fanpage_${this.inputText}_${this._timeService.getStringTime()}.xlsx`,
        sheetName: 'DS_fanpage',
        header: [
          {field: 'uid', name: 'UID', type: 's', with: 25},
          {field: 'name', name: 'Tên', type: 's', with: 65},
          {field: 'followers', name: 'Người theo dõi', type: 's', with: 25},
          // Xuất loại hyperlink
          {field: 'link', name: 'Facebook', type: 'l', with: 55},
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
    this.crawlText = '';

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
}
