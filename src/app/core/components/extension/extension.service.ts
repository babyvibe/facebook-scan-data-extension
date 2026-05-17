import {Inject, Injectable, NgZone} from '@angular/core';
import {BehaviorSubject, Subject} from "rxjs";
import {DOCUMENT} from "@angular/common";

declare const chrome: any;

@Injectable({
  providedIn: "root"
})
export class ExtensionService {

  private _window: Window;
  private _isExtensionContext: boolean = false;

  // Bắn event khi kiểm tra cài đặt extension
  private _installedExtension: BehaviorSubject<boolean> = new BehaviorSubject(false);

  // Bắn event khi nhận được từ event message
  private _event: Subject<any> = new Subject<any>();

    constructor(
        @Inject(DOCUMENT) private _document: any,
        private _ngZone: NgZone
    ) {
        this._window = _document.defaultView;

        // Kiểm tra xem có đang chạy trong extension context không
        this._isExtensionContext = typeof chrome !== 'undefined' && chrome.runtime && chrome.runtime.id;

        // Gửi yêu cầu kiểm tra trạng thái cài đặt extension
        this.checkExtension();

        // Chạy kiểm tra trạng thái cài đặt extension sau mỗi 30s
        setInterval(this.checkExtension, 30000);

        if (!this._isExtensionContext) {
            // Nếu chạy trên web, lắng nghe window message (cách cũ)
            this._window.addEventListener('message', ev => {
                // Tách riêng kiểm tra event check cài đặt extension
                if (ev?.data?.type == 'SCAN_FACEBOOK_EXTENSION_LOADED') {
                    this._installedExtension.next(true);
                }

                // Bắn event khi nhận được từ event message của extension
                this._event.next(ev);
            });
        } else {

            // Listener nhận TẤT CẢ messages từ background (progress + final)
            chrome.runtime.onMessage.addListener((message: any, sender: any, sendResponse: any) => {
                // Chỉ xử lý messages từ extension
                if (message.from === 'SCAN_FACEBOOK_EXTENSION') {
                    // console.log('[ExtensionService] Emitting message:', message.type, 'at', Date.now());

                    // ✅ Run inside Angular zone to trigger change detection
                    this._ngZone.run(() => {
                        // Check extension loaded
                        if (message.type === 'SCAN_FACEBOOK_EXTENSION_LOADED') {
                            this._installedExtension.next(true);
                        }

                        // ✅ Emit TẤT CẢ messages (không filter)
                        this._event.next({ data: message });
                        // console.log('[ExtensionService] Message emitted inside zone:', message.type);
                    });

                    // ✅ Send response to confirm receipt
                    sendResponse({ received: true });
                    return true;  // ✅ Return true to indicate async response
                }

                return false;
            });
        }
    }

  get installed(): BehaviorSubject<boolean> {
    return this._installedExtension;
  }

  get event(): Subject<any> {
    return this._event;
  }

    /**
     * Gửi yêu cầu sang extension check cài đặt
     */
    public checkExtension = () => {
        this.postMessage({
            from: "SCAN_FACEBOOK_WEB",
            type: "SCAN_FACEBOOK_CHECK_EXTENSION"
        });
    }

  /**
   * Gửi dữ liệu sang extension
   *
   * ✅ CORRECT ARCHITECTURE:
   * - postMessage callback: CHỈ confirm message đã gửi (không chờ, không emit)
   * - runtime.onMessage listener: Nhận TẤT CẢ messages (progress + final) và emit
   * - Background phải gửi TẤT CẢ responses qua runtime.sendMessage (không dùng sendResponse)
   *
   * @param message
   */
  postMessage(message: {
    from: string;// Bắt buộc
    type: string;// Bắt buộc
    [key: string]: any;// Các params không bắt buộc
  }) {
    if (this._isExtensionContext) {
      // Gửi message, nhận response qua callback (khi background dùng sendResponse)
      chrome.runtime.sendMessage(message, (response: any) => {
        if (chrome.runtime.lastError) {
          // console.error('[ExtensionService] Send message failed:', chrome.runtime.lastError.message);
          return;
        }
        // Emit response vào _event để các service lắng nghe (giống onMessage)
        if (response && response.type) {
          this._ngZone.run(() => {
            if (response.type === 'SCAN_FACEBOOK_EXTENSION_LOADED') {
              this._installedExtension.next(true);
            }
            this._event.next({ data: response });
          });
        }
      });
    } else {
      // Nếu chạy trên web, gửi qua window.postMessage (content script sẽ forward)
      this._window.postMessage(message, '*');
    }
  }
}
