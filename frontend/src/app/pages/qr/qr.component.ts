// ============================================
// GazFazt - Página QR
// Muestra el código QR único del usuario
// ============================================
import { Component, inject } from '@angular/core';
import { QRCodeModule } from 'angularx-qrcode';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-qr',
  standalone: true,
  imports: [QRCodeModule],
  template: `
    <div class="qr-page">
      <h2 class="page-heading">Mi Código QR</h2>

      <div class="qr-main-card">
        <div class="qr-card-header">
          <div class="qr-avatar">{{ getInitials() }}</div>
          <div class="qr-user-info">
            <span class="qr-user-name">{{ authService.user()?.name }}</span>
            <span class="qr-user-email">{{ authService.user()?.email }}</span>
          </div>
        </div>

        <div class="qr-code-wrapper">
          <div class="qr-code-container">
            <qrcode
              [qrdata]="getQrData()"
              [width]="250"
              [errorCorrectionLevel]="'M'"
              [margin]="2">
            </qrcode>
          </div>
        </div>

        <div class="qr-details">
          <div class="qr-detail-row">
            <span class="qr-detail-label">Código QR</span>
            <span class="qr-detail-value">{{ authService.user()?.qrCode }}</span>
          </div>
          <div class="qr-detail-row">
            <span class="qr-detail-label">ID de Usuario</span>
            <span class="qr-detail-value">#{{ authService.user()?.id }}</span>
          </div>
          <div class="qr-detail-row">
            <span class="qr-detail-label">Estado</span>
            <span class="qr-status active">● Activo</span>
          </div>
        </div>
      </div>

      <div class="qr-instructions">
        <h3>¿Cómo usar tu QR?</h3>
        <div class="instruction-steps">
          <div class="instruction-step">
            <span class="step-num">1</span>
            <div>
              <h4>Presenta tu código</h4>
              <p>Muestra este QR en la estación de servicio</p>
            </div>
          </div>
          <div class="instruction-step">
            <span class="step-num">2</span>
            <div>
              <h4>Escaneo automático</h4>
              <p>El operador escaneará tu código QR</p>
            </div>
          </div>
          <div class="instruction-step">
            <span class="step-num">3</span>
            <div>
              <h4>Pago instantáneo</h4>
              <p>El monto se descuenta automáticamente de tu saldo</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styleUrl: './qr.component.css'
})
export class QrComponent {
  authService = inject(AuthService);

  getInitials(): string {
    const name = this.authService.user()?.name || '';
    return name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
  }

  getQrData(): string {
    const user = this.authService.user();
    return JSON.stringify({
      id: user?.id,
      name: user?.name,
      qrCode: user?.qrCode,
      platform: 'GazFazt'
    });
  }
}
