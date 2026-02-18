import Footer from "./components/layout/Footer";
import Header from "./components/layout/Header";
import Explore from "./components/sections/Explore";
import Hero from "./components/sections/Hero";
import Popular from "./components/sections/Popular";
import Trust from "./components/sections/Trust";

function App() {
	return (
		<>
			<Header />
			<Hero />
			<Trust />
			<Popular />
			<Explore />
			<Footer />
		</>
	);
}

export default App;
