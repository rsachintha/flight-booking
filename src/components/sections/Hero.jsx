import { useEffect, useMemo, useState } from "react";

const slides = [
	{ id: 1, image: "/images/hero-img1.jpg", alt: "hero img1" },
	{ id: 2, image: "/images/hero-img2.jpg", alt: "hero img2" },
	{ id: 3, image: "/images/hero-img3.jpg", alt: "hero img3" },
	{ id: 4, image: "/images/hero-img4.jpg", alt: "hero img4" },
];

const airports = [
	{ code: "TYO", label: "Tokyo, Japan" },
	{ code: "MIA", label: "Florida, USA" },
	{ code: "LHR", label: "London, UK" },
	{ code: "DXB", label: "Dubai, UAE" },
];

const cabinClasses = ["Economy", "Premium Economy", "Business", "First"];

const tripTypes = ["One Way", "Round", "Multi city"];

const Hero = () => {
	const [activeSlide, setActiveSlide] = useState(0);
	const [tripType, setTripType] = useState(tripTypes[0]);
	const [from, setFrom] = useState(airports[0].code);
	const [to, setTo] = useState(airports[1].code);
	const [date, setDate] = useState("2026-01-30");
	const [cabin, setCabin] = useState(cabinClasses[2]);
	const [passengers, setPassengers] = useState(3);

	const totalSlides = slides.length;
	const current = slides[activeSlide];

	useEffect(() => {
		try {
			const raw = localStorage.getItem("skylet_search");
			if (!raw) return;
			const data = JSON.parse(raw);
			if (data.tripType) setTripType(data.tripType);
			if (data.from) setFrom(data.from);
			if (data.to) setTo(data.to);
			if (data.date) setDate(data.date);
			if (data.cabin) setCabin(data.cabin);
			if (typeof data.passengers === "number") setPassengers(data.passengers);
		} catch {
			// ignore
		}
	}, []);

	function onSubmit(e) {
		e.preventDefault();
		localStorage.setItem(
			"skylet_search",
			JSON.stringify({ tripType, from, to, date, cabin, passengers }),
		);
	}

	const counterText = useMemo(() => {
		const n = String(activeSlide + 1).padStart(2, "0");
		const t = String(totalSlides).padStart(2, "0");
		return `${n} / ${t}`;
	}, [activeSlide, totalSlides]);

	function prevSlide() {
		setActiveSlide((i) => (i - 1 + totalSlides) % totalSlides);
	}

	function nextSlide() {
		setActiveSlide((i) => (i + 1) % totalSlides);
	}

	// Show 2 thumbnails around the active slide
	const visibleThumbs = [
		slides[(activeSlide - 1 + totalSlides) % totalSlides],
		slides[activeSlide],
	];

	return (
		<div className="section is__heroSection">
			<div className="container is__heroContainer">
				<div className="home__heroWrapper">
					{/*
					  CROSSFADE: All slides are absolutely stacked on top of each other.
					  Only the active one has opacity:1 — CSS transition handles the
					  smooth 700ms crossfade between images. GPU-composited, zero JS.
					*/}
					<div className="home__heroImgStack" aria-hidden="true">
						{slides.map((s, idx) => (
							<div
								key={s.id}
								className={`home__heroImg ${idx === activeSlide ? "isActive" : ""}`}
							>
								<img
									src={s.image}
									alt=""
									className="img-cover"
									loading={idx === 0 ? "eager" : "lazy"}
								/>
							</div>
						))}
					</div>

					{/* Hero overlay */}
					<div className="home__heroOverlay" />

					{/* LEFT SIDEBAR SLIDER */}
					<div className="home__heroSlider" aria-label="Hero image slider">
						{/*
						  FADE+SCALE: key={activeSlide} forces React to fully remount
						  this container on every slide change, which restarts the CSS
						  fadeScaleIn @keyframes animation automatically — no JS needed.
						  animationDelay on each thumb creates a subtle stagger effect.
						*/}
						<div className="home__heroThumbs" role="list" key={activeSlide}>
							{visibleThumbs.map((s, localIdx) => {
								const isActive = s.id === current.id;
								return (
									<button
										type="button"
										key={s.id}
										style={{ animationDelay: `${localIdx * 60}ms` }}
										className={`home__heroThumb ${isActive ? "isActive" : ""}`}
										onClick={() =>
											setActiveSlide(slides.findIndex((sl) => sl.id === s.id))
										}
										aria-label={`Select slide ${s.id}`}
										aria-current={isActive ? "true" : "false"}
									>
										<img src={s.image} alt="" loading="lazy" />
									</button>
								);
							})}
						</div>

						{/* Counter + Prev/Next row */}
						<div className="home__heroSliderNav">
							<button
								type="button"
								className="home__heroSliderBtn"
								onClick={prevSlide}
								aria-label="Previous slide"
							>
								‹
							</button>

							<span className="home__heroSliderCount">{counterText}</span>

							<button
								type="button"
								className="home__heroSliderBtn"
								onClick={nextSlide}
								aria-label="Next slide"
							>
								›
							</button>
						</div>
					</div>

					<div className="home__heroContentWrapper">
						<div className="home__heroTop">
							<h1 className="h1">Explore Your Next Trip</h1>
							<p className="text-large">Refresh your mind with us.</p>

							<div className="home__heroCtaRow">
								<button className="header__cta" type="button">
									Booking Now
								</button>
							</div>
						</div>

						<div className="home__heroBottom">
							<div className="home__heroBadge">
								<div className="home__heroAvatars" aria-hidden="true">
									<div className="home__avatar">
										<img
											src="/images/avatar1.jpg"
											alt="avatar1"
											className="img-cover"
										/>
									</div>
									<div className="home__avatar">
										<img
											src="/images/avatar2.jpg"
											alt="avatar2"
											className="img-cover"
										/>
									</div>
									<div className="home__avatar">
										<img
											src="/images/avatar3.jpg"
											alt="avatar3"
											className="img-cover"
										/>
									</div>
									<div className="home__avatar">
										<img
											src="/images/avatar4.jpg"
											alt="avatar4"
											className="img-cover"
										/>
									</div>
								</div>
								<p className="home__heroBadgeText">
									Experience Travel, Simplified Just for You.
								</p>
							</div>

							<form className="booking" onSubmit={onSubmit}>
								<div
									className="booking__tabs"
									role="tablist"
									aria-label="Trip type"
								>
									{tripTypes.map((t) => (
										<button
											key={t}
											type="button"
											role="tab"
											aria-selected={tripType === t}
											className={`booking__tab ${tripType === t ? "isActive" : ""}`}
											onClick={() => setTripType(t)}
										>
											{t}
										</button>
									))}
								</div>

								<div className="booking__row">
									<label className="field">
										<span className="field__label">Leaving From</span>
										<select
											className="field__control"
											value={from}
											onChange={(e) => setFrom(e.target.value)}
										>
											{airports.map((a) => (
												<option key={a.code} value={a.code}>
													{a.label}
												</option>
											))}
										</select>
									</label>

									<label className="field">
										<span className="field__label">Going To</span>
										<select
											className="field__control"
											value={to}
											onChange={(e) => setTo(e.target.value)}
										>
											{airports.map((a) => (
												<option key={a.code} value={a.code}>
													{a.label}
												</option>
											))}
										</select>
									</label>

									<label className="field">
										<span className="field__label">Date</span>
										<input
											className="field__control"
											type="date"
											value={date}
											onChange={(e) => setDate(e.target.value)}
										/>
									</label>

									<label className="field">
										<span className="field__label">Class</span>
										<select
											className="field__control"
											value={cabin}
											onChange={(e) => setCabin(e.target.value)}
										>
											{cabinClasses.map((c) => (
												<option key={c} value={c}>
													{c}
												</option>
											))}
										</select>
									</label>

									<label className="field">
										<span className="field__label">Passengers</span>
										<select
											className="field__control"
											value={passengers}
											onChange={(e) => setPassengers(Number(e.target.value))}
										>
											{[1, 2, 3, 4, 5, 6].map((n) => (
												<option key={n} value={n}>
													{n} Traveller{n > 1 ? "s" : ""}
												</option>
											))}
										</select>
									</label>

									<button className="booking__submit" type="submit">
										Search Flights
									</button>
								</div>
							</form>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default Hero;
