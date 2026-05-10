// ============================================
// GazFazt - Página de Wallet
// Gestión de saldo, recargas e historial
// ============================================
import { Component, inject, OnInit, signal } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { WalletService } from '../../services/wallet.service';
import { AuthService } from '../../services/auth.service';
import { ToastService } from '../../services/toast.service';
import { Transaction } from '../../interfaces/models';

@Component({
  selector: 'app-wallet',
  standalone: true,
  imports: [CurrencyPipe, DatePipe, FormsModule],
  template: `
    <div class="wallet-page">
      <h2 class="page-heading">Mi Saldo</h2>

      <!-- Balance Card -->
      <div class="balance-section">
        <div class="balance-main-card">
          <div class="balance-bg-pattern"></div>
          <div class="balance-content">
            <span class="balance-label">Saldo disponible</span>
            <span class="balance-amount">{{ balance() | currency:'USD':'symbol':'1.2-2' }}</span>
            <span class="balance-user">{{ authService.user()?.name }}</span>
          </div>
        </div>
      </div>

      <!-- Recharge Section -->
      <div class="recharge-section">
        <h3 class="section-title">Recargar saldo</h3>
        <div class="recharge-card">
          <div class="preset-amounts">
            @for (amount of presetAmounts; track amount) {
              <button class="preset-btn" [class.selected]="rechargeAmount === amount"
                      (click)="rechargeAmount = amount">
                {{ amount | currency:'USD':'symbol':'1.0-0' }}
              </button>
            }
          </div>

          <div class="custom-amount">
            <label class="form-label">O ingresa un monto personalizado</label>
            <div class="amount-input-wrap">
              <span class="currency-symbol">$</span>
              <input type="number" class="form-control amount-input"
                     [(ngModel)]="rechargeAmount" min="1" max="10000"
                     placeholder="0.00">
            </div>
          </div>

          <button class="btn btn-primary btn-lg btn-block"
                  (click)="doRecharge()" [disabled]="recharging || !rechargeAmount || rechargeAmount <= 0">
            @if (recharging) {
              <span class="spinner"></span> Procesando...
            } @else {
              💰 Recargar {{ rechargeAmount ? (rechargeAmount | currency:'USD':'symbol':'1.2-2') : '' }}
            }
          </button>
        </div>
      </div>

      <!-- History Section -->
      <div class="history-section">
        <h3 class="section-title">Historial de movimientos</h3>

        @if (transactions().length === 0) {
          <div class="empty-state">
            <span class="empty-icon">📋</span>
            <p>No hay movimientos aún</p>
          </div>
        } @else {
          <div class="transactions-table">
            @for (txn of transactions(); track txn.id) {
              <div class="txn-row">
                <div class="txn-icon" [class.recharge]="txn.type === 'recharge'" [class.payment]="txn.type === 'payment'">
                  {{ txn.type === 'recharge' ? '↑' : '↓' }}
                </div>
                <div class="txn-info">
                  <span class="txn-desc">{{ txn.description }}</span>
                  <span class="txn-meta">
                    {{ txn.created_at | date:'dd/MM/yyyy HH:mm' }} · {{ txn.transaction_code }}
                  </span>
                </div>
                <span class="txn-amount" [class.positive]="txn.type === 'recharge'" [class.negative]="txn.type === 'payment'">
                  {{ txn.type === 'recharge' ? '+' : '-' }}{{ txn.amount | currency:'USD':'symbol':'1.2-2' }}
                </span>
              </div>
            }
          </div>
        }
      </div>
    </div>
  `,
  styleUrl: './wallet.component.css'
})
export class WalletComponent implements OnInit {
  authService = inject(AuthService);
  private walletService = inject(WalletService);
  private toast = inject(ToastService);

  balance = signal<number>(0);
  transactions = signal<Transaction[]>([]);
  rechargeAmount: number = 500;
  recharging = false;
  presetAmounts = [100, 200, 500, 1000, 2000, 5000];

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

  doRecharge(): void {
    if (!this.rechargeAmount || this.rechargeAmount <= 0) return;

    this.recharging = true;
    this.walletService.recharge({ amount: this.rechargeAmount }).subscribe({
      next: (res) => {
        this.recharging = false;
        this.toast.success(res.message || 'Recarga exitosa');
        this.balance.set(res.data.balance);
        // Update user in auth service
        const user = this.authService.user();
        if (user) {
          this.authService.updateUser({ ...user, balance: res.data.balance });
        }
        this.loadData();
      },
      error: (err) => {
        this.recharging = false;
        this.toast.error(err.error?.message || 'Error al recargar');
      }
    });
  }
}
