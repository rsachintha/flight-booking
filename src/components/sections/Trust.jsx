import ScrollDirectionMarquee from "../ui/Marquee";

export default function Trust() {
	const logos = [
		{ src: "/images/client1.png", alt: "Client 1" },
		{ src: "/images/client2.png", alt: "Client 2" },
		{ src: "/images/client3.png", alt: "Client 3" },
		{ src: "/images/client4.png", alt: "Client 4" },
		{ src: "/images/client5.png", alt: "Client 5" },
		{ src: "/images/client6.png", alt: "Client 6" },
	];

	return (
		<div className="section section-padding-global">
			<div className="container">
				<div className="trust__wrapper">
					<h2 className="h2">Trusted By 1200+ Travellers and Counting</h2>

					<div className="trust__marqueeWrapper">
						<ScrollDirectionMarquee
							logos={logos}
							speedPxPerSec={90}
							gapPx={96}
						/>
					</div>
				</div>
			</div>
		</div>
	);
}
