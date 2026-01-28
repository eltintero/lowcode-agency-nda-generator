'use client';

import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white dark:bg-[#1a202c] border-t border-[#dbdfe6] dark:border-gray-800 py-10 transition-colors">
      <div className="max-w-[1200px] mx-auto px-6 flex flex-col md:row justify-between items-center gap-6 md:flex-row">
        <div className="flex items-center gap-2 text-[#616f89]">
          <span className="material-symbols-outlined text-sm">copyright</span>
          <p className="text-sm">{new Date().getFullYear()} LowCode Agency. All rights reserved.</p>
        </div>
        <div className="flex gap-6">
          <a className="text-sm text-[#616f89] hover:text-primary transition-colors" href="https://lowcode.agency/privacy">Privacy Policy</a>
          <a className="text-sm text-[#616f89] hover:text-primary transition-colors" href="https://lowcode.agency/terms">Terms of Use</a>
          <a className="text-sm text-[#616f89] hover:text-primary transition-colors" href="https://lowcode.agency/contact">Contact</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
