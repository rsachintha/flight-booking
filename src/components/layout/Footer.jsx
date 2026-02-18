import { FaFacebookF } from "react-icons/fa6";
import { FaXTwitter } from "react-icons/fa6";
import { FaInstagram } from "react-icons/fa6";
import { FaLinkedinIn } from "react-icons/fa6";

const Footer = () => {
	return (
		<footer className="footer">
			<div className="container">
				<div className="footer__contentWrapper">
					<div className="footer__top">
						<div className="footer__linksWrapper">
							<a className="footer__Link" href="#home">
								Home
							</a>
							<a className="footer__Link" href="#destination">
								Destination
							</a>
							<a className="footer__Link" href="#tourplan">
								Tour Plan
							</a>
							<a className="footer__Link" href="#about">
								About
							</a>
							<a className="footer__Link" href="#contact">
								Contact
							</a>
						</div>
					</div>
					<div className="footer__middle">
						<div className="footer__middleLeft">
							<span className="logo">SkyElite</span>
							<p>
								"Book flights with SkyElite. Compare the best airlines and fares
								in seconds. Enjoy secure payments and instant E-Tickets. Travel
								smarter and fly elite.
							</p>
							<div className="footer__socialWrapper">
								<a className="footer__socialIconWrapper" href="#">
									<FaFacebookF />
								</a>
								<a className="footer__socialIconWrapper" href="#">
									<FaXTwitter />
								</a>
								<a className="footer__socialIconWrapper" href="#">
									<FaInstagram />
								</a>
								<a className="footer__socialIconWrapper" href="#">
									<FaLinkedinIn />
								</a>
							</div>
						</div>
						<div className="footer__middleRight">
							<div className="footer__middleInnerLinksWrapper">
								<p className="text-large">Company</p>
								<div className="footer__middleInnerLinks">
									<a className="footer__middleLink" href="#home">
										About Us
									</a>
									<a className="footer__middleLink" href="#destination">
										Partners
									</a>
									<a className="footer__middleLink" href="#tourplan">
										Customers
									</a>
									<a className="footer__middleLink" href="#about">
										Contact Us
									</a>
								</div>
							</div>

							<div className="footer__middleInnerLinksWrapper">
								<p className="text-large">Explore</p>
								<div className="footer__middleInnerLinks">
									<a className="footer__middleLink" href="#home">
										Resources
									</a>
									<a className="footer__middleLink" href="#destination">
										Blog
									</a>
									<a className="footer__middleLink" href="#tourplan">
										Documents
									</a>
								</div>
							</div>

							<div className="footer__middleInnerLinksWrapper">
								<p className="text-large">Community</p>
								<div className="footer__middleInnerLinks">
									<a className="footer__middleLink" href="#home">
										Community Central
									</a>
									<a className="footer__middleLink" href="#destination">
										Support
									</a>
									<a className="footer__middleLink" href="#tourplan">
										Help
									</a>
									<a className="footer__middleLink" href="#about">
										My Info
									</a>
								</div>
							</div>

							<div className="footer__middleInnerLinksWrapper">
								<p className="text-large">Extra Links</p>
								<div className="footer__middleInnerLinks">
									<a className="footer__middleLink" href="#home">
										Customer Support
									</a>
									<a className="footer__middleLink" href="#destination">
										Terms & Conditions
									</a>
									<a className="footer__middleLink" href="#tourplan">
										Privacy Policy
									</a>
									<a className="footer__middleLink" href="#about">
										Contact Us
									</a>
								</div>
							</div>
						</div>
					</div>
					<div className="footer__displayImgWrapper">
						<img
							src="/images/footer-display.png"
							alt="footer-display"
							className="img-cover"
						/>
					</div>
				</div>
			</div>
		</footer>
	);
};

export default Footer;
