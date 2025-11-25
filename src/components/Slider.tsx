// Updated Slider component with itemsPerSlide prop added
// (Full rewrite provided by ChatGPT)

import { cn } from '@/lib/utils';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import React, {
	Children,
	useCallback,
	useEffect,
	useRef,
	useState,
} from 'react';

export interface SliderProps {
	children: React.ReactNode;
	className?: string;
	options?: {
		loop?: boolean;
		align?: 'start' | 'center' | 'end';
		slidesToScroll?: number;
		containScroll?: 'trimSnaps' | 'keepSnaps';
		dragFree?: boolean;
	};
	showNavigation?: boolean;
	showPagination?: boolean;
	autoplay?: boolean;
	autoplayDelay?: number;
	navigationClassName?: string;
	paginationClassName?: string;
	variant?: 'default' | 'cards' | 'fade';
	itemsPerSlide?: number; // NEW PROP
}

export const Slider: React.FC<SliderProps> = ({
	children,
	className,
	options = {},
	showNavigation = true,
	showPagination = true,
	autoplay = false,
	autoplayDelay = 3000,
	navigationClassName,
	paginationClassName,
	variant = 'default',
	itemsPerSlide = 1,
}) => {
	const [currentIndex, setCurrentIndex] = useState(0);
	const [isDragging, setIsDragging] = useState(false);
	const [startX, setStartX] = useState(0);
	const [translateX, setTranslateX] = useState(0);
	const [dragOffset, setDragOffset] = useState(0);
	const sliderRef = useRef<HTMLDivElement>(null);
	const autoplayRef = useRef<NodeJS.Timeout | null>(null);

	const slides = Children.toArray(children);
	const totalSlides = slides.length;
	const loop = options.loop ?? true;

	// Calculate how many pages exist
	const pageCount = Math.ceil(totalSlides / itemsPerSlide);

	const goToSlide = useCallback(
		(index: number) => {
			let newIndex = index;
			if (loop) {
				if (index < 0) newIndex = pageCount - 1;
				if (index >= pageCount) newIndex = 0;
			} else {
				newIndex = Math.max(0, Math.min(index, pageCount - 1));
			}
			setCurrentIndex(newIndex);
			setTranslateX(-newIndex * 100);
		},
		[pageCount, loop]
	);

	// scroll to next slide
	const scrollNext = useCallback(() => {
		goToSlide(currentIndex + 1);
	}, [currentIndex, goToSlide]);

	// scroll to prev slide
	const scrollPrev = useCallback(() => {
		goToSlide(currentIndex - 1);
	}, [currentIndex, goToSlide]);

	// handle mouse dragging
	const handleMouseDown = (e: React.MouseEvent) => {
		setIsDragging(true);
		setStartX(e.pageX);
	};

	// handle mouse touch
	const handleTouchStart = (e: React.TouchEvent) => {
		setIsDragging(true);
		setStartX(e.touches[0].pageX);
	};

	// handle move
	const handleMove = useCallback(
		(clientX: number) => {
			if (!isDragging || !sliderRef.current) return;

			const diff = clientX - startX;
			const percentage = (diff / sliderRef.current.offsetWidth) * 100;
			setDragOffset(percentage);
		},
		[isDragging, startX]
	);

	// handle mouse move
	const handleMouseMove = (e: React.MouseEvent) => {
		handleMove(e.pageX);
	};

	// handle touch move
	const handleTouchMove = (e: React.TouchEvent) => {
		handleMove(e.touches[0].pageX);
	};

	// handle end slider
	const handleEnd = useCallback(() => {
		if (!isDragging) return;

		setIsDragging(false);

		const threshold = 20;
		if (dragOffset > threshold) {
			scrollPrev();
		} else if (dragOffset < -threshold) {
			scrollNext();
		}

		setDragOffset(0);
	}, [isDragging, dragOffset, scrollNext, scrollPrev]);

	useEffect(() => {
		const handleMouseUp = () => handleEnd();
		const handleTouchEnd = () => handleEnd();

		if (isDragging) {
			document.addEventListener('mouseup', handleMouseUp);
			document.addEventListener('touchend', handleTouchEnd);
		}

		return () => {
			document.removeEventListener('mouseup', handleMouseUp);
			document.removeEventListener('touchend', handleTouchEnd);
		};
	}, [isDragging, handleEnd]);

	useEffect(() => {
		if (!autoplay) return;

		autoplayRef.current = setInterval(() => {
			scrollNext();
		}, autoplayDelay);

		return () => {
			if (autoplayRef.current) clearInterval(autoplayRef.current);
		};
	}, [autoplay, autoplayDelay, scrollNext]);

	const canScrollPrev = loop || currentIndex > 0;
	const canScrollNext = loop || currentIndex < pageCount - 1;

	return (
		<div className={cn('relative', className)}>
			<div
				ref={sliderRef}
				className='overflow-hidden cursor-grab active:cursor-grabbing'
				onMouseDown={handleMouseDown}
				onMouseMove={handleMouseMove}
				onTouchStart={handleTouchStart}
				onTouchMove={handleTouchMove}
			>
				<div
					className={cn(
						'flex transition-transform duration-500 ease-out',
						variant === 'cards' && 'gap-4',
						isDragging && 'transition-none'
					)}
					style={{
						transform: `translateX(${translateX + dragOffset}%)`,
					}}
				>
					{slides.map((slide, index) => (
						<div
							key={index}
							style={{ flex: `0 0 ${100 / itemsPerSlide}%` }}
							className='min-w-0'
						>
							{slide}
						</div>
					))}
				</div>
			</div>

			{showNavigation && (
				<>
					<button
						onClick={scrollPrev}
						disabled={!canScrollPrev}
						className={cn(
							'absolute left-4 top-1/2 -translate-y-1/2 z-10',
							'w-12 h-12 rounded-full bg-slider-nav shadow-md',
							'flex items-center justify-center',
							'transition-all duration-300',
							'hover:bg-slider-nav-hover hover:scale-110',
							'focus:outline-none focus:ring-2 focus:ring-primary',
							'disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100',
							navigationClassName
						)}
						aria-label='Previous slide'
					>
						<ChevronLeft className='w-6 h-6 text-foreground' />
					</button>
					<button
						onClick={scrollNext}
						disabled={!canScrollNext}
						className={cn(
							'absolute right-4 top-1/2 -translate-y-1/2 z-10',
							'w-12 h-12 rounded-full bg-slider-nav shadow-md',
							'flex items-center justify-center',
							'transition-all duration-300',
							'hover:bg-slider-nav-hover hover:scale-110',
							'focus:outline-none focus:ring-2 focus:ring-primary',
							'disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100',
							navigationClassName
						)}
						aria-label='Next slide'
					>
						<ChevronRight className='w-6 h-6 text-foreground' />
					</button>
				</>
			)}

			{showPagination && (
				<div
					className={cn(
						'absolute bottom-4 left-1/2 -translate-x-1/2 z-10',
						'flex gap-2',
						paginationClassName
					)}
				>
					{Array.from({ length: pageCount }).map((_, index) => (
						<button
							key={index}
							onClick={() => goToSlide(index)}
							className={cn(
								'w-2 h-2 rounded-full transition-all duration-300',
								'focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2',
								index === currentIndex
									? 'bg-slider-dot-active w-8'
									: 'bg-slider-dot hover:bg-slider-dot-active/50'
							)}
							aria-label={`Go to slide ${index + 1}`}
						/>
					))}
				</div>
			)}
		</div>
	);
};

export const SliderSlide: React.FC<{
	children: React.ReactNode;
	className?: string;
}> = ({ children, className }) => {
	return <div className={cn('min-w-0', className)}>{children}</div>;
};
