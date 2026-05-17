import {Inject, Injectable, LOCALE_ID} from '@angular/core';
import {formatDate} from "@angular/common";
import {DateTime, DateTimeUnit} from "luxon";

@Injectable({providedIn: "root"})
export class TimeService {
  private _time_update: any;

  constructor(@Inject(LOCALE_ID) private locale_id: any) {
  }

  getStringTime(format = 'YYYYMMdd') {
    return formatDate(new Date(), format, this.locale_id);
  }

  static timeUnix() {
    return DateTime.now().toUnixInteger();
  }

  static startOf(unit: DateTimeUnit): DateTime {
    return DateTime.now().startOf(unit);
  }

  static endOf(unit: DateTimeUnit): DateTime {
    return DateTime.now().endOf(unit);
  }

  static rangeToday(): DateTime[] {
    return [
      this.startOf('day'),
      this.endOf('day')
    ]
  }

  static rangeYesterday(): DateTime[] {
    return [
      this.startOf('day').minus({day: 1}),
      this.endOf('day').minus({day: 1})
    ]
  }

  static rangeThisWeek(): DateTime[] {
    return [
      this.startOf('week'),
      this.endOf('week')
    ]
  }

  static rangeLastWeek(): DateTime[] {
    return [
      this.startOf('week').minus({week: 1}),
      this.endOf('week').minus({week: 1})
    ]
  }

  static rangeThisMonth(): DateTime[] {
    return [
      this.startOf('month'),
      this.endOf('month')
    ]
  }

  static rangeLastMonth(): DateTime[] {
    return [
      DateTime.now().minus({month: 1}).startOf('month'),
      DateTime.now().minus({month: 1}).endOf('month'),
    ]
  }

  // Hàm format timestamp theo định dạng
  formatTimestamp(time_update: number, format: string = 'ddMMyyyyHHmm'): string {
    this._time_update = time_update;
    const date = DateTime.fromMillis(time_update);
    return date.toFormat(format);
  }
}
