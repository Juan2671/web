// ============================================
// GazFazt - Página de Login
// ============================================
import { Component, inject } from '@angular/core';
import { RouterLink, Router } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { ToastService } from '../../services/toast.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [RouterLink, ReactiveFormsModule],
  template: `
    <div class="auth-page">
      <div class="auth-left">
        <div class="auth-brand">
          <a routerLink="/" class="logo">
            <span class="logo-icon">⛽</span>
            <span class="logo-text">Gaz<span class="accent">Fazt</span></span>
          </a>
        </div>
        <div class="auth-hero">
          <h1>Bienvenido<br>de vuelta</h1>
          <p>Accede a tu cuenta y gestiona tu combustible de forma inteligente.</p>
          <div class="auth-features">
            <div class="auth-feature"><span>✓</span> Pagos rápidos</div>
            <div class="auth-feature"><span>✓</span> QR único</div>
            <div class="auth-feature"><span>✓</span> Historial completo</div>
          </div>
        </div>
      </div>

      <div class="auth-right">
        <div class="auth-form-container">
          <div class="auth-header">
            <h2>Iniciar sesión</h2>
            <p>Ingresa tus credenciales para continuar</p>
          </div>

          <form [formGroup]="loginForm" (ngSubmit)="onSubmit()" class="auth-form">
            <div class="form-group">
              <label class="form-label" for="login-email">Correo electrónico</label>
              <input class="form-control" [class.invalid]="isInvalid('email')"
                     id="login-email" type="email" placeholder="tu&#64;correo.com"
                     formControlName="email">
              @if (isInvalid('email')) {
                <span class="form-error">Ingresa un correo válido</span>
              }
            </div>

            <div class="form-group">
              <label class="form-label" for="login-password">Contraseña</label>
              <div class="password-field">
                <input class="form-control" [class.invalid]="isInvalid('password')"
                       id="login-password" [type]="showPassword ? 'text' : 'password'"
                       placeholder="Tu contraseña" formControlName="password">
                <button type="button" class="toggle-password" (click)="showPassword = !showPassword">
                  {{ showPassword ? '🙈' : '👁️' }}
                </button>
              </div>
              @if (isInvalid('password')) {
                <span class="form-error">La contraseña es obligatoria</span>
              }
            </div>

            <button type="submit" class="btn btn-primary btn-lg btn-block"
                    [disabled]="loading">
              @if (loading) {
                <span class="spinner"></span> Iniciando sesión...
              } @else {
                Iniciar sesión
              }
            </button>
          </form>

          <div class="auth-footer">
            <p>¿No tienes una cuenta? <a routerLink="/register" class="link-accent">Regístrate aquí</a></p>
          </div>
        </div>
      </div>
    </div>
  `,
  styleUrl: './login.component.css'
})
export class LoginComponent {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);
  private toast = inject(ToastService);

  loginForm: FormGroup;
  loading = false;
  showPassword = false;

  constructor() {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required]]
    });
  }

  isInvalid(field: string): boolean {
    const control = this.loginForm.get(field);
    return !!(control && control.invalid && control.touched);
  }

  onSubmit(): void {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    this.loading = true;
    this.authService.login(this.loginForm.value).subscribe({
      next: (res) => {
        this.toast.success('¡Bienvenido de vuelta!');
        this.router.navigate(['/dashboard']);
      },
      error: (err) => {
        this.loading = false;
        const message = err.error?.message || 'Error al iniciar sesión';
        this.toast.error(message);
      }
    });
  }
}
