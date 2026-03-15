import { useEffect, useState } from 'react';
import styles from './SectionNav.module.scss';
import type { SectionLink } from '../content/game';

type Props = {
	items: SectionLink[];
};

export default function SectionNav({ items }: Props) {
	const [activeId, setActiveId] = useState(items[0]?.id ?? '');

	useEffect(() => {
		const observers = items
			.map((item) => document.getElementById(item.id))
			.filter((element): element is HTMLElement => Boolean(element))
			.map((element) => {
				const observer = new IntersectionObserver(
					(entries) => {
						entries.forEach((entry) => {
							if (entry.isIntersecting) {
								setActiveId(entry.target.id);
							}
						});
					},
					{ rootMargin: '-35% 0px -45% 0px', threshold: 0.2 },
				);

				observer.observe(element);
				return observer;
			});

		return () => {
			observers.forEach((observer) => observer.disconnect());
		};
	}, [items]);

	return (
		<nav className={styles.nav} aria-label="Page sections">
			<a className={styles.brand} href="#hero">
				<span className={styles.brandMark} />
				PROJECT: ASCENT
			</a>
			<div className={styles.track}>
				{items.map((item) => (
					<a
						key={item.id}
						className={activeId === item.id ? `${styles.link} ${styles.active}` : styles.link}
						href={`#${item.id}`}
					>
						<span className={styles.index}>{item.index}</span>
						<span>{item.label}</span>
					</a>
				))}
			</div>
		</nav>
	);
}
