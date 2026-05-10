// ============================================
// GazFazt - Página de Pago de Combustible
// Simulación de pago en estación de servicio
// ============================================
import { Component, inject, OnInit, signal } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { WalletService } from '../../services/wallet.service';
import { AuthService } from '../../services/auth.service';
import { ToastService } from '../../services/toast.service';

@Component({
  selector: 'app-pay',
  standalone: true,
  imports: [CurrencyPipe, DatePipe, FormsModule],
  template: `
    <div class="pay-page">
      <h2 class="page-heading">Pagar Combustible</h2>

      @if (!paymentSuccess()) {
        <!-- Payment Form -->
        <div class="pay-grid">
          <!-- Fuel Selection -->
          <div class="fuel-card">
            <h3 class="card-title">Selecciona tipo de combustible</h3>
            <div class="fuel-options">
              @for (fuel of fuelTypes; track fuel.name) {
                <button class="fuel-option" [class.selected]="selectedFuel === fuel.name"
                        (click)="selectedFuel = fuel.name">
                  <span class="fuel-emoji">{{ fuel.icon }}</span>
                  <span class="fuel-name">{{ fuel.name }}</span>
                  <span class="fuel-price">{{ fuel.pricePerLiter | currency:'USD':'symbol':'1.2-2' }}/L</span>
                </button>
              }
            </div>

            <div class="amount-section">
              <h4>Selecciona el monto</h4>
              <div class="preset-amounts">
                @for (amount of presetAmounts; track amount) {
                  <button class="preset-btn" [class.selected]="payAmount === amount"
                          (click)="payAmount = amount">
                    {{ amount | currency:'USD':'symbol':'1.0-0' }}
                  </button>
                }
              </div>

              <div class="custom-amount">
                <label class="form-label">Monto personalizado</label>
                <div class="amount-input-wrap">
                  <span class="currency-symbol">$</span>
                  <input type="number" class="form-control amount-input"
                         [(ngModel)]="payAmount" min="1" placeholder="0.00">
                </div>
              </div>
            </div>
          </div>

          <!-- Payment Summary -->
          <div class="summary-card">
            <h3 class="card-title">Resumen de pago</h3>

            <div class="summary-row">
              <span>Saldo disponible</span>
              <span class="summary-value">{{ balance() | currency:'USD':'symbol':'1.2-2' }}</span>
            </div>
            <div class="summary-divider"></div>
            <div class="summary-row">
              <span>Combustible</span>
              <span class="summary-value">{{ selectedFuel }}</span>
            </div>
            <div class="summary-row">
              <span>Monto a pagar</span>
              <span class="summary-value highlight">{{ payAmount | currency:'USD':'symbol':'1.2-2' }}</span>
            </div>
            <div class="summary-row">
              <span>Saldo restante</span>
              <span class="summary-value">{{ (balance() - payAmount) | currency:'USD':'symbol':'1.2-2' }}</span>
            </div>
            <div class="summary-divider"></div>

            @if (payAmount > balance()) {
              <div class="insufficient-alert">
                ⚠️ Saldo insuficiente. Recarga tu cuenta.
              </div>
            }

            <button class="btn btn-primary btn-lg btn-block"
                    (click)="confirmPayment()"
                    [disabled]="paying || payAmount <= 0 || payAmount > balance()">
              @if (paying) {
                <span class="spinner"></span> Procesando pago...
              } @else {
                ⛽ Confirmar pago
              }
            </button>
          </div>
        </div>
      } @else {
        <!-- Payment Success -->
        <div class="success-card animate-fade-in-up">
          <div class="success-icon">✓</div>
          <h2 class="success-title">¡Pago exitoso!</h2>
          <p class="success-desc">Tu pago de combustible ha sido procesado correctamente</p>

          <div class="receipt">
            <div class="receipt-row">
              <span>Combustible</span>
              <span>{{ lastPayment()?.fuelType }}</span>
            </div>
            <div class="receipt-row">
              <span>Monto</span>
              <span class="receipt-amount">{{ lastPayment()?.amount | currency:'USD':'symbol':'1.2-2' }}</span>
            </div>
            <div class="receipt-row">
              <span>Transacción</span>
              <span class="receipt-code">{{ lastPayment()?.transactionCode }}</span>
            </div>
            <div class="receipt-row">
              <span>Fecha</span>
              <span>{{ lastPayment()?.date | date:'dd/MM/yyyy' }}</span>
            </div>
            <div class="receipt-row">
              <span>Hora</span>
              <span>{{ lastPayment()?.date | date:'HH:mm:ss' }}</span>
            </div>
            <div class="receipt-divider"></div>
            <div class="receipt-row">
              <span>Saldo restante</span>
              <span class="receipt-balance">{{ lastPayment()?.remainingBalance | currency:'USD':'symbol':'1.2-2' }}</span>
            </div>
          </div>

          <button class="btn btn-primary btn-lg" (click)="resetPayment()">
            Realizar otro pago
          </button>
        </div>
      }
    </div>
  `,
  styleUrl: './pay.component.css'
})
export class PayComponent implements OnInit {
  private walletService = inject(WalletService);
  private authService = inject(AuthService);
  private toast = inject(ToastService);

  balance = signal<number>(0);
  paymentSuccess = signal(false);
  lastPayment = signal<any>(null);

  selectedFuel = 'Magna';
  payAmount = 500;
  paying = false;

  fuelTypes = [
    { name: 'Magna', icon: '🟢', pricePerLiter: 22.50 },
    { name: 'Premium', icon: '🔴', pricePerLiter: 24.80 },
    { name: 'Diésel', icon: '⚫', pricePerLiter: 23.90 }
  ];

  presetAmounts = [200, 500, 800, 1000, 1500, 2000];

  ngOnInit(): void {
    this.walletService.getBalance().subscribe({
      next: (res) => this.balance.set(res.data.balance)
    });
  }

  confirmPayment(): void {
    if (this.payAmount <= 0 || this.payAmount > this.balance()) return;

    this.paying = true;
    this.walletService.pay({ amount: this.payAmount, fuelType: this.selectedFuel }).subscribe({
      next: (res) => {
        this.paying = false;
        this.balance.set(res.data.balance);
        this.lastPayment.set({
          fuelType: this.selectedFuel,
          amount: this.payAmount,
          transactionCode: res.data.transaction.transactionCode,
          date: new Date(),
          remainingBalance: res.data.balance
        });
        this.paymentSuccess.set(true);
        this.toast.success('¡Pago realizado exitosamente!');

        // Update user balance in auth service
        const user = this.authService.user();
        if (user) {
          this.authService.updateUser({ ...user, balance: res.data.balance });
        }
      },
      error: (err) => {
        this.paying = false;
        this.toast.error(err.error?.message || 'Error al procesar el pago');
      }
    });
  }

  resetPayment(): void {
    this.paymentSuccess.set(false);
    this.lastPayment.set(null);
    this.payAmount = 500;
  }
}
