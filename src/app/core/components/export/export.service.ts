import {Injectable} from '@angular/core';
import {MatDialog, MatDialogRef} from "@angular/material/dialog";
import {ExportComponent} from "./export.component";
import {utils, writeFile} from "xlsx";
import {JsonExport} from "./export.types";

interface ExportOpts {
    jsonData?: JsonExport;
    source?: string;
    params?: any;
}

@Injectable()
export class ExportService {

    /**
     * Khởi tạo các biến dùng cho workbook.
     */
    worksheet: any;
    sheetName: any;
    fileName: any;
    // Biến đánh dấu vị trí dòng trong sheet xuất dữ liệu
    row_index: any;

    error: any;
    stopExport = false;

    // Dialog chạy xuất excel.
    dialogRef: MatDialogRef<ExportComponent>;

    constructor(private _matDialog: MatDialog) {
    }

    export(opts: ExportOpts): void {        // Khởi tạo lại các biến mỗi khi xuất excel.
        this.worksheet = {};
        this.sheetName = 'Sheet1';
        this.fileName = 'ScanFacebook_export_data.xlsx';
        this.row_index = 0;

        this.error = '';
        this.stopExport = false;

        // Bật dialog báo hiệu đang xuất excel.
        this.dialogRef = this._matDialog.open(ExportComponent, {
            autoFocus: false,
            disableClose: true,
            minWidth: '40vw',
        });

        // Nhấn nút "Dừng"
        this.dialogRef.beforeClosed().subscribe(data => {
            if (data) this.stopExport = true;
        });

        if (opts?.params) {
            opts.params.export = true;
        }

        this.loadData(opts);
    }


    /**
     * Lấy dữ liệu từ server, chạy quay vòng đệ qui.
     *
     * @param opts
     * @private
     */
    private loadData(opts: ExportOpts): void {
        if (this.stopExport) {
            return this.saveFile();
        }

        if (opts.jsonData) {
            // Lấy dữ liệu từ biến local json truyền vào để xuất sang excel
            this.json2sheet(opts.jsonData);

            // Xuất file
            this.saveFile();
        } else {
            // Xuất dữ liệu lấy trực tiếp trên server
            // this.db[opts.source](opts.params).subscribe(res => {
            //     this.json2sheet(res);
            //
            //     if (res.next) {
            //         opts.params.after = res.next;
            //         this.loadData(opts);
            //     } else {
            //         this.saveFile();
            //     }
            // }, () => {
            //     // Truyền biến vào trong component dialog.
            //     this.dialogRef.componentInstance.error = 'Lỗi hệ thống, bạn vui lòng thử lại sau!';
            // });
        }
    }

    /**
     * @author Chautm
     * - Tạo header cho file excel
     * - Đẩy dữ liệu json trả về vào từng ô trong excel
     *
     * @param jdata
     */
    json2sheet(jdata: JsonExport): void {
        // Biến đánh dấu vị trí cột xử lý
        let col_index = 0;

        // Xử lý header, tên sheet, tên file sẽ xuất ra.
        if (this.row_index == 0) {
            // Kiểm tra nếu là dòng đầu tiên => set header và tên sheet
            this.sheetName = jdata.sheetName;
            this.fileName = jdata.fileName;

            // Set header
            for (const header of jdata.header) {
                // Lấy cel tương ứng với vị trí cột và dòng (header có row = 0)
                const cell_ref = utils.encode_cell({c: col_index, r: 0});
                // Set giá trị của cell
                this.worksheet[cell_ref] = {v: header.name, t: 's'};

                // Thiết lập độ rộng từng cột nếu có truyền giá trị
                // Nếu chưa có thiết lập cột, khởi tạo
                if (!this.worksheet["!cols"]) this.worksheet["!cols"] = [];
                // Kiểm tra mỗi cột
                if (header?.with) {
                    this.worksheet["!cols"][col_index] = {wch: header.with};
                }

                // Chuyển vị trí cột cần xử lý sang dòng tiếp theo
                col_index++;
            }
            // Set xong header chuyển vị trí con trỏ sang dòng tiếp theo
            this.row_index++;
        }

        // Xử lý các rows
        if (jdata.hasOwnProperty('items') && jdata.items.length) {
            // Đây là range của excel, theo chiều chéo, tức là tính từ ô đầu tiên {A:0} đến ô thứ 100000
            // Khởi tạo vùng hoạt động của sheet để xuất dữ liệu
            const range = {s: {c: 0, r: 0}, e: {c: col_index, r: 0}};

            for (const row of jdata.items) {
                // Chuyển vị trí cột cần xử lý về cột đầu tiên mỗi khi thêm row.
                col_index = 0;

                // Duyệt header để lấy thuộc tính từng cột
                for (const header of jdata.header) {
                    // Thiết lập vùng hoạt động, mở rộng dần khi thêm các col, row mới vào sheet
                    if (range.s.r > this.row_index) range.s.r = this.row_index;
                    if (range.s.c > col_index) range.s.c = col_index;
                    if (range.e.r < this.row_index) range.e.r = this.row_index;
                    if (range.e.c < col_index) range.e.c = col_index;

                    // Lấy cel tương ứng với vị trí cột và dòng đang xử lý
                    const cell_ref = utils.encode_cell({c: col_index, r: this.row_index});

                    let cel_val: any = {v: '', t: 's'};
                    // Kiểm tra dữ liệu của field trong data để set cho cel.
                    if (row.hasOwnProperty(header.field)) {
                        cel_val = {v: row[header.field], t: header.type};
                        if (cel_val.t == 'l') {
                            cel_val.t = 's';
                            cel_val.l = {Target: cel_val.v};
                        }
                    }

                    // Truyền dữ liệu vào cel
                    this.worksheet[cell_ref] = cel_val;

                    // Chuyển sang cột tiếp theo của dòng đang xử lý
                    col_index++;
                }

                // Chuyển vị trí con trỏ sang dòng tiếp theo
                this.row_index++;
            }

            // Set range cho sheet sao cho vùng hoạt động
            // Chưa hiểu lắm phần mô tả của xlsx nhưng cứ set cho lành
            this.worksheet['!ref'] = utils.encode_range(range);
        }
    }

    /**
     * Tạo file và đẩy về client dạng download file.
     *
     * @private
     */
    saveFile(): void {
        const sheets = {};
        sheets[this.sheetName] = this.worksheet;

        const workbook = {
            SheetNames: [this.sheetName],
            Sheets: sheets
        };

        writeFile(workbook, this.fileName);

        this.dialogRef.close();
    }
}
