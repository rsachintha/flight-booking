import { useState } from "react";

const fallbacks = [
	"/images/hero-img1.jpg",
	"/images/hero-img2.jpg",
	"/images/hero-img3.jpg",
	"/images/hero-img4.jpg",
	"/images/hero-img5.jpg",
];

const slides = [
	{ name: "Emirates", image: fallbacks[0] },
	{ name: "Singapore Airlines", image: fallbacks[1] },
	{ name: "QATAR Airlines", image: fallbacks[2] },
	{ name: "Lufthansa", image: fallbacks[3] },
	{ name: "Air France", image: fallbacks[4] },
];

function getPosition(index, active, total) {
	let diff = index - active;
	if (diff < -Math.floor(total / 2)) diff += total;
	if (diff > Math.floor(total / 2)) diff -= total;
	return diff;
}

const PopularSlider = () => {
	const [active, setActive] = useState(2);
	const total = slides.length;

	const prev = () => setActive((a) => (a - 1 + total) % total);
	const next = () => setActive((a) => (a + 1) % total);

	return (
		<div className="slider__wrapper">
			<div className="slider__track">
				{slides.map((slide, i) => {
					const pos = getPosition(i, active, total);
					const isActive = pos === 0;
					const dir = pos < 0 ? "left" : pos > 0 ? "right" : "center";

					return (
						<div
							key={i}
							className={`slider__slide slider__slide--${dir} slider__slide--offset-${Math.abs(pos)} ${isActive ? "slider__slide--active" : ""}`}
							onClick={() => !isActive && setActive(i)}
						>
							<img src={slide.image} alt={slide.name} draggable={false} />
							{isActive && (
								<div className="slider__label">
									<span className="slider__label-text">{slide.name}</span>
									<svg
										width="14"
										height="14"
										viewBox="0 0 24 24"
										fill="none"
										stroke="currentColor"
										strokeWidth="2.5"
									>
										<path d="M7 17L17 7M17 7H7M17 7v10" />
									</svg>
								</div>
							)}
						</div>
					);
				})}
			</div>

			<button
				className="slider__btn slider__btn--prev"
				onClick={prev}
				aria-label="Previous"
			>
				<svg
					width="16"
					height="16"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					strokeWidth="2.5"
				>
					<path d="M15 18l-6-6 6-6" />
				</svg>
			</button>
			<button
				className="slider__btn slider__btn--next"
				onClick={next}
				aria-label="Next"
			>
				<svg
					width="16"
					height="16"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					strokeWidth="2.5"
				>
					<path d="M9 18l6-6-6-6" />
				</svg>
			</button>
		</div>
	);
};

export default PopularSlider;
