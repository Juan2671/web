// ============================================
// GazFazt - Dashboard Overview
// Vista principal del dashboard con resumen
// ============================================
import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { AuthService } from '../../../services/auth.service';
import { WalletService } from '../../../services/wallet.service';
import { Transaction } from '../../../interfaces/models';

@Component({
  selector: 'app-overview',
  standalone: true,
  imports: [RouterLink, CurrencyPipe, DatePipe],
  template: `
    <div class="overview">
      <!-- Welcome -->
      <div class="welcome-banner">
        <div class="welcome-text">
          <h1>¡Hola, {{ getFirstName() }}! 👋</h1>
          <p>Bienvenido a tu panel de control GazFazt</p>
        </div>
        <a routerLink="/dashboard/pay" class="btn btn-primary">
          ⛽ Pagar combustible
        </a>
      </div>

      <!-- Stats Cards -->
      <div class="stats-grid">
        <div class="stat-card balance-card">
          <div class="stat-header">
            <span class="stat-icon">💰</span>
            <span class="stat-badge">Disponible</span>
          </div>
          <div class="stat-value">{{ balance() | currency:'USD':'symbol':'1.2-2' }}</div>
          <div class="stat-footer">
            <a routerLink="/dashboard/wallet" class="stat-link">Gestionar saldo →</a>
          </div>
        </div>

        <div class="stat-card">
          <div class="stat-header">
            <span class="stat-icon">📊</span>
            <span class="stat-badge">Total</span>
          </div>
          <div class="stat-value">{{ transactions().length }}</div>
          <div class="stat-label">Transacciones realizadas</div>
        </div>

        <div class="stat-card">
          <div class="stat-header">
            <span class="stat-icon">⛽</span>
            <span class="stat-badge">Pagos</span>
          </div>
          <div class="stat-value">{{ getPaymentCount() }}</div>
          <div class="stat-label">Pagos de combustible</div>
        </div>

        <div class="stat-card">
          <div class="stat-header">
            <span class="stat-icon">📱</span>
            <span class="stat-badge">QR</span>
          </div>
          <div class="stat-value qr-code-val">{{ authService.user()?.qrCode }}</div>
          <div class="stat-footer">
            <a routerLink="/dashboard/qr" class="stat-link">Ver QR →</a>
          </div>
        </div>
      </div>

      <!-- Quick Actions -->
      <div class="quick-actions">
        <h3 class="section-title">Acciones rápidas</h3>
        <div class="actions-grid">
          <a routerLink="/dashboard/wallet" class="action-card">
            <span class="action-icon">💰</span>
            <span class="action-text">Recargar saldo</span>
          </a>
          <a routerLink="/dashboard/pay" class="action-card">
            <span class="action-icon">⛽</span>
            <span class="action-text">Pagar combustible</span>
          </a>
          <a routerLink="/dashboard/qr" class="action-card">
            <span class="action-icon">📱</span>
            <span class="action-text">Ver mi QR</span>
          </a>
          <a routerLink="/dashboard/profile" class="action-card">
            <span class="action-icon">👤</span>
            <span class="action-text">Mi perfil</span>
          </a>
        </div>
      </div>

      <!-- Recent Transactions -->
      <div class="recent-transactions">
        <div class="section-header-row">
          <h3 class="section-title">Últimas transacciones</h3>
          <a routerLink="/dashboard/wallet" class="view-all">Ver todas →</a>
        </div>

        @if (transactions().length === 0) {
          <div class="empty-state">
            <span class="empty-icon">📋</span>
            <p>No hay transacciones aún</p>
            <a routerLink="/dashboard/wallet" class="btn btn-outline btn-sm">Hacer primera recarga</a>
          </div>
        } @else {
          <div class="transactions-list">
            @for (txn of transactions().slice(0, 5); track txn.id) {
              <div class="txn-row">
                <div class="txn-icon-wrap" [class.recharge]="txn.type === 'recharge'" [class.payment]="txn.type === 'payment'">
                  {{ txn.type === 'recharge' ? '↑' : '↓' }}
                </div>
                <div class="txn-details">
                  <span class="txn-desc">{{ txn.description }}</span>
                  <span class="txn-date">{{ txn.created_at | date:'dd/MM/yyyy HH:mm' }}</span>
                </div>
                <div class="txn-amount" [class.positive]="txn.type === 'recharge'" [class.negative]="txn.type === 'payment'">
                  {{ txn.type === 'recharge' ? '+' : '-' }}{{ txn.amount | currency:'USD':'symbol':'1.2-2' }}
                </div>
              </div>
            }
          </div>
        }
      </div>
    </div>
  `,
  styleUrl: './overview.component.css'
})
export class OverviewComponent implements OnInit {
  authService = inject(AuthService);
  private walletService = inject(WalletService);

  balance = signal<number>(0);
  transactions = signal<Transaction[]>([]);

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    this.walletService.getBalance().subscribe({
      next: (res) => this.balance.set(res.data.balance)
    });

    this.walletService.getHistory().subscribe({
      next: (res) => this.transactions.set(res.data)
    });
  }

  getFirstName(): string {
    return this.authService.user()?.name?.split(' ')[0] || 'Usuario';
  }

  getPaymentCount(): number {
    return this.transactions().filter(t => t.type === 'payment').length;
  }
}
