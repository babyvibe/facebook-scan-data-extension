import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, filter } from 'rxjs';
import { ExtensionService } from '../components/extension/extension.service';

export interface FacebookUser {
  userId: string;
  userName: string;
  userAvatar: string;
}

@Injectable({
  providedIn: 'root'
})
export class FacebookUserService {
  // Cache
  private _fbUserCache: FacebookUser | null = null;
  private _lastLoadTime: number = 0;
  private _cacheTimeout: number = 10 * 60 * 1000; // 10 minutes
  private _isLoadingRequest: boolean = false;

  // Observable cho Facebook user
  private _fbUser = new BehaviorSubject<FacebookUser | null>(null);
  public fbUser$: Observable<FacebookUser | null> = this._fbUser.asObservable();

  // Observable cho loading state
  private _loading = new BehaviorSubject<boolean>(false);
  public loading$: Observable<boolean> = this._loading.asObservable();

  constructor(private _extensionService: ExtensionService) {
    // Listen for Facebook user response
    this._extensionService.event
      .pipe(filter((ev: any) => ev.data.type === 'SCAN_FACEBOOK_GET_FB_USER_SUCCESS'))
      .subscribe((ev: any) => {
        this._handleUserSuccess(ev.data);
      });

    // Listen for failure
    this._extensionService.event
      .pipe(filter((ev: any) => ev.data.type === 'SCAN_FACEBOOK_GET_FB_USER_FAILURE'))
      .subscribe(() => {
        // console.error('[FacebookUserService] Failed to load Facebook user');
        this._loading.next(false);
        this._isLoadingRequest = false;
      });
  }

  /**
   * Handle user response
   */
  private _handleUserSuccess(data: any): void {
    const fbUser: FacebookUser = {
      userId: data.userId,
      userName: data.userName,
      userAvatar: data.userAvatar || '/assets/images/default.png'
    };

    // Update cache
    this._fbUserCache = fbUser;
    this._lastLoadTime = Date.now();
    this._isLoadingRequest = false;

    // Emit new value
    this._fbUser.next(fbUser);
    this._loading.next(false);

    // console.log('[FacebookUserService] FB User loaded:', fbUser);
  }

  /**
   * Load Facebook user info from extension (with cache)
   */
  loadUser(forceReload: boolean = false): void {
    // Check cache
    const now = Date.now();
    if (!forceReload && this._fbUserCache && (now - this._lastLoadTime) < this._cacheTimeout) {
      // console.log('[FacebookUserService] Using cached FB user');
      this._fbUser.next(this._fbUserCache);
      this._loading.next(false);
      return;
    }

    // Prevent duplicate requests
    if (this._isLoadingRequest) {
      // console.log('[FacebookUserService] Already loading FB user, skipping...');
      return;
    }

    // console.log('[FacebookUserService] Loading FB user from extension');
    this._isLoadingRequest = true;
    this._loading.next(true);

    // Request Facebook user info from extension
    this._extensionService.postMessage({
      from: "SCAN_FACEBOOK_WEB",
      type: "SCAN_FACEBOOK_GET_FB_USER",
      replay: forceReload // Add replay flag when force reload
    });
  }

  /**
   * Reload Facebook user (force refresh)
   */
  reloadUser(): void {
    this._fbUserCache = null;
    this._lastLoadTime = 0;
    this.loadUser(true);
  }

  /**
   * Clear cache
   */
  clearCache(): void {
    this._fbUserCache = null;
    this._lastLoadTime = 0;
    this._fbUser.next(null);
  }

  /**
   * Get current Facebook user (synchronous)
   */
  getCurrentUser(): FacebookUser | null {
    return this._fbUserCache;
  }

  /**
   * Get current Facebook userId (synchronous)
   */
  getCurrentUserId(): string | null {
    return this._fbUserCache?.userId || null;
  }
}

