import {Injectable} from '@angular/core';
import {BreakpointObserver, BreakpointState} from '@angular/cdk/layout';
import {map, Observable, ReplaySubject} from 'rxjs';
import {fromPairs} from 'lodash-es';
import {themeConfig} from "../config/theme";

@Injectable({providedIn: "root"})
export class MediaWatcherService {
    private _onMediaChange: ReplaySubject<{ matchingAliases: string[]; matchingQueries: any }> = new ReplaySubject<{ matchingAliases: string[]; matchingQueries: any }>(1);

    constructor(private _breakpointObserver: BreakpointObserver) {

        const screensConf = fromPairs(Object.entries(themeConfig.screens).map(([alias, screen]) => ([alias, `(min-width: ${screen})`])));

        this._breakpointObserver.observe(Object.values(screensConf)).pipe(
            map((state) => {

                // Prepare the observable values and set their defaults
                const matchingAliases: string[] = [];
                const matchingQueries: any = {};

                // Get the matching breakpoints and use them to fill the subject
                const matchingBreakpoints = Object.entries(state.breakpoints).filter(([query, matches]) => matches) ?? [];
                for (const [query] of matchingBreakpoints) {
                    // Find the alias of the matching query
                    const matchingAlias = Object.entries(screensConf).find(([alias, q]) => q === query)[0];

                    // Add the matching query to the observable values
                    if (matchingAlias) {
                        matchingAliases.push(matchingAlias);
                        matchingQueries[matchingAlias] = query;
                    }
                }

                // Execute the observable
                this._onMediaChange.next({
                    matchingAliases,
                    matchingQueries
                });
            })
        ).subscribe();
    }

    // -----------------------------------------------------------------------------------------------------
    // @ Accessors
    // -----------------------------------------------------------------------------------------------------

    /**
     * Getter for _onMediaChange
     */
    get onMediaChange$(): Observable<{ matchingAliases: string[]; matchingQueries: any }> {
        return this._onMediaChange.asObservable();
    }

    // -----------------------------------------------------------------------------------------------------
    // @ Public methods
    // -----------------------------------------------------------------------------------------------------

    /**
     * On media query change
     *
     * @param query
     */
    onMediaQueryChange$(query: string | string[]): Observable<BreakpointState> {
        return this._breakpointObserver.observe(query);
    }
}
