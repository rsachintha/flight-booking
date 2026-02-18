import { useEffect, useMemo, useRef, useState } from "react";
import { useLenis } from "../../providers/LenisProvider";

function useLenisDirection(lenis) {
	const dirRef = useRef(1);

	useEffect(() => {
		if (!lenis) return;

		const onScroll = (e) => {
			if (e?.direction === 1 || e?.direction === -1) {
				dirRef.current = e.direction;
			}
		};

		lenis.on("scroll", onScroll);
		return () => lenis.off("scroll", onScroll);
	}, [lenis]);

	return dirRef;
}

export default function ScrollDirectionMarquee({
	logos,
	speedPxPerSec = 90,
	gapPx = 36,
}) {
	const lenis = useLenis();
	const dirRef = useLenisDirection(lenis);

	const trackRef = useRef(null);
	const setRef = useRef(null);

	const rafRef = useRef(null);
	const offsetRef = useRef(0);
	const lastTRef = useRef(0);
	const oneSetWidthRef = useRef(0);

	// only to know when images have loaded (first set only)
	const [loaded, setLoaded] = useState(0);

	const repeated = useMemo(() => {
		const out = [];
		for (let i = 0; i < 6; i++) out.push(...logos);
		return out;
	}, [logos]);

	useEffect(() => {
		const measure = () => {
			if (!setRef.current) return;
			const w = setRef.current.scrollWidth; // width of first set
			if (w > 0) oneSetWidthRef.current = w;
		};

		// measure once after load updates, and on resize
		measure();
		window.addEventListener("resize", measure);
		return () => window.removeEventListener("resize", measure);
	}, [loaded, logos]);

	useEffect(() => {
		const animate = (t) => {
			if (!trackRef.current) return;

			// don’t animate until we have a correct width
			const w = oneSetWidthRef.current;
			if (!w) {
				rafRef.current = requestAnimationFrame(animate);
				return;
			}

			if (!lastTRef.current) lastTRef.current = t;
			const dt = (t - lastTRef.current) / 1000;
			lastTRef.current = t;

			const vx = speedPxPerSec * (dirRef.current === 1 ? 1 : -1);
			offsetRef.current += vx * dt;

			// wrap by ONE set width
			if (offsetRef.current >= w) offsetRef.current -= w;
			if (offsetRef.current < 0) offsetRef.current += w;

			trackRef.current.style.transform = `translate3d(${-offsetRef.current}px,0,0)`;
			rafRef.current = requestAnimationFrame(animate);
		};

		rafRef.current = requestAnimationFrame(animate);

		return () => {
			if (rafRef.current) cancelAnimationFrame(rafRef.current);
			rafRef.current = null;
			lastTRef.current = 0;
		};
	}, [speedPxPerSec, dirRef]);

	return (
		<div className="trust__marqueeViewport">
			<div
				ref={trackRef}
				className="trust__marqueeTrack"
				style={{ gap: `${gapPx}px` }}
			>
				<div
					ref={setRef}
					className="trust__set"
					style={{ display: "flex", gap: `${gapPx}px` }}
				>
					{logos.map((logo, i) => (
						<div className="trust__logo" key={`set0-${logo.src}-${i}`}>
							<img
								src={logo.src}
								alt={logo.alt}
								loading="eager"
								draggable="false"
								onLoad={() => setLoaded((c) => c + 1)}
							/>
						</div>
					))}
				</div>

				{Array.from({ length: 5 }).map((_, setIndex) => (
					<div
						className="trust__set"
						key={`set-${setIndex + 1}`}
						style={{ display: "flex", gap: `${gapPx}px` }}
					>
						{logos.map((logo, i) => (
							<div
								className="trust__logo"
								key={`set${setIndex + 1}-${logo.src}-${i}`}
							>
								<img
									src={logo.src}
									alt={logo.alt}
									loading="lazy"
									draggable="false"
								/>
							</div>
						))}
					</div>
				))}
			</div>
		</div>
	);
}
