// ============================================
// GazFazt - Página de Perfil
// Visualización y edición del perfil
// ============================================
import { Component, inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DatePipe } from '@angular/common';
import { AuthService } from '../../services/auth.service';
import { UserService } from '../../services/user.service';
import { ToastService } from '../../services/toast.service';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [FormsModule, DatePipe],
  template: `
    <div class="profile-page">
      <h2 class="page-heading">Mi Perfil</h2>

      <div class="profile-grid">
        <!-- Profile Card -->
        <div class="profile-card">
          <div class="profile-banner"></div>
          <div class="profile-avatar-section">
            <div class="profile-avatar">{{ getInitials() }}</div>
            <h3 class="profile-name">{{ authService.user()?.name }}</h3>
            <p class="profile-email">{{ authService.user()?.email }}</p>
            <span class="profile-member">Miembro desde {{ authService.user()?.createdAt | date:'MMMM yyyy' }}</span>
          </div>

          <div class="profile-stats">
            <div class="prof-stat">
              <span class="prof-stat-value">{{ authService.user()?.qrCode }}</span>
              <span class="prof-stat-label">Código QR</span>
            </div>
          </div>
        </div>

        <!-- Edit Form -->
        <div class="edit-card">
          <h3 class="edit-title">Editar información</h3>

          <form (ngSubmit)="updateProfile()">
            <div class="form-group">
              <label class="form-label" for="prof-name">Nombre completo</label>
              <input class="form-control" id="prof-name" type="text"
                     [(ngModel)]="profileData.name" name="name">
            </div>

            <div class="form-group">
              <label class="form-label" for="prof-email">Correo electrónico</label>
              <input class="form-control" id="prof-email" type="email"
                     [value]="authService.user()?.email" disabled
                     style="opacity: 0.6; cursor: not-allowed;">
              <small style="color: var(--gray-400); font-size: 0.8rem;">El correo no se puede modificar</small>
            </div>

            <div class="form-group">
              <label class="form-label" for="prof-phone">Teléfono</label>
              <input class="form-control" id="prof-phone" type="tel"
                     [(ngModel)]="profileData.phone" name="phone"
                     placeholder="+52 55 1234 5678">
            </div>

            <button type="submit" class="btn btn-primary btn-block" [disabled]="saving">
              @if (saving) {
                <span class="spinner"></span> Guardando...
              } @else {
                Guardar cambios
              }
            </button>
          </form>
        </div>
      </div>
    </div>
  `,
  styleUrl: './profile.component.css'
})
export class ProfileComponent implements OnInit {
  authService = inject(AuthService);
  private userService = inject(UserService);
  private toast = inject(ToastService);

  profileData = { name: '', phone: '' };
  saving = false;

  ngOnInit(): void {
    const user = this.authService.user();
    if (user) {
      this.profileData.name = user.name;
      this.profileData.phone = user.phone || '';
    }
  }

  getInitials(): string {
    const name = this.authService.user()?.name || '';
    return name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
  }

  updateProfile(): void {
    this.saving = true;
    this.userService.updateProfile(this.profileData).subscribe({
      next: (res) => {
        this.saving = false;
        this.toast.success('Perfil actualizado correctamente');
        if (res.data) {
          this.authService.updateUser({
            ...this.authService.user()!,
            name: res.data.name || this.profileData.name,
            phone: res.data.phone || this.profileData.phone
          });
        }
      },
      error: (err) => {
        this.saving = false;
        this.toast.error(err.error?.message || 'Error al actualizar');
      }
    });
  }
}
