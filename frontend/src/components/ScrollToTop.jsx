import { useEffect } from "react";
import { useLocation, useNavigationType } from "react-router-dom";

const ScrollToTop = () => {

    const location = useLocation();
    const navigationType = useNavigationType();

    useEffect(() => {

        const scrollKey = `scroll-${location.key}`;

        if (navigationType === "POP") {

            const savedPosition = sessionStorage.getItem(scrollKey);

            if (savedPosition !== null) {
                window.scrollTo(0, Number(savedPosition));
            } else {
                window.scrollTo(0, 0);
            }

        } else {

            window.scrollTo(0, 0);

        }

    }, [location.key, navigationType]);

    useEffect(() => {

        const saveScrollPosition = () => {

            sessionStorage.setItem(
                `scroll-${location.key}`,
                window.scrollY.toString()
            );

        };

        window.addEventListener("scroll", saveScrollPosition, {
            passive: true
        });

        return () => {
            window.removeEventListener("scroll", saveScrollPosition);
        };

    }, [location.key]);

    return null;
};

export default ScrollToTop;