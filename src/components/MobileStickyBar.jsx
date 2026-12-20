import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, ChevronRight } from 'lucide-react';

export default function MobileStickyBar() {
  return (
    <div className="mobile-sticky-bar">
      <div className="mobile-sticky-inner">
        <a href="tel:+1333456789" className="mobile-sticky-btn mobile-call-btn">
          <Phone size={18} />
          <span>CALL NOW</span>
        </a>
        <Link 
          to="/contact" 
          className="mobile-sticky-btn mobile-estimate-btn"
        >
          <span>GET AN ESTIMATE</span>
          <ChevronRight size={18} />
        </Link>
      </div>
    </div>
  );
}
