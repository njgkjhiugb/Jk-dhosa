import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';

// Layout components
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import LoadingScreen from './components/ui/LoadingScreen';
import CursorGlow from './components/ui/CursorGlow';

// Lazy loaded pages
const Home = lazy(() => import('./pages/Home'));
const Menu = lazy(() => import('./pages/Menu'));
const Gallery = lazy(() => import('./pages/Gallery'));
const About = lazy(() => import('./pages/About'));
const Reviews = lazy(() => import('./pages/Reviews'));
const Contact = lazy(() => import('./pages/Contact'));
const AdminLogin = lazy(() => import('./pages/admin/Login'));
const AdminDashboard = lazy(() => import('./pages/admin/Dashboard'));

const PageTransition = ({ children }: { children: React.ReactNode }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -20 }}
    transition={{ duration: 0.5, ease: "easeOut" }}
  >
    {children}
  </motion.div>
);

function AppRoutes() {
  const location = useLocation();
  const isAdminPath = location.pathname.startsWith('/admin');

  return (
    <div className="min-h-screen flex flex-col">
      <CursorGlow />
      {!isAdminPath && <Navbar />}
      
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <Routes location={location}>
            <Route path="/" element={<PageTransition><Suspense fallback={<LoadingScreen />}><Home /></Suspense></PageTransition>} />
            <Route path="/menu" element={<PageTransition><Suspense fallback={<LoadingScreen />}><Menu /></Suspense></PageTransition>} />
            <Route path="/gallery" element={<PageTransition><Suspense fallback={<LoadingScreen />}><Gallery /></Suspense></PageTransition>} />
            <Route path="/about" element={<PageTransition><Suspense fallback={<LoadingScreen />}><About /></Suspense></PageTransition>} />
            <Route path="/reviews" element={<PageTransition><Suspense fallback={<LoadingScreen />}><Reviews /></Suspense></PageTransition>} />
            <Route path="/contact" element={<PageTransition><Suspense fallback={<LoadingScreen />}><Contact /></Suspense></PageTransition>} />
            
            {/* Admin Routes */}
            <Route path="/admin" element={<PageTransition><Suspense fallback={<LoadingScreen />}><AdminLogin /></Suspense></PageTransition>} />
            <Route path="/admin/dashboard/*" element={<PageTransition><Suspense fallback={<LoadingScreen />}><AdminDashboard /></Suspense></PageTransition>} />
          </Routes>
        </AnimatePresence>
      </main>

      {!isAdminPath && <Footer />}
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <AppRoutes />
    </Router>
  );
}

