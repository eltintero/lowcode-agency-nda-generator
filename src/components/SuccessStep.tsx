'use client';

import React from 'react';
import { ClientData } from '@/lib/types';

interface SuccessStepProps {
  clientData: ClientData;
  onReset: () => void;
}

const SuccessStep: React.FC<SuccessStepProps> = ({ clientData, onReset }) => {
  return (
    <div className="animate-fade-in flex flex-col items-center justify-center py-12">
      <div className="max-w-[640px] w-full bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-xl shadow-2xl overflow-hidden transition-colors">
        <div className="pt-10 pb-4 text-center">
          <div className="inline-flex items-center justify-center size-16 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-full mb-6">
            <span className="material-symbols-outlined text-[40px]">check_circle</span>
          </div>
          <h4 className="text-primary text-sm font-bold uppercase tracking-wider px-4">Agreement Signed</h4>
          <h1 className="text-[#111318] dark:text-white tracking-tight text-[32px] md:text-[36px] font-bold leading-tight px-6 pb-3 pt-4">
            You&apos;re all set!
          </h1>
        </div>

        <div className="bg-primary/5 dark:bg-primary/10 mx-6 md:mx-10 rounded-xl p-6 md:p-8 flex flex-col items-center border border-primary/10 mt-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="size-12 bg-white dark:bg-gray-800 rounded-lg flex items-center justify-center shadow-sm">
              <span className="material-symbols-outlined text-green-500 text-3xl">mark_email_read</span>
            </div>
            <div className="text-left">
              <p className="text-sm font-bold text-[#111318] dark:text-white">NDA Sent Successfully</p>
              <p className="text-xs text-[#616f89] dark:text-white/40">Check your inbox at {clientData.email}</p>
            </div>
          </div>
          <p className="text-sm text-center text-[#616f89] dark:text-gray-400">
            A copy of your signed NDA has been emailed to you and the LowCode Agency team.
          </p>
        </div>

        <div className="mt-10 mb-6 px-4">
          <div className="relative overflow-hidden rounded-xl border border-dashed border-primary/30 bg-primary/5 dark:bg-primary/5 p-8 text-center">
            <h3 className="text-xl font-bold text-[#111318] dark:text-white mb-2">Next Step: Discovery Call</h3>
            <p className="text-sm text-[#616f89] dark:text-white/60 mb-8 px-4 leading-relaxed">
              Our team will review the NDA and reach out within 24 hours to discuss your project.
            </p>
            <a
              href="https://calendly.com/lowcode-agency/discovery"
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full md:w-auto mx-auto min-w-[240px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-6 bg-primary text-white gap-2 text-base font-bold leading-normal tracking-[0.015em] hover:bg-blue-700 transition-all"
            >
              <span className="material-symbols-outlined">calendar_today</span>
              <span>Schedule a Call</span>
            </a>
          </div>
        </div>

        <div className="text-center pb-10">
          <button
            onClick={onReset}
            className="text-[#616f89] dark:text-white/40 text-sm font-medium hover:text-primary flex items-center justify-center gap-1 transition-colors mx-auto"
          >
            <span className="material-symbols-outlined text-sm">refresh</span>
            Start a new agreement
          </button>
        </div>
      </div>
    </div>
  );
};

export default SuccessStep;
