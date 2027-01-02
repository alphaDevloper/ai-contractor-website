import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

// Layout & Global Components
import TopBar from './components/TopBar';
import Header from './components/Header';
import Footer from './components/Footer';
import MobileStickyBar from './components/MobileStickyBar';
import ScrollToTop from './components/ScrollToTop';
import ScrollToTopButton from './components/ScrollToTopButton';

// Application Pages
import HomePage from './pages/HomePage';
import AboutPage from './components/AboutPage';
import ServicesPage from './pages/ServicesPage';
import ServiceDetailPage from './pages/ServiceDetailPage';
import GalleryPage from './pages/GalleryPage';
import ServiceAreasPage from './pages/ServiceAreasPage';
import ServiceAreaDetailPage from './pages/ServiceAreaDetailPage';
import NavigationPage from './pages/NavigationPage';
import BlogPage from './pages/BlogPage';
import BlogDetailPage from './pages/BlogDetailPage';
import ContactPage from './pages/ContactPage';
import { Analytics } from "@vercel/analytics/react"

export default function App() {
  return (
    <BrowserRouter>
      <div className="app-layout">
        {/* Automatic Scroll-to-Top and Dynamic Document Title */}
        <ScrollToTop />

        {/* Top Announcement Bar */}
        <TopBar />

        {/* Main Navbar */}
        <Header />

        {/* Central Application Routes */}
        <main>
          <Routes>
            {/* Home */}
            <Route path="/" element={<HomePage />} />

            {/* About */}
            <Route path="/about" element={<AboutPage />} />
            <Route path="/about-us" element={<AboutPage />} />

            {/* Services Hub & Detail Pages */}
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/services/:serviceId" element={<ServiceDetailPage />} />

            {/* Gallery & Portfolio */}
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/our-work" element={<GalleryPage />} />
            <Route path="/portfolio" element={<GalleryPage />} />
            <Route path="/case-studies" element={<GalleryPage />} />

            {/* Service Areas */}
            <Route path="/service-areas" element={<ServiceAreasPage />} />
            <Route path="/service-areas/:areaSlug" element={<ServiceAreaDetailPage />} />

            {/* Blog & Articles */}
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/blog/:slug" element={<BlogDetailPage />} />

            {/* Contact */}
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/contact-us" element={<ContactPage />} />

            {/* Sitemap & Navigation Directory */}
            <Route path="/navigation" element={<NavigationPage />} />
            <Route path="/nav" element={<NavigationPage />} />
            <Route path="/sitemap" element={<NavigationPage />} />

            {/* Redirects */}
            <Route path="/financing" element={<Navigate to="/#financing" replace />} />
            <Route path="/resources" element={<Navigate to="/blog" replace />} />

            {/* Catch-all */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        {/* Footer */}
        <Footer />

        {/* Mobile Sticky Bar */}
        <MobileStickyBar />

        {/* Floating Scroll to Top */}
        <ScrollToTopButton />
        <Analytics/>
      </div>
    </BrowserRouter>
  );
}
