import { useAuthDeprecated } from '@dpfront/core/hooks';
import {
	Button,
	Dialog,
	DialogContent,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
	Input,
	InputOTP,
	InputOTPGroup,
	InputOTPSlot,
} from '@dpfront/ui-system/components';
import { Loader2 } from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';
import { toast } from 'sonner';
import { useUserStore } from '@/hooks';

type TAuthSteps = 'Email' | 'Code Verification';
const EmailStep = 'Email';
const CodeVerificationStep = 'Code Verification';

export const AuthModal = () => {
	const { sendEmailOtp, isSendingEmailOtp, verifyEmailOtp, isVerifyingEmailOtp } = useAuthDeprecated();
	const { initUser } = useUserStore();

	const [isOpen, setIsOpen] = useState(false);
	const [emailValue, setEmailValue] = useState('');
	const [currentStep, setCurrentStep] = useState<TAuthSteps>(EmailStep);
	const [otpValue, setOtpValue] = useState('');

	const isVerifyDisabled = otpValue.length !== 6 || isVerifyingEmailOtp;
	const isContinueDisabled = emailValue.trim().length === 0 || isSendingEmailOtp;

	const handleChangeEmail = (e: React.ChangeEvent<HTMLInputElement>) => {
		setEmailValue(e.target.value);
	};

	const handleChangeStep = (step: TAuthSteps) => {
		setCurrentStep(step);
	};

	const handleOpenChange = (open: boolean) => {
		setIsOpen(open);

		if (!open) {
			setEmailValue('');
			setOtpValue('');
			setCurrentStep(EmailStep);
		}
	};

	const handleGoogleLogin = async () => {
		window.location.href =
			'/api/auth/google/init?redirect=' + encodeURIComponent(window.location.origin + '/auth/google');
	};

	const handleRequestOtp = async () => {
		await sendEmailOtp({ email: emailValue });

		handleChangeStepToCodeVerification();
	};

	const handleChangeStepToCodeVerification = () => {
		handleChangeStep(CodeVerificationStep);
	};

	const handleChangeStepToEmail = () => {
		handleChangeStep(EmailStep);
	};

	const handleVerifyCode = async () => {
		await verifyEmailOtp({ token: sessionStorage.getItem('emailToken') || '', code: otpValue });
		await initUser();

		toast.success('Email verified successfully!');
		handleOpenChange(false);
	};

	const handleChangeOtpValue = (value: string) => {
		setOtpValue(value);
	};

	return (
		<Dialog
			open={isOpen}
			onOpenChange={handleOpenChange}
		>
			<DialogTrigger asChild>
				<Button
					variant='default'
					size='xl'
				>
					Login
				</Button>
			</DialogTrigger>

			<DialogContent className='rounded-2xl !max-w-[420px] w-full px-5 py-8'>
				<DialogHeader className='mb-6'>
					<DialogTitle className='text-4xl text-center'>
						{currentStep === EmailStep ? 'Login' : 'Verify Code'}
					</DialogTitle>
				</DialogHeader>

				{currentStep === EmailStep ? (
					<>
						<Input
							type='email'
							placeholder='Email'
							className='mb-4 rounded-full h-12'
							value={emailValue}
							onChange={handleChangeEmail}
						/>
						<Button
							variant='secondary'
							size='xl'
							onClick={handleRequestOtp}
							disabled={isContinueDisabled}
						>
							{isSendingEmailOtp ? <Loader2 className='w-8 h-8 animate-spin' /> : <>Continue</>}
						</Button>
						<div className='flex items-center gap-4'>
							<div className='flex-1 border-t border-gray-200' />
							<span className='text-sm text-gray-500'>or</span>
							<div className='flex-1 border-t border-gray-200' />
						</div>
						<Button
							variant='outline'
							onClick={handleGoogleLogin}
							size='xl'
						>
							<Image
								src='/gmail.svg'
								alt='Google'
								width={20}
								height={20}
							/>
							Google
						</Button>
					</>
				) : (
					<>
						<div className='flex flex-col items-center mb-4'>
							<InputOTP
								maxLength={6}
								value={otpValue}
								onChange={handleChangeOtpValue}
							>
								<InputOTPGroup className='gap-3'>
									<InputOTPSlot
										index={0}
										className='w-12 h-12 text-xl border border-input rounded-lg first:rounded-lg first:border'
									/>
									<InputOTPSlot
										index={1}
										className='w-12 h-12 text-xl border border-input rounded-lg'
									/>
									<InputOTPSlot
										index={2}
										className='w-12 h-12 text-xl border border-input rounded-lg'
									/>
									<InputOTPSlot
										index={3}
										className='w-12 h-12 text-xl border border-input rounded-lg'
									/>
									<InputOTPSlot
										index={4}
										className='w-12 h-12 text-xl border border-input rounded-lg'
									/>
									<InputOTPSlot
										index={5}
										className='w-12 h-12 text-xl border border-input rounded-lg last:rounded-lg last:border'
									/>
								</InputOTPGroup>
							</InputOTP>
						</div>
						<Button
							size='xl'
							onClick={handleVerifyCode}
							disabled={isVerifyDisabled}
						>
							{isVerifyingEmailOtp ? <Loader2 className='w-8 h-8 animate-spin' /> : <>Verify Code</>}
						</Button>
						<Button
							variant={'secondary'}
							size='xl'
							onClick={handleChangeStepToEmail}
						>
							Back to Email
						</Button>
					</>
				)}
			</DialogContent>
		</Dialog>
	);
};
