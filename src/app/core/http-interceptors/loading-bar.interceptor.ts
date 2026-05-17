import {Injectable} from '@angular/core';
import {HttpEvent, HttpHandler, HttpInterceptor, HttpRequest} from '@angular/common/http';
import {finalize, Observable} from 'rxjs';
import {LoadingBarService} from "../components/loading-bar/loading-bar.service";

@Injectable()
export class LoadingBarInterceptor implements HttpInterceptor {
    private _handleRequestsAutomatically: boolean;

    constructor(private _loadingBarService: LoadingBarService) {
        // Subscribe to the auto
        this._loadingBarService.auto$
            .subscribe((value) => {
                this._handleRequestsAutomatically = value;
            });
    }

    /**
     * Intercept
     *
     * @param req
     * @param next
     */
    intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
        // If the Auto mode is turned off, do nothing
        if (!this._handleRequestsAutomatically) {
            return next.handle(req);
        }

        // Set the loading status to true
        this._loadingBarService.setLoadingStatus(true, req.url);

        return next.handle(req).pipe(
            finalize(() => {
                // Set the status to false if there are any errors or the request is completed
                this._loadingBarService.setLoadingStatus(false, req.url);
            }));
    }
}
