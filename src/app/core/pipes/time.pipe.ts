import {Inject, LOCALE_ID, Pipe, PipeTransform} from "@angular/core";
import {formatDate} from "@angular/common";

/**
 * short - M/d/yy, h:mm a - 6/15/15, 9:03 AM
 * medium - MMM d, y, h:mm:ss a - Jun 15, 2015, 9:03:01 AM
 * shortDate - M/d/yy - 6/15/15
 * mediumDate - MMM d, y - Jun 15, 2015
 */
@Pipe({
    name: 'time',
    standalone: true
})
export class TimePipe implements PipeTransform {
    constructor(@Inject(LOCALE_ID) private locale_id: any) {
    }

    transform(value: any, format?: 'short' | 'medium' | 'shortDate' | 'mediumDate'): string {
        if (!value) {
            return '';
        }
        // Quy chuẩn thời gian về milliseconds
        let t = Number(value);
        if (t < 999999999999) t *= 1000;

        if (format) {
            return formatDate(t, format, this.locale_id);
        }

        return formatDate(t, 'short', this.locale_id);
    }
}
