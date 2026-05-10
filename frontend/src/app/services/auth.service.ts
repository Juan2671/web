// ============================================
// GazFazt - Servicio de Autenticación
// Maneja login, registro, JWT y estado del usuario
// ============================================
import { Injectable, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, tap, catchError, throwError } from 'rxjs';
import { environment } from '../../environments/environment';
import { User, AuthResponse, LoginPayload, RegisterPayload } from '../interfaces/models';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private apiUrl = `${environment.apiUrl}/auth`;

  // Signals para estado reactivo
  private currentUserSignal = signal<User | null>(null);
  private tokenSignal = signal<string | null>(null);

  // Computed values
  public user = this.currentUserSignal.asReadonly();
  public isLoggedIn = computed(() => !!this.tokenSignal());

  constructor(private http: HttpClient, private router: Router) {
    this.loadFromStorage();
  }

  /**
   * Cargar datos de sesión desde localStorage
   */
  private loadFromStorage(): void {
    const token = localStorage.getItem('gazfazt_token');
    const userData = localStorage.getItem('gazfazt_user');
    if (token && userData) {
      this.tokenSignal.set(token);
      this.currentUserSignal.set(JSON.parse(userData));
    }
  }

  /**
   * Registrar un nuevo usuario
   */
  register(payload: RegisterPayload): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiUrl}/register`, payload).pipe(
      tap(res => {
        if (res.success) {
          this.setSession(res.data.user, res.data.token);
        }
      }),
      catchError(err => throwError(() => err))
    );
  }

  /**
   * Iniciar sesión
   */
  login(payload: LoginPayload): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiUrl}/login`, payload).pipe(
      tap(res => {
        if (res.success) {
          this.setSession(res.data.user, res.data.token);
        }
      }),
      catchError(err => throwError(() => err))
    );
  }

  /**
   * Cerrar sesión
   */
  logout(): void {
    localStorage.removeItem('gazfazt_token');
    localStorage.removeItem('gazfazt_user');
    this.tokenSignal.set(null);
    this.currentUserSignal.set(null);
    this.router.navigate(['/login']);
  }

  /**
   * Obtener token actual
   */
  getToken(): string | null {
    return this.tokenSignal();
  }

  /**
   * Actualizar datos del usuario en memoria
   */
  updateUser(user: User): void {
    this.currentUserSignal.set(user);
    localStorage.setItem('gazfazt_user', JSON.stringify(user));
  }

  /**
   * Guardar sesión en memoria y localStorage
   */
  private setSession(user: User, token: string): void {
    this.tokenSignal.set(token);
    this.currentUserSignal.set(user);
    localStorage.setItem('gazfazt_token', token);
    localStorage.setItem('gazfazt_user', JSON.stringify(user));
  }
}
