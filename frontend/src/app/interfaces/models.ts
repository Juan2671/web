// ============================================
// GazFazt - Interfaces del sistema
// Modelos TypeScript para tipado estricto
// ============================================

export interface User {
  id: number;
  name: string;
  email: string;
  phone: string;
  balance: number;
  qrCode: string;
  avatar?: string;
  createdAt?: string;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  data: {
    user: User;
    token: string;
  };
}

export interface ApiResponse<T = any> {
  success: boolean;
  message?: string;
  data: T;
}

export interface Transaction {
  id: number;
  user_id: number;
  type: 'recharge' | 'payment';
  amount: number;
  description: string;
  transaction_code: string;
  created_at: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterPayload {
  name: string;
  email: string;
  phone: string;
  password: string;
}

export interface RechargePayload {
  amount: number;
}

export interface PaymentPayload {
  amount: number;
  fuelType?: string;
}
