import { HeroSlider } from '@/components/HeroSlider';
import { ProductSlider } from '@/components/ProductSlider';
import { TestimonialSlider } from '@/components/TestimonialSlider';
import { Code2, Palette, Sparkles, Zap } from 'lucide-react';

const Index = () => {
	const features = [
		{
			icon: <Zap className='w-6 h-6' />,
			title: 'Lightning Fast',
			description: 'Built with performance in mind using Embla Carousel',
		},
		{
			icon: <Palette className='w-6 h-6' />,
			title: 'Fully Customizable',
			description: 'Style every aspect to match your design system',
		},
		{
			icon: <Code2 className='w-6 h-6' />,
			title: 'Simple API',
			description: 'Easy to use with TypeScript support',
		},
		{
			icon: <Sparkles className='w-6 h-6' />,
			title: 'Touch Enabled',
			description: 'Smooth touch and swipe gestures on all devices',
		},
	];

	return (
		<div className='min-h-screen bg-background'>
			{/* Hero Section */}
			<section className='py-12 md:py-20 px-4'>
				<div className='container mx-auto'>
					<div className='text-center mb-12 animate-fade-in'>
						<h1 className='text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-primary to-primary-glow bg-clip-text text-transparent'>
							React Slider
						</h1>
						<p className='text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto'>
							Create beautiful, responsive sliders with ease. Inspired by
							Swiper, built for React.
						</p>
					</div>
					<HeroSlider />
				</div>
			</section>

			{/* Product Slider Section */}
			<section className='py-20 px-4'>
				<div className='container mx-auto'>
					<h2 className='text-3xl md:text-4xl font-bold text-center mb-4'>
						Product Showcase
					</h2>
					<p className='text-muted-foreground text-center mb-12 max-w-2xl mx-auto'>
						Perfect for e-commerce sites and product galleries
					</p>
					<ProductSlider />
				</div>
			</section>

			{/* Testimonials Section */}
			<section className='py-20 px-4 bg-muted/30'>
				<div className='container mx-auto'>
					<h2 className='text-3xl md:text-4xl font-bold text-center mb-4'>
						What Developers Say
					</h2>
					<p className='text-muted-foreground text-center mb-12 max-w-2xl mx-auto'>
						Loved by developers worldwide
					</p>
					<TestimonialSlider />
				</div>
			</section>
		</div>
	);
};

export default Index;
