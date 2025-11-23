'use client';

import { useAuth } from '@dpfront/core/hooks';
import { Button, Input, Label } from '@dpfront/ui';
import { ArrowLeft, Chrome, Mail, X } from 'lucide-react';

import { useEffect, useRef, useState } from 'react';

import Image from 'next/image';

import { useUserStore } from '@/hooks/useUserStore';

import { LoginModalProps, LoginStep } from '../../types';

export function LoginModal({ open, setOpen, setIsWalletConnecting }: LoginModalProps) {
  const { sendEmailOtp, isSendingEmailOtp, verifyEmailOtp, isVerifyingEmailOtp, isGoogleInit } =
    useAuth();
  const { initUser } = useUserStore();
  const [step, setStep] = useState<LoginStep>('email');
  const [email, setEmail] = useState('');
  const [code, setCode] = useState(['', '', '', '', '', '']);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const inputRefs = [
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
  ];
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    if (!open) {
      setStep('email');
      setEmail('');
      setCode(['', '', '', '', '', '']);
      setError(null);
      setIsLoading(false);
    }
  }, [open]);

  const handleGoogleLogin = async () => {
    setIsLoading(true);
    setError(null);
    try {
      window.location.href =
        '/api/auth/google/init?redirect=' +
        encodeURIComponent(window.location.origin + '/auth/google');
    } catch (e) {
      setError('Google login error');
    } finally {
      setIsLoading(false);
    }
  };

  const handleXLogin = async () => {
    setIsLoading(true);
    setError(null);
    try {
      window.location.href =
        '/api/v2/auth/twitter/init?callback_url=' +
        encodeURIComponent(window.location.origin + '/twitter-callback');
    } catch (e) {
      setError('X login error');
    } finally {
      setIsLoading(false);
    }
  };

  const handleEmailSubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setIsLoading(true);
    setError(null);

    await sendEmailOtp(
      { email },
      {
        onSuccess: () => {
          setIsLoading(false);
          setStep('code');
        },
        onError: (err: any) => {
          setIsLoading(false);
          setError(err?.error || 'Error sending code');
        },
      }
    );
  };

  const handleCodeChange = (index: number, value: string) => {
    if (!/^[0-9]*$/.test(value)) return;
    const newCode = [...code];
    newCode[index] = value;
    setCode(newCode);
    if (value && index < 5) {
      inputRefs[index + 1]?.current?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !code[index] && index > 0) {
      inputRefs[index - 1]?.current?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData('text').slice(0, 6).split('');
    const newCode = [...code];
    pasted.forEach((char, idx) => {
      if (/^[0-9]$/.test(char) && idx < 6) newCode[idx] = char;
    });
    setCode(newCode);
    const nextEmpty = newCode.findIndex(c => !c);
    const focusIdx = nextEmpty === -1 ? 5 : nextEmpty;
    inputRefs[focusIdx]?.current?.focus();
  };

  const handleCodeSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    const token = sessionStorage.getItem('emailToken');
    try {
      if (!token) throw new Error('Token not found');
      await verifyEmailOtp({ token, code: code.join('') });
      await initUser();
      setIsSuccess(true);
      setOpen?.(false);
    } catch (err: any) {
      setError(err?.error || 'Invalid code');
    } finally {
      setIsLoading(false);
    }
  };

  const handleBackToEmail = () => {
    setStep('email');
    setCode(['', '', '', '', '', '']);
    setError(null);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-2xl">
      <div className="relative w-[95vw] max-w-md mx-auto bg-neutral-900 border border-neutral-800 rounded-2xl shadow-2xl p-4 sm:p-8 flex flex-col items-center space-y-6 sm:space-y-8 overflow-y-auto max-h-[95vh]">
        {/* Header */}
        <div className="flex flex-col items-center space-y-2 w-full">
          <Button
            onClick={() => setOpen?.(false)}
            className="absolute top-4 right-4 z-10"
            variant="ghost"
          >
            <X className="w-6 h-6" />
          </Button>
          <h2 className="text-white text-lg sm:text-xl font-semibold tracking-tight">
            {step === 'email' ? 'Welcome' : 'Enter code'}
          </h2>
          <p className="text-gray-300 text-sm sm:text-base text-center">
            {step === 'email' ? '' : `We sent a verification code to ${email}`}
          </p>
        </div>
        {error && <div className="text-red-400 text-xs sm:text-sm w-full text-center">{error}</div>}
        {step === 'email' ? (
          <>
            <Button
              onClick={handleXLogin}
              disabled={isLoading || isGoogleInit}
              className="w-full h-11 sm:h-12 bg-neutral-800 hover:bg-neutral-700 text-white border-2 border-neutral-700 hover:border-neutral-600 rounded-xl transition-all duration-300 ease-in-out shadow-lg shadow-black/30 hover:shadow-xl hover:shadow-black/40 font-semibold hover:scale-[1.01] active:scale-[0.99] focus:ring-2 focus:ring-purple-500/40 focus:ring-offset-0 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:shadow-lg cursor-pointer text-base sm:text-lg"
            >
              <Image
                src="/x.svg"
                alt="x"
                width={20}
                height={20}
                className="w-5 h-5 mr-3 text-white invert"
              />
              {isLoading || isGoogleInit ? 'Connecting...' : 'Connect with X'}
            </Button>

            <Button
              onClick={handleGoogleLogin}
              disabled={isLoading || isGoogleInit}
              className="w-full h-11 sm:h-12 bg-neutral-800 hover:bg-neutral-700 text-white border-2 border-neutral-700 hover:border-neutral-600 rounded-xl transition-all duration-300 ease-in-out shadow-lg shadow-black/30 hover:shadow-xl hover:shadow-black/40 font-semibold hover:scale-[1.01] active:scale-[0.99] focus:ring-2 focus:ring-purple-500/40 focus:ring-offset-0 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:shadow-lg cursor-pointer text-base sm:text-lg"
            >
              <Image src="/google.svg" alt="google" width={20} height={20} className="w-5 h-5 mr-3" />

              {isLoading || isGoogleInit ? 'Login...' : 'Login with Google'}
            </Button>

            <div className="flex items-center space-x-2 sm:space-x-4 w-full">
              <hr className="flex-1 border-neutral-700" />
              <span className="text-xs sm:text-sm text-gray-400 font-medium">or</span>
              <hr className="flex-1 border-neutral-700" />
            </div>
            {/* Email Form */}
            <form onSubmit={handleEmailSubmit} className="space-y-4 sm:space-y-6 w-full">
              <div className="space-y-2 sm:space-y-3">
                <Label htmlFor="email" className="text-xs sm:text-sm font-medium text-gray-200">
                  Email
                </Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="your@email.com"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    className="pl-10 h-11 sm:h-12 bg-neutral-800 border-2 border-neutral-700 text-white rounded-xl transition-all duration-200 ease-in-out focus:bg-neutral-700 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/40 focus:ring-offset-0 placeholder:text-gray-500 hover:bg-neutral-700 hover:border-neutral-600 text-base sm:text-lg"
                    required
                  />
                </div>
              </div>
              <Button
                type="submit"
                disabled={isLoading || isSendingEmailOtp}
                className="w-full h-11 sm:h-12 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-semibold rounded-xl transition-all duration-300 ease-in-out shadow-lg shadow-purple-500/25 hover:shadow-xl hover:shadow-purple-500/40 hover:scale-[1.01] active:scale-[0.99] focus:ring-2 focus:ring-purple-500/40 focus:ring-offset-0 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:shadow-lg text-base sm:text-lg"
              >
                {isLoading || isSendingEmailOtp ? 'Sending...' : 'Send Code'}
              </Button>
            </form>
          </>
        ) : (
          <>
            {/* Back Button */}
            <Button
              onClick={handleBackToEmail}
              className="absolute top-4 left-4 z-10"
              variant="ghost"
            >
              <ArrowLeft className="w-6 h-6" />
            </Button>
            {/* Code Form */}
            <form onSubmit={handleCodeSubmit} className="space-y-4 sm:space-y-6 w-full">
              <div className="space-y-2 sm:space-y-3">
                <Label className="text-xs sm:text-sm font-medium text-gray-200">
                  Verification Code
                </Label>
                <div className="flex justify-center space-x-2 sm:space-x-3">
                  {code.map((digit, index) => (
                    <Input
                      key={index}
                      ref={inputRefs[index]}
                      type="text"
                      inputMode="numeric"
                      maxLength={1}
                      value={digit}
                      onChange={e => handleCodeChange(index, e.target.value)}
                      onKeyDown={e => handleKeyDown(index, e)}
                      onPaste={handlePaste}
                      className="w-10 h-10 sm:w-12 sm:h-12 text-center bg-neutral-800 border-2 border-neutral-700 text-white rounded-xl transition-all duration-200 ease-in-out focus:bg-neutral-700 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/40 focus:ring-offset-0 hover:bg-neutral-700 hover:border-neutral-600 text-lg sm:text-xl font-semibold"
                    />
                  ))}
                </div>
              </div>
              <Button
                type="submit"
                disabled={isLoading || isVerifyingEmailOtp || code.some(c => !c)}
                className="w-full h-11 sm:h-12 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-semibold rounded-xl transition-all duration-300 ease-in-out shadow-lg shadow-purple-500/25 hover:shadow-xl hover:shadow-purple-500/40 hover:scale-[1.01] active:scale-[0.99] focus:ring-2 focus:ring-purple-500/40 focus:ring-offset-0 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:shadow-lg text-base sm:text-lg"
              >
                {isLoading || isVerifyingEmailOtp ? 'Verifying...' : 'Verify Code'}
              </Button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
