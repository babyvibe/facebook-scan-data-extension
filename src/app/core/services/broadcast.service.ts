import {Injectable} from '@angular/core';
import {Observable, Subject} from "rxjs";
import {filter, map} from "rxjs/operators";

interface Broadcast {
  name: string;
  payload: any;
}

@Injectable({providedIn: 'root'})
export class BroadcastService {
  private subject: Subject<Broadcast> = new Subject<Broadcast>();

  broadcast(name: string, payload: any) {
    this.subject.next({name, payload});
  }

  on(eventName: string): Observable<any> {
    return this.subject.pipe(
      filter(event => event.name === eventName),
      map(event => event.payload)
    );
  }
}
