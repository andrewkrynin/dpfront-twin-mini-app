import { User } from '@dpfront/core/types';

// Authentication state interface
export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

// Login credentials interface
export interface LoginCredentials {
  email: string;
  password: string;
  remember?: boolean;
}

// Email OTP request interface
export interface EmailOtpRequest {
  email: string;
}

// Email OTP verification interface
export interface EmailOtpVerification {
  token: string;
  code: string;
}

// Signup data interface extending login credentials
export interface SignupData extends LoginCredentials {
  name: string;
  confirmPassword: string;
}

// Auth response interfaces
export interface AuthResponse {
  user: User;
  accessToken: string;
  refreshToken?: string;
  expiresAt: string;
}

// Login modal props interface
export interface LoginModalProps {
  open?: boolean;
  setOpen?: (open: boolean) => void;
  setIsWalletConnecting?: (connecting: boolean) => void;
}

// Code verification props interface
export interface CodeVerificationProps {
  setShowCodeInput: React.Dispatch<React.SetStateAction<boolean>>;
  onAuthSuccess?: () => void;
}

// Login step types
export type LoginStep = 'email' | 'code';

// Authentication providers
export type AuthProvider = 'google' | 'twitter' | 'email';

// User store state interface
export interface UserStoreState {
  user: User | null;
  isLoading: boolean;
  setUser: (user: User | null) => void;
  initUser: () => Promise<void>;
  logout: () => Promise<void>;
}

// Twitter callback parameters
export interface TwitterCallbackParams {
  code: string;
  state: string;
}

// Twitter callback response
export interface TwitterCallbackResponse {
  success: boolean;
  message?: string;
  data?: any;
}

// Auth error interface
export interface AuthError {
  message: string;
  code?: string;
  details?: any;
}
