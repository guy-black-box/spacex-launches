import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Launch } from '../models/launch.model';

@Injectable({
  providedIn: 'root',
})
export class LaunchService {
  private apiUrl = 'https://api.spacexdata.com/v4/launches';

  constructor(private http: HttpClient) {}

  getLaunches(): Observable<Launch[]> {
    return this.http.get<Launch[]>(this.apiUrl).pipe(
      map((launches) =>
        launches
          .filter((launch) => {
            const year = new Date(launch.date_utc).getFullYear();
            return year === 2022;
          })
          .sort(
            (a, b) =>
              new Date(b.date_utc).getTime() - new Date(a.date_utc).getTime()
          )
          .slice(0, 5)
      )
    );
  }
}
