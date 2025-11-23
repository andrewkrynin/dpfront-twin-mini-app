import { authService } from '@dpfront/core/services';
import { queryClient } from '@dpfront/core/web3';
import { useMutation } from '@tanstack/react-query';
import { toast } from 'sonner';

export const useAuthDeprecated = () => {
	const emailOtpSendMutation = useMutation({
		mutationFn: (params: { email: string }) => authService.emailOtpSend(params),
		onSuccess: (response) => {
			sessionStorage.setItem('emailToken', response.token);
		},
		onError: (error: any) => {
			toast(error.error || 'An error occurred while sending the OTP. Please try again.');
		},
	});

	/**
	 * Email OTP verify
	 */
	const emailOtpVerifyMutation = useMutation({
		mutationFn: (params: { token: string; code: string }) => authService.emailOtpVerify(params),
		onSuccess: (response) => {
			queryClient.invalidateQueries({ queryKey: ['user'] });

			return response;
		},
		onError: (error: any) => {
			toast(error.error || 'An error occurred while verifying the OTP. Please try again.');
		},
	});

	const googleInitMutation = useMutation({
		mutationFn: (redirect: string) => authService.googleInit({ redirect }),
		onError: (error: any) => {
			toast(error.error || 'An error occurred while initializing Google authentication. Please try again.');
		},
	});

	const xInitMutation = useMutation({
		mutationFn: (callbackUrl?: string) => authService.xInit(callbackUrl),
		onError: (error: any) => {
			toast(error.error || 'X login error');
		},
	});

	return {
		sendEmailOtp: emailOtpSendMutation.mutate,
		isSendingEmailOtp: emailOtpSendMutation.isPending,
		verifyEmailOtp: emailOtpVerifyMutation.mutateAsync,
		isVerifyingEmailOtp: emailOtpVerifyMutation.isPending,
		googleInit: googleInitMutation.mutate,
		isGoogleInit: googleInitMutation.isPending,

		xInit: xInitMutation.mutate,
		isXInit: xInitMutation.isPending,
	};
};
