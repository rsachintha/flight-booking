const Header = () => {
	return (
		<header className="header">
			<div className="container">
				<div className="header__bar">
					<a className="header__logoWrapper" href="/" aria-label="Logo home">
						<span className="logo">SkyElite</span>
					</a>

					<div className="header__navLinksWrapper">
						<a className="header__navLink" href="#home">
							Home
						</a>
						<a className="header__navLink" href="#destination">
							Destination
						</a>
						<a className="header__navLink" href="#tourplan">
							Tour Plan
						</a>
						<a className="header__navLink" href="#about">
							About
						</a>
						<a className="header__navLink" href="#contact">
							Contact
						</a>
					</div>

					<div className="header__btnWrapper">
						<button className="header__cta" type="button">
							Book Now
						</button>

						<button
							className="header__menuBtn"
							type="button"
							aria-label="Open menu"
						>
							<span className="header__menuIcon" aria-hidden="true" />
						</button>
					</div>
				</div>
			</div>
		</header>
	);
};

export default Header;
