// ============================================
// GazFazt - Servicio de Wallet
// Maneja saldo, recargas, pagos e historial
// ============================================
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { ApiResponse, Transaction, RechargePayload, PaymentPayload } from '../interfaces/models';

@Injectable({ providedIn: 'root' })
export class WalletService {
  private apiUrl = `${environment.apiUrl}/wallet`;

  constructor(private http: HttpClient) {}

  /**
   * Obtener saldo actual
   */
  getBalance(): Observable<ApiResponse<{ balance: number }>> {
    return this.http.get<ApiResponse<{ balance: number }>>(`${this.apiUrl}/balance`);
  }

  /**
   * Recargar saldo
   */
  recharge(payload: RechargePayload): Observable<ApiResponse> {
    return this.http.post<ApiResponse>(`${this.apiUrl}/recharge`, payload);
  }

  /**
   * Pagar combustible
   */
  pay(payload: PaymentPayload): Observable<ApiResponse> {
    return this.http.post<ApiResponse>(`${this.apiUrl}/pay`, payload);
  }

  /**
   * Obtener historial de transacciones
   */
  getHistory(): Observable<ApiResponse<Transaction[]>> {
    return this.http.get<ApiResponse<Transaction[]>>(`${this.apiUrl}/history`);
  }
}
