import product1 from '@/assets/product-1.jpg';
import product2 from '@/assets/product-2.jpg';
import product3 from '@/assets/product-3.jpg';
import { ShoppingCart, Star } from 'lucide-react';
import { Slider, SliderSlide } from './Slider';

export const ProductSlider = () => {
	const products = [
		{
			image: product1,
			name: 'Premium Smartphone',
			price: '$999',
			rating: 4.8,
		},
		{
			image: product2,
			name: 'Modern Laptop',
			price: '$1,299',
			rating: 4.9,
		},
		{
			image: product3,
			name: 'Wireless Headphones',
			price: '$299',
			rating: 4.7,
		},
		{
			image: product1,
			name: 'Premium Smartphone',
			price: '$999',
			rating: 4.8,
		},
		{
			image: product2,
			name: 'Modern Laptop',
			price: '$1,299',
			rating: 4.9,
		},
		{
			image: product3,
			name: 'Wireless Headphones',
			price: '$299',
			rating: 4.7,
		},
		{
			image: product1,
			name: 'Premium Smartphone',
			price: '$999',
			rating: 4.8,
		},
		{
			image: product2,
			name: 'Modern Laptop',
			price: '$1,299',
			rating: 4.9,
		},
		{
			image: product3,
			name: 'Wireless Headphones',
			price: '$299',
			rating: 4.7,
		},
		{
			image: product1,
			name: 'Premium Smartphone',
			price: '$999',
			rating: 4.8,
		},
		{
			image: product2,
			name: 'Modern Laptop',
			price: '$1,299',
			rating: 4.9,
		},
		{
			image: product3,
			name: 'Wireless Headphones',
			price: '$299',
			rating: 4.7,
		},
	];

	return (
		<div className='w-full max-w-5xl mx-auto'>
			<Slider
				options={{
					loop: true,
					align: 'start',
					containScroll: 'trimSnaps',
				}}
				itemsPerSlide={2}
				showNavigation
				showPagination
				variant='cards'
				// className='px-4'
				navigationClassName='bg-red-500'
			>
				{products.map((product, index) => (
					<SliderSlide
						key={index}
						// className='flex-[0_0_85%] md:flex-[0_0_40%] lg:flex-[0_0_33%]'
					>
						<div className='bg-card rounded-xl shadow-md overflow-hidden transition-transform duration-300 hover:scale-105 h-full'>
							<div className='overflow-hidden bg-muted'>
								<img
									src={product.image}
									alt={product.name}
									className='w-full h-full object-cover'
								/>
							</div>
							<div className='p-6'>
								<h3 className='text-xl font-semibold text-card-foreground mb-2'>
									{product.name}
								</h3>
								<div className='flex items-center gap-2 mb-4'>
									<div className='flex items-center gap-1'>
										<Star className='w-4 h-4 fill-accent text-accent' />
										<span className='text-sm font-medium text-foreground'>
											{product.rating}
										</span>
									</div>
									<span className='text-muted-foreground text-sm'>
										(127 reviews)
									</span>
								</div>
								<div className='flex items-center justify-between'>
									<span className='text-2xl font-bold text-primary'>
										{product.price}
									</span>
									<button className='bg-primary text-primary-foreground p-3 rounded-lg hover:bg-primary/90 transition-colors'>
										<ShoppingCart className='w-5 h-5' />
									</button>
								</div>
							</div>
						</div>
					</SliderSlide>
				))}
			</Slider>
		</div>
	);
};
