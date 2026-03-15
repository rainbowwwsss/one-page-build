import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function MotionController() {
	useEffect(() => {
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
			return;
		}

		gsap.registerPlugin(ScrollTrigger);

		const context = gsap.context(() => {
			gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((element) => {
				gsap.fromTo(
					element,
					{ autoAlpha: 0, y: 42, filter: 'blur(10px)' },
					{
						autoAlpha: 1,
						y: 0,
						filter: 'blur(0px)',
						duration: 1,
						ease: 'power3.out',
						scrollTrigger: {
							trigger: element,
							start: 'top 84%',
							once: true,
						},
					},
				);
			});

			gsap.utils.toArray<HTMLElement>('[data-drift]').forEach((element, index) => {
				gsap.to(element, {
					yPercent: index % 2 === 0 ? -6 : 6,
					xPercent: index % 2 === 0 ? 2 : -2,
					ease: 'none',
					scrollTrigger: {
						trigger: element,
						start: 'top bottom',
						end: 'bottom top',
						scrub: 1.2,
					},
				});
			});

			const heroGlow = document.querySelector<HTMLElement>('[data-hero-glow]');
			if (heroGlow) {
				gsap.to(heroGlow, {
					yPercent: -10,
					xPercent: 4,
					duration: 10,
					repeat: -1,
					yoyo: true,
					ease: 'sine.inOut',
				});
			}
		});

		return () => context.revert();
	}, []);

	return null;
}
