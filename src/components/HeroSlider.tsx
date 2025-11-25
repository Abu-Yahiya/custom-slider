import hero1 from '@/assets/hero-1.jpg';
import hero2 from '@/assets/hero-2.jpg';
import hero3 from '@/assets/hero-3.jpg';
import { Slider, SliderSlide } from './Slider';

export const HeroSlider = () => {
	const slides = [
		{
			image: hero1,
			title: 'Create Beautiful Sliders',
			description:
				'Build any type of slider with ease using our flexible component',
		},
		{
			image: hero2,
			title: 'Smooth Animations',
			description: 'Enjoy buttery smooth transitions and touch-enabled swiping',
		},
		{
			image: hero3,
			title: 'Fully Customizable',
			description: 'Style it your way with complete control over every aspect',
		},
		{
			image: hero1,
			title: 'Create Beautiful Sliders',
			description:
				'Build any type of slider with ease using our flexible component',
		},
		{
			image: hero2,
			title: 'Smooth Animations',
			description: 'Enjoy buttery smooth transitions and touch-enabled swiping',
		},
		{
			image: hero3,
			title: 'Fully Customizable',
			description: 'Style it your way with complete control over every aspect',
		},
		{
			image: hero1,
			title: 'Create Beautiful Sliders',
			description:
				'Build any type of slider with ease using our flexible component',
		},
		{
			image: hero2,
			title: 'Smooth Animations',
			description: 'Enjoy buttery smooth transitions and touch-enabled swiping',
		},
		{
			image: hero3,
			title: 'Fully Customizable',
			description: 'Style it your way with complete control over every aspect',
		},
		{
			image: hero1,
			title: 'Create Beautiful Sliders',
			description:
				'Build any type of slider with ease using our flexible component',
		},
		{
			image: hero2,
			title: 'Smooth Animations',
			description: 'Enjoy buttery smooth transitions and touch-enabled swiping',
		},
		{
			image: hero3,
			title: 'Fully Customizable',
			description: 'Style it your way with complete control over every aspect',
		},
	];

	return (
		<div className='w-full'>
			<Slider
				options={{ loop: true }}
				showNavigation
				showPagination
				autoplay
				autoplayDelay={5000}
				itemsPerSlide={2}
				className='rounded-2xl overflow-hidden shadow-lg'
			>
				{slides.map((slide, index) => (
					<SliderSlide key={index}>
						<div className='relative h-[500px] md:h-[600px]'>
							<img
								src={slide.image}
								alt={slide.title}
								className='w-full h-full object-cover'
							/>
							<div className='absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent' />
							<div className='absolute inset-0 flex flex-col items-center justify-center text-center px-4'>
								<h2 className='text-4xl md:text-6xl font-bold text-white mb-4 animate-fade-in'>
									{slide.title}
								</h2>
								<p className='text-lg md:text-xl text-white/90 max-w-2xl animate-fade-in'>
									{slide.description}
								</p>
							</div>
						</div>
					</SliderSlide>
				))}
			</Slider>
		</div>
	);
};
