'use client';

import React from 'react';
import Image from 'next/image';

const Header: React.FC = () => {
  return (
    <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-[#dbdfe6] dark:border-[#2d3748] bg-white dark:bg-[#1a202c] px-6 md:px-20 py-3 sticky top-0 z-50 transition-colors">
      <div className="flex items-center gap-3">
        <Image
          src="/Logo_agency.svg"
          alt="LowCode Agency"
          width={32}
          height={32}
          className="size-8"
        />
        <h2 className="text-lg font-bold leading-tight tracking-[-0.015em] text-[#111318] dark:text-white">LowCode Agency NDA Generator</h2>
      </div>
      <div className="hidden md:flex gap-6">
        <a href="https://lowcode.agency/" className="text-sm font-medium text-gray-500 hover:text-primary transition-colors">Home</a>
        <a href="https://lowcode.agency/case-studies" className="text-sm font-medium text-gray-500 hover:text-primary transition-colors">Case Studies</a>
      </div>
    </header>
  );
};

export default Header;
