// ============================================
// GazFazt - Componente Toast Container
// Muestra notificaciones toast
// ============================================
import { Component, inject } from '@angular/core';
import { ToastService } from '../../services/toast.service';

@Component({
  selector: 'app-toast-container',
  standalone: true,
  template: `
    <div class="toast-container">
      @for (toast of toastService.toasts(); track toast.id) {
        <div class="toast toast-{{ toast.type }}" (click)="toastService.remove(toast.id)">
          <span class="toast-icon">
            @switch (toast.type) {
              @case ('success') { ✓ }
              @case ('error') { ✕ }
              @case ('warning') { ⚠ }
              @default { ℹ }
            }
          </span>
          <span class="toast-message">{{ toast.message }}</span>
        </div>
      }
    </div>
  `,
  styles: [`
    .toast-container {
      position: fixed;
      top: 24px;
      right: 24px;
      z-index: 10000;
      display: flex;
      flex-direction: column;
      gap: 10px;
      max-width: 400px;
    }

    .toast {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 14px 20px;
      border-radius: 12px;
      color: #fff;
      font-weight: 500;
      font-size: 0.9rem;
      cursor: pointer;
      animation: slideIn 0.3s ease;
      box-shadow: 0 8px 30px rgba(0,0,0,0.2);
      backdrop-filter: blur(10px);
    }

    .toast-success { background: linear-gradient(135deg, #00d68f, #00b876); }
    .toast-error { background: linear-gradient(135deg, #ff3d71, #e6365f); }
    .toast-warning { background: linear-gradient(135deg, #ffaa00, #e69900); color: #1a1a1a; }
    .toast-info { background: linear-gradient(135deg, #0095ff, #0077cc); }

    .toast-icon {
      font-size: 1.1rem;
      font-weight: 700;
      min-width: 20px;
      text-align: center;
    }

    @keyframes slideIn {
      from { opacity: 0; transform: translateX(40px); }
      to { opacity: 1; transform: translateX(0); }
    }
  `]
})
export class ToastContainerComponent {
  toastService = inject(ToastService);
}
