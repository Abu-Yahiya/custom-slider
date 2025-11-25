import { Quote } from 'lucide-react';
import { Slider, SliderSlide } from './Slider';

export const TestimonialSlider = () => {
	const testimonials = [
		{
			name: 'Sarah Johnson',
			role: 'Frontend Developer',
			content:
				'This slider component is incredibly easy to use and looks amazing! It has everything I need for my projects.',
			avatar: '👩‍💻',
		},
		{
			name: 'Michael Chen',
			role: 'UI/UX Designer',
			content:
				'The customization options are fantastic. I can create any slider design I imagine without any hassle.',
			avatar: '👨‍🎨',
		},
		{
			name: 'Emily Rodriguez',
			role: 'Product Manager',
			content:
				'Our team loves how flexible this component is. It saved us countless hours of development time.',
			avatar: '👩‍💼',
		},
		{
			name: 'Michael Chen',
			role: 'UI/UX Designer',
			content:
				'The customization options are fantastic. I can create any slider design I imagine without any hassle.',
			avatar: '👨‍🎨',
		},
		{
			name: 'Emily Rodriguez',
			role: 'Product Manager',
			content:
				'Our team loves how flexible this component is. It saved us countless hours of development time.',
			avatar: '👩‍💼',
		},
		{
			name: 'Michael Chen',
			role: 'UI/UX Designer',
			content:
				'The customization options are fantastic. I can create any slider design I imagine without any hassle.',
			avatar: '👨‍🎨',
		},
		{
			name: 'Emily Rodriguez',
			role: 'Product Manager',
			content:
				'Our team loves how flexible this component is. It saved us countless hours of development time.',
			avatar: '👩‍💼',
		},
	];

	return (
		<div className='w-full max-w-4xl mx-auto'>
			<Slider
				options={{ loop: true }}
				showNavigation={false}
				showPagination
				autoplay
				autoplayDelay={6000}
				paginationClassName='bottom-0 translate-y-12'
				navigationClassName='bg-red-500'
			>
				{testimonials.map((testimonial, index) => (
					<SliderSlide key={index}>
						<div className='px-4 md:px-12 py-8'>
							<div className='bg-card rounded-2xl shadow-lg p-8 md:p-12 relative'>
								<Quote className='absolute top-6 left-6 w-12 h-12 text-primary/20' />
								<div className='relative z-10'>
									<p className='text-lg md:text-xl text-card-foreground mb-8 leading-relaxed'>
										"{testimonial.content}"
									</p>
									<div className='flex items-center gap-4'>
										<div className='text-4xl'>{testimonial.avatar}</div>
										<div>
											<h4 className='font-semibold text-card-foreground'>
												{testimonial.name}
											</h4>
											<p className='text-muted-foreground text-sm'>
												{testimonial.role}
											</p>
										</div>
									</div>
								</div>
							</div>
						</div>
					</SliderSlide>
				))}
			</Slider>
		</div>
	);
};
