import {Injectable} from '@angular/core';
import {Navigation, NavigationItem} from "./navigation.types";
import {Observable, ReplaySubject} from "rxjs";

@Injectable({providedIn: 'root'})
export class NavigationService {
    private _componentRegistry: Map<string, any> = new Map<string, any>();
    private _navigation: ReplaySubject<Navigation> = new ReplaySubject<Navigation>();

    get navigation(): Observable<Navigation> {
        return this._navigation;
    }

    init(navItems: NavigationItem[]) {
        return new Promise<void>((resolve, reject) => {
            try {
                this._navigation.next({default: navItems});
                resolve();
            } catch (error) {
                console.error('Error in NavigationService init:', error);
                reject(error);
            }
        });
    }

    registerComponent(name: string, component: any): void {
        this._componentRegistry.set(name, component);
    }

    deregisterComponent(name: string): void {
        this._componentRegistry.delete(name);
    }

    getComponent<T>(name: string): T {
        return this._componentRegistry.get(name);
    }

    getItem(id: string, navigation: NavigationItem[]): NavigationItem | null {
        for (const item of navigation) {
            if (item.id === id) {
                return item;
            }
            if (item.children) {
                const childItem = this.getItem(id, item.children);
                if (childItem) {
                    return childItem;
                }
            }
        }
        return null;
    }
}
