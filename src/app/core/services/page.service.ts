import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, filter } from 'rxjs';
import { ExtensionService } from '../components/extension/extension.service';

export interface FacebookPage {
  pageId: string;
  pageName: string;
  pageAvatar: string;
  userId: string;
}

interface PageLoadState {
  pages: FacebookPage[];
  hasNextPage: boolean;
  endCursor: string | null;
  params: any;
}

@Injectable({
  providedIn: 'root'
})
export class PageService {
  // Cache pages theo userId
  private _pagesCache: Map<string, FacebookPage[]> = new Map();
  private _currentUserId: string | null = null;
  private _isLoading: boolean = false;

  // Pagination state
  private _loadState: PageLoadState | null = null;

  // Observable cho pages của user hiện tại
  private _pages = new BehaviorSubject<FacebookPage[]>([]);
  public pages$: Observable<FacebookPage[]> = this._pages.asObservable();

  // Observable cho loading state
  private _loading = new BehaviorSubject<boolean>(false);
  public loading$: Observable<boolean> = this._loading.asObservable();

  // Observable cho progress (số pages đã load)
  private _progress = new BehaviorSubject<{current: number, isComplete: boolean}>({current: 0, isComplete: false});
  public progress$: Observable<{current: number, isComplete: boolean}> = this._progress.asObservable();

  constructor(private _extensionService: ExtensionService) {
    // Listen for pages response
    this._extensionService.event
      .pipe(filter((ev: any) => ev.data.type === 'SCAN_FACEBOOK_GET_USER_PAGES_SUCCESS'))
      .subscribe((ev: any) => {
        this._handlePagesResponse(ev.data);
      });

    // Listen for failure
    this._extensionService.event
      .pipe(filter((ev: any) => ev.data.type === 'SCAN_FACEBOOK_GET_USER_PAGES_FAILURE'))
      .subscribe(() => {
        console.error('[PageService] Failed to load pages');
        this._pages.next([]);
        this._loading.next(false);
        this._isLoading = false;
        this._progress.next({current: this._pages.value.length, isComplete: true});
      });
  }

  /**
   * Handle pages response và auto load next page nếu có
   */
  private _handlePagesResponse(data: any): void {
    const newPages = data.pages || [];
    const hasNextPage = data.hasNextPage || false;
    const endCursor = data.endCursor;
    const params = data.params || {};

    // Update currentUserId nếu backend trả về (trường hợp client không truyền)
    if (params.userId && !this._currentUserId) {
      this._currentUserId = params.userId;
    }

    // Append pages to current list
    const currentPages = this._pages.value;
    const allPages = [...currentPages, ...newPages];
    this._pages.next(allPages);

    // Update progress
    this._progress.next({
      current: allPages.length,
      isComplete: !hasNextPage
    });

    // Cache nếu load xong
    if (!hasNextPage && this._currentUserId) {
      this._pagesCache.set(this._currentUserId, allPages);
      this._loading.next(false);
      this._isLoading = false;
    } else if (hasNextPage) {
      this._loadNextPage(params.userId, params.docId, endCursor);
    } else {
      this._loading.next(false);
      this._isLoading = false;
    }
  }

  /**
   * Load next page
   */
  private _loadNextPage(userId: string, docId: string, cursor: string): void {
    this._extensionService.postMessage({
      from: 'SCAN_FACEBOOK_WEB',
      type: 'SCAN_FACEBOOK_GET_USER_PAGES',
      params: {
        userId: userId, // Nếu không có userId thì lấy từ current
        docId: docId,
        cursor: cursor
      }
    });
  }

  /**
   * Load pages cho userId
   * @param userId Facebook User ID (optional - nếu không truyền thì backend tự lấy từ current FB user)
   * @param forceReload Force reload ngay cả khi có cache
   */
  loadPages(userId?: string, forceReload: boolean = false): void {
    // Update current userId if provided
    if (userId) {
      this._currentUserId = userId;
    }

    // Check cache nếu không force reload và có userId
    if (!forceReload && userId && this._pagesCache.has(userId)) {
      const cachedPages = this._pagesCache.get(userId)!;
      this._pages.next(cachedPages);
      this._progress.next({current: cachedPages.length, isComplete: true});
      return;
    }

    // Prevent duplicate requests
    if (this._isLoading) {
      return;
    }

    this._isLoading = true;
    this._loading.next(true);

    // Reset pages list
    this._pages.next([]);
    this._progress.next({current: 0, isComplete: false});

    // Request first page from extension
    const params: any = {};
    if (userId) {
      params.userId = userId;  // Client truyền userId nếu có
    }
    // Nếu không có userId, backend sẽ tự lấy từ getCurrentFacebookUser()

    this._extensionService.postMessage({
      from: 'SCAN_FACEBOOK_WEB',
      type: 'SCAN_FACEBOOK_GET_USER_PAGES',
      params: params
    });
  }

  /**
   * Clear cache cho userId cụ thể hoặc tất cả
   */
  clearCache(userId?: string): void {
    if (userId) {
      this._pagesCache.delete(userId);
    } else {
      this._pagesCache.clear();
    }
  }

  /**
   * Get cached pages cho userId
   */
  getCachedPages(userId: string): FacebookPage[] | null {
    return this._pagesCache.get(userId) || null;
  }

  /**
   * Check xem có cache cho userId không
   */
  hasCache(userId: string): boolean {
    return this._pagesCache.has(userId);
  }

  /**
   * Get current pages (sync)
   */
  getCurrentPages(): FacebookPage[] {
    return this._pages.value;
  }
}

