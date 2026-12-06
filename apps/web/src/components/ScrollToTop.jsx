import { useLocation } from 'react-router-dom';
import { useLayoutEffect } from 'react';

const ScrollToTop = () => {
    const { pathname, hash } = useLocation();

    useLayoutEffect(() => {
        if (hash) {
            const id = hash.slice(1);
            const target = document.getElementById(id);

            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                return undefined;
            }

            // Lazy pages mount after this runs: wait (up to ~2s) for the target.
            window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
            let frame;
            const until = performance.now() + 2000;
            const look = () => {
                const el = document.getElementById(id);
                if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                else if (performance.now() < until) frame = requestAnimationFrame(look);
            };
            frame = requestAnimationFrame(look);
            return () => cancelAnimationFrame(frame);
        }

        window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
        return undefined;
    }, [pathname, hash]);

    return null;
}

export default ScrollToTop;

export { ScrollToTop };
