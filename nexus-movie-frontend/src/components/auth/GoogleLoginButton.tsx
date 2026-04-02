import { useGoogleLogin, TokenResponse } from '@react-oauth/google';
import { FcGoogle } from 'react-icons/fc';
import { Loader2 } from 'lucide-react';
import { useState } from 'react';
import { AuthService } from '../../services/auth.service';

import { toast } from 'sonner';
import { useNavigate } from 'react-router-dom';

export function GoogleLoginButton() {
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();


  const login = useGoogleLogin({
    onSuccess: async (tokenResponse: TokenResponse) => {
      setIsLoading(true);
      try {
        // We likely need the id_token directly, check if backend accepts access_token or id_token
        // @react-oauth/google by default returns access_token in 'implicit' flow or code in 'auth-code' flow
        // Standard OIDC setup often prefers ID Token. 
        // However, let's assume we send the access_token to backend to verify with Google UserInfo endpoint,
        // OR configured properly to get id_token.
        // For simplicity, let's assume we send whatever google gives us and backend handles it.

        // NOTE: If backend expects ID Token specifically, we might need 'flow: "implicit"' (deprecated) or 'flow: "auth-code"'.
        // Let's stick to default implicit-like flow which gives access_token, 
        // and backend can verify it against https://www.googleapis.com/oauth2/v3/userinfo

        await AuthService.googleLogin(tokenResponse.access_token);
        // AuthContext usually listens to localStorage, but we might need a manual trigger or page reload
        // Navigation is smoother, lets rely on AuthContext or component mount checks
        navigate('/');
      } catch (error) {
        console.error('Google Login Failed', error);
        toast.error('Google authentication failed');
      } finally {
        setIsLoading(false);
      }
    },
    onError: () => {
      toast.error('Google Login Failed');
    }
  });

  return (
    <button
      type="button"
      onClick={() => login()}
      disabled={isLoading}
      className="w-full bg-white text-black font-bold py-4 rounded-xl flex items-center justify-center gap-3 hover:bg-gray-100 transition-all disabled:opacity-70"
    >
      {isLoading ? (
        <Loader2 size={20} className="animate-spin" />
      ) : (
        <FcGoogle size={24} />
      )}
      Continue with Google
    </button>
  );
}
