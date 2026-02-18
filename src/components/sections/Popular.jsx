import PopularSlider from "../ui/PopularSlider";

const Popular = () => {
	return (
		<div className="section section-padding-global">
			<div className="container">
				<div className="popular__wrapper">
					<h2 className="h2">Most Popular Airlines</h2>
					<p className="text-normal">
						The world's leading airlines offer top-notch service, ensuring
						memorable travel experience for passengers.
					</p>
					<PopularSlider />
				</div>
			</div>
		</div>
	);
};

export default Popular;
