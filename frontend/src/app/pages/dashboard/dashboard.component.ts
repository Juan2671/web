// ============================================
// GazFazt - Dashboard Layout
// Layout principal con sidebar y header
// ============================================
import { Component, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet, Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div class="dashboard-layout">
      <!-- Sidebar -->
      <aside class="sidebar" [class.collapsed]="sidebarCollapsed()">
        <div class="sidebar-header">
          <a routerLink="/" class="sidebar-logo">
            <span class="logo-icon">⛽</span>
            @if (!sidebarCollapsed()) {
              <span class="logo-text">Gaz<span class="accent">Fazt</span></span>
            }
          </a>
        </div>

        <nav class="sidebar-nav">
          <a routerLink="/dashboard" routerLinkActive="active" [routerLinkActiveOptions]="{exact: true}" class="nav-item">
            <span class="nav-icon">📊</span>
            @if (!sidebarCollapsed()) { <span class="nav-text">Dashboard</span> }
          </a>
          <a routerLink="/dashboard/wallet" routerLinkActive="active" class="nav-item">
            <span class="nav-icon">💰</span>
            @if (!sidebarCollapsed()) { <span class="nav-text">Mi Saldo</span> }
          </a>
          <a routerLink="/dashboard/pay" routerLinkActive="active" class="nav-item">
            <span class="nav-icon">⛽</span>
            @if (!sidebarCollapsed()) { <span class="nav-text">Pagar</span> }
          </a>
          <a routerLink="/dashboard/qr" routerLinkActive="active" class="nav-item">
            <span class="nav-icon">📱</span>
            @if (!sidebarCollapsed()) { <span class="nav-text">Mi QR</span> }
          </a>
          <a routerLink="/dashboard/profile" routerLinkActive="active" class="nav-item">
            <span class="nav-icon">👤</span>
            @if (!sidebarCollapsed()) { <span class="nav-text">Perfil</span> }
          </a>
        </nav>

        <div class="sidebar-footer">
          <button class="nav-item logout-btn" (click)="logout()">
            <span class="nav-icon">🚪</span>
            @if (!sidebarCollapsed()) { <span class="nav-text">Cerrar sesión</span> }
          </button>
        </div>
      </aside>

      <!-- Main Content -->
      <div class="main-wrapper">
        <!-- Top Header -->
        <header class="top-header">
          <div class="header-left">
            <button class="toggle-sidebar" (click)="toggleSidebar()">
              <span class="hamburger-icon">
                <span></span><span></span><span></span>
              </span>
            </button>
            <h2 class="page-title">Dashboard</h2>
          </div>

          <div class="header-right">
            <div class="user-menu" (click)="toggleUserMenu()">
              <div class="user-avatar">
                {{ getInitials() }}
              </div>
              <div class="user-info hide-mobile">
                <span class="user-name">{{ authService.user()?.name }}</span>
                <span class="user-email">{{ authService.user()?.email }}</span>
              </div>
              <span class="dropdown-arrow">▾</span>
            </div>

            @if (userMenuOpen()) {
              <div class="user-dropdown animate-fade-in">
                <div class="dropdown-header">
                  <div class="dropdown-avatar">{{ getInitials() }}</div>
                  <div>
                    <div class="dropdown-name">{{ authService.user()?.name }}</div>
                    <div class="dropdown-email">{{ authService.user()?.email }}</div>
                  </div>
                </div>
                <div class="dropdown-divider"></div>
                <a routerLink="/dashboard/profile" class="dropdown-item" (click)="userMenuOpen.set(false)">
                  <span>👤</span> Perfil
                </a>
                <a routerLink="/dashboard/wallet" class="dropdown-item" (click)="userMenuOpen.set(false)">
                  <span>💰</span> Mi saldo
                </a>
                <a routerLink="/dashboard/qr" class="dropdown-item" (click)="userMenuOpen.set(false)">
                  <span>📱</span> Mi QR
                </a>
                <div class="dropdown-divider"></div>
                <button class="dropdown-item logout" (click)="logout()">
                  <span>🚪</span> Cerrar sesión
                </button>
              </div>
            }
          </div>
        </header>

        <!-- Page Content -->
        <main class="main-content">
          <router-outlet></router-outlet>
        </main>
      </div>
    </div>

    <!-- Mobile overlay -->
    @if (!sidebarCollapsed() && isMobile()) {
      <div class="sidebar-overlay" (click)="toggleSidebar()"></div>
    }
  `,
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent {
  authService = inject(AuthService);
  private router = inject(Router);

  sidebarCollapsed = signal(false);
  userMenuOpen = signal(false);

  getInitials(): string {
    const name = this.authService.user()?.name || '';
    return name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
  }

  toggleSidebar(): void {
    this.sidebarCollapsed.update(v => !v);
  }

  toggleUserMenu(): void {
    this.userMenuOpen.update(v => !v);
  }

  isMobile(): boolean {
    return typeof window !== 'undefined' && window.innerWidth < 769;
  }

  logout(): void {
    this.authService.logout();
  }
}
