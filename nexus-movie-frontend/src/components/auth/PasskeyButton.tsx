
import { useState } from 'react';
import { startAuthentication, startRegistration } from '@simplewebauthn/browser';
import { Fingerprint, Loader2 } from 'lucide-react';
import { AuthService } from '../../services/auth.service';
import { toast } from 'sonner';
import { useNavigate } from 'react-router-dom';

interface PasskeyButtonProps {
  mode: 'login' | 'register';
  username?: string; // Required for registration, optional for login (autofill)
  className?: string;
}

export function PasskeyButton({ mode, username, className }: PasskeyButtonProps) {
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handlePasskey = async () => {
    if (mode === 'register' && !username) {
      toast.error('Username required for passkey registration');
      return;
    }

    setIsLoading(true);
    try {
      if (mode === 'register') {
        // Registration Flow
        const options = await AuthService.startPasskeyRegistration(username!);
        const registrationJSON = await startRegistration(options);
        await AuthService.verifyPasskeyRegistration(registrationJSON);
        toast.success('Passkey registered successfully!');
      } else {
        // Login Flow
        // NOTE: For a real implementations, we might need a distinct username step or use Autofill (Conditional UI)
        // Here we assume username is provided or we ask backend for options for "empty" user (discoverable credentials)
        const userToAuth = username || ""; // Backend must handle empty username for Discoverable credentials
        const options = await AuthService.startPasskeyLogin(userToAuth);
        const authJSON = await startAuthentication(options);
        const response = await AuthService.verifyPasskeyLogin(authJSON);

        // Store tokens
        localStorage.setItem('access_token', response.access);
        localStorage.setItem('refresh_token', response.refresh);
        navigate('/');
        toast.success('Welcome back!');
      }
    } catch (error: any) {
      console.error('Passkey Error:', error);
      // Graceful error handling for "Backend unavailable"
      if (error.response?.status === 404) {
        toast.error('Passkey login not supported by backend yet.');
      } else {
        toast.error(error.message || 'Passkey authentication failed');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handlePasskey}
      disabled={isLoading}
      className={`flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-bold transition-all disabled:opacity-50 ${className}`}
    >
      {isLoading ? <Loader2 size={20} className="animate-spin" /> : <Fingerprint size={20} />}
      {mode === 'register' ? 'Register Passkey' : 'Sign in with Passkey'}
    </button>
  );
}
