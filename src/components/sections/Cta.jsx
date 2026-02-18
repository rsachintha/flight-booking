const Cta = () => {
	return (
		<div className="section section-padding-global">
			<div className="container">
				<div className="cta__wrapper">
					{/* Cta image */}
					<div className="cta__imageWrapper">
						<img
							src="/public/cta-img.png"
							alt="Cta image"
							className="img-cover"
						/>
					</div>

					{/* Cta overlay */}
					<div className="cta__overlay"></div>

					<div className="cta__content">
						<h2 className="cta__heading">Subscribe Our Newsletter</h2>
						<p className="text-large">
							Subscribe to Receive Our Interesting Updates
						</p>
						<div className="cta__inputWrapper">
							<input type="email" />
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default Cta;
