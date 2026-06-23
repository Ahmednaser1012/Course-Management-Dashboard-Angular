import { Injectable, signal, computed } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, of } from 'rxjs';
import { delay, tap } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
export class AuthLocalService {
  private readonly _token = signal<string | null>(localStorage.getItem('token'));
  readonly isLoggedIn = computed(() => !!this._token());

  constructor(private router: Router) { }

  login(credentials: any): Observable<any> {
    return of({ success: true }).pipe(
      delay(1000),
      tap(() => {
        localStorage.setItem('token', 'mock_token');
        this._token.set('mock_token');
      })
    );
  }

  logout() {
    localStorage.removeItem('token');
    this._token.set(null);
    this.router.navigate(['/auth/login']);
  }
}
