import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class GlobalService {
  private appVersion: string = '26.0.1';

  constructor() {}

  getAppVersion(): string {
    return this.appVersion;
  }
}
