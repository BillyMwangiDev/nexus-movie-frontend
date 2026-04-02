import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { UserService } from '../services/user.service';
import { Save, User, Lock, Camera, Mail, Shield, Plus, Fingerprint } from 'lucide-react';
import { AuthService } from '../services/auth.service';
import { motion } from 'framer-motion';
import { toast } from 'sonner';

export function Settings() {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const [activeTab, setActiveTab] = useState<'profile' | 'password' | 'security'>('profile');

  // Profile State
  const [bio, setBio] = useState(user?.bio || '');
  const [avatarUrl, setAvatarUrl] = useState(user?.avatar_url || '');

  useEffect(() => {
    if (user) {
      setBio(user.bio || '');
      setAvatarUrl(user.avatar_url || '');
    }
  }, [user]);

  const updateProfileMutation = useMutation({
    mutationFn: (data: any) => UserService.updateProfile(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['user'] });
      toast.success('Profile updated successfully!');
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.detail || 'Failed to update profile');
    }
  });

  const handleProfileSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfileMutation.mutate({ bio, avatar_url: avatarUrl });
  };

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.info('Password change is coming soon! Check back in the next update.');
  };

  return (
    <div className="max-w-[1440px] mx-auto px-6 md:px-12 pt-32 pb-16">
      <h1 className="text-4xl font-black text-white mb-12">Account Settings</h1>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Sidebar Navigation */}
        <div className="space-y-2">
          <button
            onClick={() => setActiveTab('profile')}
            className={`w-full flex items-center gap-3 px-6 py-4 rounded-xl text-left font-bold transition-all ${activeTab === 'profile' ? 'bg-nexus-green text-black' : 'bg-zinc-900/50 text-zinc-500 hover:text-white hover:bg-zinc-800'}`}
          >
            <User size={18} />
            Profile
          </button>
          <button
            onClick={() => setActiveTab('password')}
            className={`w-full flex items-center gap-3 px-6 py-4 rounded-xl text-left font-bold transition-all ${activeTab === 'password' ? 'bg-nexus-green text-black' : 'bg-zinc-900/50 text-zinc-500 hover:text-white hover:bg-zinc-800'}`}
          >
            <Lock size={18} />
            Password
          </button>
          <button
            onClick={() => setActiveTab('security')}
            className={`w-full flex items-center gap-3 px-6 py-4 rounded-xl text-left font-bold transition-all ${activeTab === 'security' ? 'bg-nexus-green text-black' : 'bg-zinc-900/50 text-zinc-500 hover:text-white hover:bg-zinc-800'}`}
          >
            <Shield size={18} />
            Security
          </button>
        </div>

        {/* Content Area */}
        <div className="md:col-span-3">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.2 }}
            className="bg-zinc-900/50 border border-white/5 rounded-3xl p-8"
          >
            {activeTab === 'profile' && (
              <form onSubmit={handleProfileSubmit} className="space-y-8">
                {/* ... existing profile form content ... */}
                <div className="flex flex-col md:flex-row gap-8 items-start">
                  <div className="relative group cursor-pointer">
                    <div className="w-32 h-32 rounded-3xl bg-zinc-800 overflow-hidden border-2 border-white/10">
                      <img src={avatarUrl || `https://ui-avatars.com/api/?name=${user?.username}&background=random`} className="w-full h-full object-cover" alt="Avatar" />
                    </div>
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity rounded-3xl">
                      <Camera className="text-white" size={24} />
                    </div>
                  </div>

                  <div className="flex-1 space-y-6 w-full">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Username</label>
                        <input
                          type="text"
                          value={user?.username || ''}
                          disabled
                          className="w-full bg-zinc-800/30 border border-white/5 rounded-xl px-4 py-3 text-zinc-500 cursor-not-allowed"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Email</label>
                        <div className="relative">
                          <input
                            type="email"
                            value={user?.email || ''}
                            disabled
                            className="w-full bg-zinc-800/30 border border-white/5 rounded-xl px-4 py-3 text-zinc-500 cursor-not-allowed"
                          />
                          <Mail size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-600" />
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Bio</label>
                      <textarea
                        value={bio}
                        onChange={(e) => setBio(e.target.value)}
                        rows={4}
                        placeholder="Tell us about your movie taste..."
                        className="w-full bg-zinc-800/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-nexus-green/50 resize-none"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Avatar URL</label>
                      <input
                        type="text"
                        value={avatarUrl}
                        onChange={(e) => setAvatarUrl(e.target.value)}
                        placeholder="https://images.unsplash.com/..."
                        className="w-full bg-zinc-800/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-nexus-green/50"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex justify-end pt-6 border-t border-white/5">
                  <button
                    type="submit"
                    disabled={updateProfileMutation.isPending}
                    className="flex items-center gap-2 px-8 py-3 bg-nexus-green text-black font-black rounded-xl hover:scale-105 transition-transform disabled:opacity-50"
                  >
                    <Save size={18} />
                    {updateProfileMutation.isPending ? 'Saving...' : 'Save Changes'}
                  </button>
                </div>
              </form>
            )}

            {activeTab === 'password' && (
              <div className="space-y-6 max-w-xl">
                <div className="p-8 border border-white/5 bg-zinc-800/20 rounded-2xl text-center space-y-4">
                  <div className="w-16 h-16 bg-nexus-green/10 text-nexus-green rounded-full flex items-center justify-center mx-auto">
                    <Lock size={32} />
                  </div>
                  <h3 className="text-xl font-bold text-white">Password Security</h3>
                  <p className="text-zinc-500">
                    Password management is currently being migrated to our new security layer.
                    This feature will be available in the upcoming Nexus production release.
                  </p>
                  <button
                    onClick={handlePasswordSubmit}
                    className="px-8 py-3 bg-white text-black font-black rounded-xl hover:bg-nexus-green transition-colors"
                  >
                    Notify Me
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'security' && (
              <div className="space-y-8">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-2">Passwordless Security</h3>
                    <p className="text-zinc-500">Register biometrics or hardware keys for instant login.</p>
                  </div>
                  <div className="p-3 bg-nexus-green/10 rounded-2xl">
                    <Shield className="text-nexus-green" size={24} />
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="p-6 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-between group hover:border-nexus-green/30 transition-all">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-zinc-800 rounded-xl flex items-center justify-center text-zinc-400 group-hover:text-nexus-green transition-colors">
                        <Fingerprint size={24} />
                      </div>
                      <div>
                        <p className="text-white font-bold">Passkeys</p>
                        <p className="text-xs text-zinc-500">Fast, secure, and password-free login.</p>
                      </div>
                    </div>
                    <button
                      onClick={async () => {
                        try {
                          await AuthService.registerPasskey();
                          toast.success('Passkey registered successfully!');
                        } catch (err: any) {
                          toast.error(err.message || 'Passkey registration failed');
                        }
                      }}
                      className="flex items-center gap-2 px-6 py-2 bg-nexus-green/20 text-nexus-green rounded-lg font-bold text-sm hover:bg-nexus-green hover:text-black transition-all"
                    >
                      <Plus size={16} />
                      Register New Key
                    </button>
                  </div>

                  <div className="p-4 bg-zinc-800/30 rounded-xl border border-white/5 flex items-start gap-3">
                    <Shield size={16} className="text-nexus-green mt-0.5" />
                    <p className="text-[10px] text-zinc-400 leading-relaxed uppercase tracking-wider font-bold">
                      Note: Your fingerprint or face data never leaves your device and is not stored on our servers.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
