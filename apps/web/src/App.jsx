import React, { Suspense, lazy } from 'react';
import { Navigate, Route, Routes, BrowserRouter as Router } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop';
import PauseOffscreen from './components/PauseOffscreen';
import HomePage from './pages/HomePage';
import { HACKATHON_URL } from './data/site';

// The home page ships in the main bundle; every other page loads on demand.
const LabsPage = lazy(() => import('./pages/LabsPage'));
const AgencyPage = lazy(() => import('./pages/AgencyPage'));
const CareersPage = lazy(() => import('./pages/CareersPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));

function PageFallback() {
    return (
        <div className="flex min-h-screen items-center justify-center bg-white" role="status" aria-label="Loading">
            <span className="h-10 w-10 animate-spin rounded-full border-[3px] border-tone-blue border-t-tone-blue-deep" />
        </div>
    );
}

// /blog is a separate Astro app (apps/blog) on the same domain. The old /admin
// post editor is now its Decap CMS writer's desk at /blog/admin.
function ToBlogAdmin() {
    window.location.replace('/blog/admin');
    return <PageFallback />;
}

// aiyatra.io/hackathon is a short, shareable link to the hackathon site.
function ToHackathon() {
    window.location.replace(HACKATHON_URL);
    return <PageFallback />;
}

function App() {
    // Served from "/" (custom domain + Vercel).
    // Vite injects the build's base as import.meta.env.BASE_URL, so the
    // router matches with zero per-host configuration.
    const base = import.meta.env.BASE_URL || '/';
    const basename = base.replace(/\/+$/, '') || '/';
    return (
        <Router basename={basename}>
            <ScrollToTop />
            <PauseOffscreen />
            <Suspense fallback={<PageFallback />}>
            <Routes>
                <Route path="/" element={<HomePage />} />
                {/* The Student Ambassador Program is retired; old links land on the home page. */}
                <Route path="/ambassadors" element={<Navigate to="/" replace />} />
                <Route path="/labs" element={<LabsPage />} />
                <Route path="/agency" element={<AgencyPage />} />
                <Route path="/careers" element={<CareersPage />} />
                <Route path="/admin" element={<ToBlogAdmin />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/hackathon" element={<ToHackathon />} />
            </Routes>
            </Suspense>
        </Router>
    );
}

export default App;
