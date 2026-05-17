import {Component, ViewChild} from '@angular/core';

// noinspection AngularMissingOrInvalidDeclarationInModule
@Component({
    selector: '',
    template: ''
})
export class TableComponent {
    tableData = {
        // Khai báo danh sách cột hiển thị ngoài giao diện
        columns: [] as any,
        // Params sẽ truyền lên server để lấy dữ liệu
        params: {} as any,

        // Paginator
        items: [] as any,
        total: 0,
        page: 0,
    };

    @ViewChild('table') protected _table: any;

    protected clearTable() {
        this.tableData.items = [];
        this.tableData.total = 0;
    }
}
