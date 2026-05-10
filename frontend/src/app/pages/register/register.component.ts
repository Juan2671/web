// ============================================
// GazFazt - Página de Registro
// ============================================
import { Component, inject } from '@angular/core';
import { RouterLink, Router } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { ToastService } from '../../services/toast.service';

@Component({
  selector: 'app-register',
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
          <h1>Únete a<br><span style="color: var(--accent)">GazFazt</span></h1>
          <p>Crea tu cuenta gratuita y empieza a disfrutar los beneficios del pago digital de combustible.</p>
          <div class="auth-features">
            <div class="auth-feature"><span>✓</span> Registro gratuito</div>
            <div class="auth-feature"><span>✓</span> Sin comisiones</div>
            <div class="auth-feature"><span>✓</span> QR personal</div>
          </div>
        </div>
      </div>

      <div class="auth-right">
        <div class="auth-form-container">
          <div class="auth-header">
            <h2>Crear cuenta</h2>
            <p>Completa tus datos para registrarte</p>
          </div>

          <form [formGroup]="registerForm" (ngSubmit)="onSubmit()" class="auth-form">
            <div class="form-group">
              <label class="form-label" for="reg-name">Nombre completo</label>
              <input class="form-control" [class.invalid]="isInvalid('name')"
                     id="reg-name" type="text" placeholder="Juan Pérez"
                     formControlName="name">
              @if (isInvalid('name')) {
                <span class="form-error">El nombre es obligatorio (mín. 3 caracteres)</span>
              }
            </div>

            <div class="form-group">
              <label class="form-label" for="reg-email">Correo electrónico</label>
              <input class="form-control" [class.invalid]="isInvalid('email')"
                     id="reg-email" type="email" placeholder="tu&#64;correo.com"
                     formControlName="email">
              @if (isInvalid('email')) {
                <span class="form-error">Ingresa un correo válido</span>
              }
            </div>

            <div class="form-group">
              <label class="form-label" for="reg-phone">Teléfono</label>
              <input class="form-control" [class.invalid]="isInvalid('phone')"
                     id="reg-phone" type="tel" placeholder="+52 55 1234 5678"
                     formControlName="phone">
              @if (isInvalid('phone')) {
                <span class="form-error">Ingresa un teléfono válido</span>
              }
            </div>

            <div class="form-group">
              <label class="form-label" for="reg-password">Contraseña</label>
              <div class="password-field">
                <input class="form-control" [class.invalid]="isInvalid('password')"
                       id="reg-password" [type]="showPassword ? 'text' : 'password'"
                       placeholder="Mínimo 6 caracteres" formControlName="password">
                <button type="button" class="toggle-password" (click)="showPassword = !showPassword">
                  {{ showPassword ? '🙈' : '👁️' }}
                </button>
              </div>
              @if (isInvalid('password')) {
                <span class="form-error">La contraseña debe tener al menos 6 caracteres</span>
              }
            </div>

            <button type="submit" class="btn btn-primary btn-lg btn-block"
                    [disabled]="loading">
              @if (loading) {
                <span class="spinner"></span> Creando cuenta...
              } @else {
                Crear cuenta
              }
            </button>
          </form>

          <div class="auth-footer">
            <p>¿Ya tienes una cuenta? <a routerLink="/login" class="link-accent">Inicia sesión</a></p>
          </div>
        </div>
      </div>
    </div>
  `,
  styleUrl: './register.component.css'
})
export class RegisterComponent {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);
  private toast = inject(ToastService);

  registerForm: FormGroup;
  loading = false;
  showPassword = false;

  constructor() {
    this.registerForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.minLength(7)]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  isInvalid(field: string): boolean {
    const control = this.registerForm.get(field);
    return !!(control && control.invalid && control.touched);
  }

  onSubmit(): void {
    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      return;
    }

    this.loading = true;
    this.authService.register(this.registerForm.value).subscribe({
      next: () => {
        this.toast.success('¡Cuenta creada exitosamente!');
        this.router.navigate(['/dashboard']);
      },
      error: (err) => {
        this.loading = false;
        const message = err.error?.message || 'Error al crear la cuenta';
        this.toast.error(message);
      }
    });
  }
}
