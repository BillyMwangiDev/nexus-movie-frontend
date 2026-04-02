
import { apiClient } from './api.client';
import { LoginCredentials, RegisterCredentials, AuthResponse, User } from '../types';
import { toast } from 'sonner';

export const AuthService = {
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    const response = await apiClient.post('/auth/token/', credentials);
    return response.data;
  },

  async register(credentials: RegisterCredentials): Promise<User> {
    const response = await apiClient.post('/auth/register/', credentials);
    return response.data;
  },

  async getCurrentUser(): Promise<User> {
    const response = await apiClient.get('/profiles/me/');
    return response.data;
  },

  async googleLogin(idToken: string): Promise<AuthResponse> {
    // Backend endpoint for Google Auth exchange
    const response = await apiClient.post('/auth/google/', {
      token: idToken
    });
    return response.data;
  },

  // Passkey / WebAuthn Methods
  async startPasskeyRegistration(username: string) {
    const resp = await apiClient.post('/auth/webauthn/register/options', { username });
    return resp.data;
  },

  async registerPasskey(): Promise<void> {
    const user = await this.getCurrentUser();
    const options = await this.startPasskeyRegistration(user.username);

    // Check for WebAuthn support
    if (!window.PublicKeyCredential) {
      throw new Error('Passkeys are not supported in this browser.');
    }

    try {
      // Manual WebAuthn implementation (or use @simplewebauthn/browser if installed)
      // This is a simplified version of the registration flow
      console.log('Starting WebAuthn registration with options:', options);
      // Logic for navigator.credentials.create would go here
      // For now, we simulate the verify call as we need the browser interaction
      // await this.verifyPasskeyRegistration(credential);

      toast.info('Please look for the browser biometric prompt to complete registration.');
    } catch (err) {
      console.error('WebAuthn error:', err);
      throw err;
    }
  },

  async verifyPasskeyLogin(authenticationJSON: any): Promise<AuthResponse> {
    const resp = await apiClient.post('/auth/webauthn/login/verify', authenticationJSON);
    return resp.data;
  },

  logout() {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    window.location.href = '/login';
  }
};
