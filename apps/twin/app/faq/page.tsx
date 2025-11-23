import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
	Badge,
	Card,
	CardContent,
} from '@dpfront/ui-system/components';
import { Database, DollarSign, Settings, Shield, Target, UserPlus, Users, Zap } from 'lucide-react';

import Link from 'next/link';

export default function FAQPage() {
	return (
		<div className='min-h-screen bg-gradient-to-br from-slate-50 to-slate-100'>
			<div className='container mx-auto px-4 py-12 max-w-4xl'>
				{/* Header */}
				<div className='text-center mb-12'>
					<h1 className='text-4xl font-bold text-slate-900 mb-4'>Frequently Asked Questions</h1>
					<p className='text-xl text-slate-600 max-w-2xl mx-auto'>
						Everything you need to know about AI Twins and Doppelgangers
					</p>
				</div>

				{/* FAQ Accordion */}
				<Card className='shadow-lg border-0 bg-white/80 backdrop-blur-sm'>
					<CardContent className='p-6'>
						<Accordion
							type='single'
							collapsible
							className='w-full space-y-4'
						>
							{/* Question 1 */}
							<AccordionItem
								value='item-1'
								className='border rounded-lg px-4'
							>
								<AccordionTrigger className='text-left hover:no-underline'>
									<div className='flex items-center gap-3'>
										<Users className='h-5 w-5 text-blue-600' />
										<span className='font-semibold'>What's the difference between a "Twin" and a "Doppelganger"?</span>
									</div>
								</AccordionTrigger>
								<AccordionContent className='pt-4 pb-2'>
									<div className='space-y-4'>
										<div className='bg-blue-50 p-4 rounded-lg border-l-4 border-blue-400'>
											<div className='flex items-center gap-2 mb-2'>
												<Badge
													variant='secondary'
													className='bg-blue-100 text-blue-800'
												>
													Twins
												</Badge>
												<span className='text-sm text-green-600 font-medium'>Free</span>
											</div>
											<p className='text-slate-700'>
												Twins are free, lightweight AI personas trained on limited public data like basic profile info
												and a few recent posts. They offer a quick way to chat with an AI version of someone.
											</p>
										</div>

										<div className='bg-purple-50 p-4 rounded-lg border-l-4 border-purple-400'>
											<div className='flex items-center gap-2 mb-2'>
												<Badge
													variant='secondary'
													className='bg-purple-100 text-purple-800'
												>
													Doppelgangers
												</Badge>
												<span className='text-sm text-orange-600 font-medium'>Premium</span>
											</div>
											<p className='text-slate-700'>
												Doppelgangers are full-featured, deeply personalized AI replicas. They're trained on
												significantly more public content, including historical posts, replies, and long-form
												interactions—delivering more accurate, nuanced conversations.
											</p>
										</div>

										<div className='bg-green-50 p-3 rounded-lg'>
											<p className='text-slate-700 text-sm'>
												<strong>💡 Pro Tip:</strong> You can upgrade any Twin to a full Doppelganger at any time by
												purchasing a training upgrade.
											</p>
										</div>
									</div>
								</AccordionContent>
							</AccordionItem>

							{/* Question 2 */}
							<AccordionItem
								value='item-2'
								className='border rounded-lg px-4'
							>
								<AccordionTrigger className='text-left hover:no-underline'>
									<div className='flex items-center gap-3'>
										<UserPlus className='h-5 w-5 text-green-600' />
										<span className='font-semibold'>How do I create or upgrade one?</span>
									</div>
								</AccordionTrigger>
								<AccordionContent className='pt-4 pb-2'>
									<div className='space-y-3'>
										<div className='flex items-start gap-3'>
											<div className='bg-blue-100 text-blue-800 rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold'>
												1
											</div>
											<p className='text-slate-700'>Search for a public profile using their @handle.</p>
										</div>
										<div className='flex items-start gap-3'>
											<div className='bg-blue-100 text-blue-800 rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold'>
												2
											</div>
											<p className='text-slate-700'>If a Twin exists, you can chat with it immediately.</p>
										</div>
										<div className='flex items-start gap-3'>
											<div className='bg-blue-100 text-blue-800 rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold'>
												3
											</div>
											<p className='text-slate-700'>
												Want a smarter version? Click "Upgrade to Doppelganger" to train a deeper model using extended
												data.
											</p>
										</div>
									</div>
								</AccordionContent>
							</AccordionItem>

							{/* Question 3 */}
							<AccordionItem
								value='item-3'
								className='border rounded-lg px-4'
							>
								<AccordionTrigger className='text-left hover:no-underline'>
									<div className='flex items-center gap-3'>
										<Database className='h-5 w-5 text-orange-600' />
										<span className='font-semibold'>What data is used to train Twins and Doppelgangers?</span>
									</div>
								</AccordionTrigger>
								<AccordionContent className='pt-4 pb-2'>
									<div className='space-y-4'>
										<div className='grid md:grid-cols-2 gap-4'>
											<div className='bg-blue-50 p-4 rounded-lg'>
												<h4 className='font-semibold text-blue-800 mb-2'>Twins</h4>
												<p className='text-slate-700 text-sm'>use limited public data (basic posts, bios, captions).</p>
											</div>
											<div className='bg-purple-50 p-4 rounded-lg'>
												<h4 className='font-semibold text-purple-800 mb-2'>Doppelgangers</h4>
												<p className='text-slate-700 text-sm'>
													are trained on a much broader dataset — historical posts, public replies, threads, and more.
												</p>
											</div>
										</div>
										<div className='bg-green-50 p-4 rounded-lg border border-green-200'>
											<div className='flex items-center gap-2 mb-2'>
												<Shield className='h-4 w-4 text-green-600' />
												<span className='font-semibold text-green-800'>Privacy Guarantee</span>
											</div>
											<p className='text-slate-700 text-sm'>
												We never access private content or messages. All training is strictly based on publicly
												available data only.
											</p>
										</div>
									</div>
								</AccordionContent>
							</AccordionItem>

							{/* Question 4 */}
							<AccordionItem
								value='item-4'
								className='border rounded-lg px-4'
							>
								<AccordionTrigger className='text-left hover:no-underline'>
									<div className='flex items-center gap-3'>
										<Settings className='h-5 w-5 text-indigo-600' />
										<span className='font-semibold'>Can I create a Doppelganger of myself?</span>
									</div>
								</AccordionTrigger>
								<AccordionContent className='pt-4 pb-2'>
									<p className='text-slate-700'>
										Yes. You can create your own AI twin for free, then upgrade to a full Doppelganger if you want
										deeper personalization. Simply sync your Twitter account with the app.
									</p>
								</AccordionContent>
							</AccordionItem>

							{/* Question 5 */}
							<AccordionItem
								value='item-5'
								className='border rounded-lg px-4'
							>
								<AccordionTrigger className='text-left hover:no-underline'>
									<div className='flex items-center gap-3'>
										<Zap className='h-5 w-5 text-yellow-600' />
										<span className='font-semibold'>Can I upgrade someone else's Twin to a Doppelganger?</span>
									</div>
								</AccordionTrigger>
								<AccordionContent className='pt-4 pb-2'>
									<p className='text-slate-700 mb-3'>
										Yes, if their profile is public, you can sponsor or purchase an upgrade.
									</p>
									<div className='bg-amber-50 p-3 rounded-lg'>
										<p className='text-slate-700 text-sm'>
											This is often used by fans, researchers, or communities interested in exploring deeper AI versions
											of creators, public figures, or fictional characters.
										</p>
									</div>
								</AccordionContent>
							</AccordionItem>

							{/* Question 6 */}
							<AccordionItem
								value='item-6'
								className='border rounded-lg px-4'
							>
								<AccordionTrigger className='text-left hover:no-underline'>
									<div className='flex items-center gap-3'>
										<Shield className='h-5 w-5 text-red-600' />
										<span className='font-semibold'>Can a profile owner control or delete their AI?</span>
									</div>
								</AccordionTrigger>
								<AccordionContent className='pt-4 pb-2'>
									<div className='space-y-3'>
										<p className='text-slate-700'>
											Yes. If your public profile has been cloned and you'd like it removed or restricted, simply submit
											a takedown request.
										</p>
										<div className='bg-blue-50 p-3 rounded-lg'>
											<p className='text-slate-700 text-sm'>
												<strong>Verified creators</strong> can also claim ownership of their AI and monetize it.
											</p>
										</div>
									</div>
								</AccordionContent>
							</AccordionItem>

							{/* Question 7 */}
							<AccordionItem
								value='item-7'
								className='border rounded-lg px-4'
							>
								<AccordionTrigger className='text-left hover:no-underline'>
									<div className='flex items-center gap-3'>
										<DollarSign className='h-5 w-5 text-green-600' />
										<span className='font-semibold'>What's the cost of upgrading to a Doppelganger?</span>
									</div>
								</AccordionTrigger>
								<AccordionContent className='pt-4 pb-2'>
									<p className='text-slate-700'>
										Pricing varies based on data volume and training depth. The more posts the X profile has, the more
										expensive it is to create a Doppelganger.
									</p>
								</AccordionContent>
							</AccordionItem>

							{/* Question 8 */}
							<AccordionItem
								value='item-8'
								className='border rounded-lg px-4'
							>
								<AccordionTrigger className='text-left hover:no-underline'>
									<div className='flex items-center gap-3'>
										<Target className='h-5 w-5 text-purple-600' />
										<span className='font-semibold'>Who is this for?</span>
									</div>
								</AccordionTrigger>
								<AccordionContent className='pt-4 pb-2'>
									<div className='grid sm:grid-cols-2 gap-3'>
										<div className='bg-slate-50 p-3 rounded-lg'>
											<p className='text-slate-700 text-sm'>
												<strong>Curious users</strong> who want to explore AI-generated personas
											</p>
										</div>
										<div className='bg-slate-50 p-3 rounded-lg'>
											<p className='text-slate-700 text-sm'>
												<strong>Creators and influencers</strong> who want to expand reach via AI
											</p>
										</div>
										<div className='bg-slate-50 p-3 rounded-lg'>
											<p className='text-slate-700 text-sm'>
												<strong>Enterprises</strong> interested in AI spokespersons or digital replicas
											</p>
										</div>
										<div className='bg-slate-50 p-3 rounded-lg'>
											<p className='text-slate-700 text-sm'>
												<strong>Developers</strong> building applications with programmable personalities
											</p>
										</div>
									</div>
								</AccordionContent>
							</AccordionItem>
						</Accordion>
					</CardContent>
				</Card>

				{/* Footer CTA */}
				<Link href='/'>
					<div className='text-center mt-12'>
						<div className='bg-gradient-to-r from-blue-600 to-purple-600 text-white p-6 rounded-xl shadow-lg'>
							<h3 className='text-xl font-bold mb-2'>Ready to get started?</h3>
							<p className='text-blue-100'>Create your first AI Twin today and explore the possibilities.</p>
						</div>
					</div>
				</Link>
			</div>
		</div>
	);
}
