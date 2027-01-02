import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { getServiceDetail } from '../data/servicesData';
import { getServiceAreaDetail, serviceAreasHubSeo } from '../data/serviceAreasData';
import { getBlogBySlug } from '../data/blogs';
import { blogHubSeo } from '../data/blogSeoData';

export default function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    // Remove any prerendered static route <head> tags once React handles routing
    document.head
      .querySelectorAll('[data-static-route="true"]')
      .forEach((node) => node.remove());

    // 1. Scroll to top or anchor element
    if (hash) {
      const id = hash.replace('#', '');
      const timer = setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
      return () => clearTimeout(timer);
    } else {
      window.scrollTo(0, 0);
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    }

    // 2. Dynamic Document Title Handler for all routes
    if (pathname === '/') {
      document.title = "Calgary Roofing Contractor | AeroDome Roofing";
    } else if (pathname === '/about' || pathname === '/about-us') {
      document.title = "About AeroDome | Calgary Roofing Company Since 2011";
    } else if (pathname === '/services') {
      document.title = "Roofing Services Calgary | Repair & Replacement | AeroDome";
    } else if (pathname.startsWith('/services/')) {
      const serviceId = pathname.replace('/services/', '');
      const service = getServiceDetail(serviceId);
      if (service && service.seo?.title) {
        document.title = service.seo.title;
      } else {
        document.title = "Service Not Found | AeroDome Roofing";
      }
    } else if (
      pathname === '/gallery' ||
      pathname === '/our-work' ||
      pathname === '/portfolio' ||
      pathname === '/case-studies'
    ) {
      document.title = "Roofing Projects Calgary | Photo Gallery | AeroDome";
    } else if (pathname === '/service-areas') {
      document.title = serviceAreasHubSeo.title;
    } else if (pathname.startsWith('/service-areas/')) {
      const areaSlug = pathname.replace('/service-areas/', '');
      const area = getServiceAreaDetail(areaSlug);
      if (area && area.seo?.title) {
        document.title = area.seo.title;
      } else if (area) {
        document.title = `${area.city || area.fullName} Roofing Services | AeroDome Roofing`;
      } else {
        document.title = "Service Area | AeroDome Roofing";
      }
    } else if (pathname === '/blog' || pathname === '/blogs') {
      document.title = blogHubSeo.title;
    } else if (pathname.startsWith('/blog/') || pathname.startsWith('/blogs/')) {
      const slug = pathname.replace(/^\/blogs?\//, '');
      const post = getBlogBySlug(slug);
      if (post && post.title) {
        document.title = `${post.title} | AeroDome Roofing Calgary`;
      } else {
        document.title = "Roofing Guide | AeroDome Roofing Calgary";
      }
    } else if (pathname === '/contact' || pathname === '/contact-us') {
      document.title = "Contact Calgary Roofing Contractor | AeroDome Roofing";
    } else if (pathname === '/navigation' || pathname === '/nav' || pathname === '/sitemap') {
      document.title = "Site Directory & Navigation | AeroDome Roofing Calgary";
    } else {
      document.title = "AeroDome Roofing Calgary | Professional Roofing Contractor";
    }
  }, [pathname, hash]);

  return null;
}
