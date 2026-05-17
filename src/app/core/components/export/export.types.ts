export interface JsonExport {
    fileName: string;
    sheetName: string;
    header: {
        field: string;
        name: string;
        // https://docs.sheetjs.com/docs/csf/cell#cell-types
        // type = l => link
        type: 's' | 'b' | 'n' | 'd' | 'l',
        // https://docs.sheetjs.com/docs/csf/features/colprops#column-widths
        with?: number
    }[];
    items: any[];
}
