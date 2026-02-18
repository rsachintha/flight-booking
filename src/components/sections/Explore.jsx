import { useState } from "react";

const items = [
	{
		label: "Explore",
		alt: "Economy class cabin seats",
		image: "/images/seats1.jpg",
	},
	{
		label: "Explore",
		alt: "Business class blue seats",
		image: "/images/seats2.jpg",
	},
	{
		label: "Explore",
		alt: "Premium orange cabin seats",
		image: "/images/seats3.jpg",
	},
];

const Explore = () => {
	const [hovered, setHovered] = useState(null);
	const activeIndex = hovered !== null ? hovered : 0;

	return (
		<div className="section section-padding-global">
			<div className="container">
				<div className="explorer__wrapper">
					<div className="explorer__headingWrapper">
						<h2 className="h2">
							Explore New Horizons, One Destination at a Time.
						</h2>
					</div>
					<div
						className="expander__wrapper"
						onMouseLeave={() => setHovered(null)}
					>
						{items.map((item, i) => (
							<div
								key={i}
								className={`expander__card ${activeIndex === i ? "expander__card--active" : "expander__card--shrink"}`}
								onMouseEnter={() => setHovered(i)}
							>
								<img
									src={item.image}
									alt={item.alt}
									draggable={false}
									loading="lazy"
								/>
								<div className="expander__label">
									<span>{item.label}</span>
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
							</div>
						))}
					</div>
				</div>
			</div>
		</div>
	);
};

export default Explore;
