import React, {
	createContext,
	useContext,
	useEffect,
	useRef,
	useState,
} from "react";
import Lenis from "lenis";

const LenisContext = createContext(null);

export function useLenis() {
	return useContext(LenisContext);
}

export default function LenisProvider({ children }) {
	const lenisRef = useRef(null);
	const rafId = useRef(null);
	const [lenis, setLenis] = useState(null);

	useEffect(() => {
		const l = new Lenis({
			duration: 1.1,
			smoothWheel: true,
			smoothTouch: false,
		});

		lenisRef.current = l;
		setLenis(l);

		const raf = (time) => {
			l.raf(time);
			rafId.current = requestAnimationFrame(raf);
		};
		rafId.current = requestAnimationFrame(raf);

		return () => {
			if (rafId.current) cancelAnimationFrame(rafId.current);
			l.destroy();
			lenisRef.current = null;
			setLenis(null);
		};
	}, []);

	return (
		<LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>
	);
}
