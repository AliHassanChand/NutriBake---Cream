import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useAuth } from '@/context/AuthContext';
import { useNavigate, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Beaker, Lock, Mail, User, ArrowRight, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  
  const { login, signup, isLoading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  
  const from = (location.state as any)?.from?.pathname || '/';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(false);

    try {
      if (isLogin) {
        await login(email, password);
        setSuccess(true);
        setTimeout(() => navigate(from, { replace: true }), 1000);
      } else {
        if (password !== confirmPassword) {
          throw new Error('Verification passwords do not match.');
        }
        await signup(email, password, name);
        setSuccess(true);
        setTimeout(() => navigate(from, { replace: true }), 1000);
      }
    } catch (err: any) {
      setError(err.message || 'An unexpected failure occurred during clinical authentication.');
    }
  };

  return (
    <div className="min-h-screen pt-20 pb-12 flex flex-col items-center justify-center px-4 bg-brand-50/30">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-10 space-y-4">
          <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-900 text-brand-50 shadow-premium">
            <Beaker className="h-8 w-8" />
          </div>
          <div className="space-y-1">
            <h1 className="text-3xl font-serif font-bold text-brand-900 tracking-tight">Clinical Portal</h1>
            <p className="text-brand-500 font-medium">Authentication required for therapeutic access</p>
          </div>
        </div>

        <Tabs defaultValue="login" className="w-full" onValueChange={(v) => setIsLogin(v === 'login')}>
          <TabsList className="grid w-full grid-cols-2 h-14 bg-white/50 backdrop-blur-md rounded-2xl p-1 mb-6 border border-brand-100 shadow-soft">
            <TabsTrigger 
              value="login" 
              className="rounded-xl font-bold text-sm data-[state=active]:bg-brand-900 data-[state=active]:text-brand-50 transition-all"
            >
              Laboratory Access
            </TabsTrigger>
            <TabsTrigger 
              value="signup" 
              className="rounded-xl font-bold text-sm data-[state=active]:bg-brand-900 data-[state=active]:text-brand-50 transition-all"
            >
              New Registration
            </TabsTrigger>
          </TabsList>

          <Card className="border-none shadow-premium rounded-[2.5rem] bg-white overflow-hidden">
            <CardHeader className="pt-10 px-8">
              <CardTitle className="text-2xl font-serif font-bold text-brand-900">
                {isLogin ? 'Access System' : 'Create Profile'}
              </CardTitle>
              <CardDescription className="text-brand-500 font-medium pt-2">
                {isLogin 
                  ? 'Enter your clinical credentials to proceed with your session.' 
                  : 'Register your details to join our precision baking network.'}
              </CardDescription>
            </CardHeader>
            <CardContent className="px-8 pt-6 pb-10">
              <form onSubmit={handleSubmit} className="space-y-6">
                <AnimatePresence mode="wait">
                  {error && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="bg-red-50 border border-red-100 p-4 rounded-2xl flex items-start gap-3 text-red-900"
                    >
                      <AlertCircle className="h-5 w-5 shrink-0" />
                      <p className="text-sm font-medium">{error}</p>
                    </motion.div>
                  )}
                  {success && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="bg-emerald-50 border border-emerald-100 p-4 rounded-2xl flex items-start gap-3 text-emerald-900"
                    >
                      <CheckCircle2 className="h-5 w-5 shrink-0" />
                      <p className="text-sm font-medium">Authentication successful. Redirecting to laboratory...</p>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="space-y-5">
                  {!isLogin && (
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-brand-900 font-bold text-sm ml-1 select-none">Full Name</Label>
                      <div className="relative">
                        <User className="absolute left-4 top-3 h-5 w-5 text-brand-300" />
                        <Input
                          id="name"
                          type="text"
                          placeholder="Dr. Julian Baker"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className="h-12 pl-12 rounded-xl border-brand-100 bg-brand-50/30 focus-visible:ring-brand-900 focus-visible:border-brand-900 transition-all font-medium"
                        />
                      </div>
                    </div>
                  )}

                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-brand-900 font-bold text-sm ml-1 select-none">Laboratory Email</Label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-3 h-5 w-5 text-brand-300" />
                      <Input
                        id="email"
                        type="email"
                        placeholder="j.baker@lab.nutribake.io"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="h-12 pl-12 rounded-xl border-brand-100 bg-brand-50/30 focus-visible:ring-brand-900 focus-visible:border-brand-900 transition-all font-medium"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="password" className="text-brand-900 font-bold text-sm ml-1 select-none">Access Key</Label>
                    <div className="relative">
                      <Lock className="absolute left-4 top-3 h-5 w-5 text-brand-300" />
                      <Input
                        id="password"
                        type="password"
                        placeholder="••••••••"
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="h-12 pl-12 rounded-xl border-brand-100 bg-brand-50/30 focus-visible:ring-brand-900 focus-visible:border-brand-900 transition-all font-medium"
                      />
                    </div>
                  </div>

                  {!isLogin && (
                    <div className="space-y-2">
                      <Label htmlFor="confirmPassword" className="text-brand-900 font-bold text-sm ml-1 select-none">Confirm Access Key</Label>
                      <div className="relative">
                        <Lock className="absolute left-4 top-3 h-5 w-5 text-brand-300" />
                        <Input
                          id="confirmPassword"
                          type="password"
                          placeholder="••••••••"
                          required
                          value={confirmPassword}
                          onChange={(e) => setConfirmPassword(e.target.value)}
                          className="h-12 pl-12 rounded-xl border-brand-100 bg-brand-50/30 focus-visible:ring-brand-900 focus-visible:border-brand-900 transition-all font-medium"
                        />
                      </div>
                    </div>
                  )}
                </div>

                <div className="pt-4 flex flex-col gap-4">
                  <Button 
                    type="submit" 
                    disabled={isLoading || success}
                    className="h-14 w-full bg-brand-900 hover:bg-brand-800 text-brand-50 rounded-2xl font-bold text-lg shadow-premium transition-all active:scale-[0.98] disabled:opacity-70"
                  >
                    {isLoading ? (
                      <Loader2 className="h-5 w-5 animate-spin" />
                    ) : (
                      <>
                        {isLogin ? 'Initiate Session' : 'Finalize Registration'}
                        <ArrowRight className="ml-2 h-5 w-5" />
                      </>
                    )}
                  </Button>
                  
                  {isLogin && (
                    <button type="button" className="text-xs font-bold text-brand-400 uppercase tracking-widest hover:text-brand-900 transition-colors">
                      Forgot Access Key?
                    </button>
                  )}
                </div>
              </form>
            </CardContent>
            <CardFooter className="bg-brand-50/50 px-8 py-6 border-t border-brand-100 flex flex-col gap-2">
               <p className="text-[10px] text-center text-brand-400 font-bold uppercase tracking-widest px-4">
                All authentications are encrypted according to clinical food safety protocols.
              </p>
            </CardFooter>
          </Card>
        </Tabs>
      </motion.div>
    </div>
  );
}
