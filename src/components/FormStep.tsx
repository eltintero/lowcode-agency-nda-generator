'use client';

import React, { useState } from 'react';
import { ClientData } from '@/lib/types';

interface FormStepProps {
  initialData: ClientData;
  onSubmit: (data: ClientData) => void;
}

const FormStep: React.FC<FormStepProps> = ({ initialData, onSubmit }) => {
  const [formData, setFormData] = useState<ClientData>(initialData);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="animate-fade-in">
      <div className="mb-12">
        <h1 className="text-[#111318] dark:text-white text-4xl md:text-5xl font-black leading-tight tracking-[-0.033em]">Generate your NDA</h1>
        <p className="text-[#616f89] dark:text-gray-400 text-lg mt-3">Protect your intellectual property with a professional non-disclosure agreement in minutes.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-5 space-y-8">
          <div className="bg-primary/5 dark:bg-primary/10 rounded-xl p-8 border border-primary/10">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
              <span className="material-symbols-outlined text-primary">info</span>
              How it works
            </h2>
            <div className="space-y-6">
              {[
                { step: 1, title: 'Enter Details', desc: 'Provide your basic contact and company information for the contract.', active: true },
                { step: 2, title: 'Review Terms', desc: 'Our system generates a secure legal draft based on industry standards.', active: false },
                { step: 3, title: 'Digital Signature', desc: 'Sign instantly and receive your PDF copy via email.', active: false },
              ].map((item) => (
                <div key={item.step} className="flex gap-4">
                  <div className={`flex-none flex items-center justify-center size-10 rounded-full font-bold transition-colors ${item.active ? 'bg-primary text-white' : 'bg-primary/20 text-primary'}`}>
                    {item.step}
                  </div>
                  <div className="flex flex-col gap-1">
                    <h3 className="font-bold">{item.title}</h3>
                    <p className="text-sm text-[#616f89] dark:text-gray-400">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 p-4 rounded-lg bg-white dark:bg-gray-800 shadow-sm border border-[#dbdfe6] dark:border-gray-700">
              <p className="text-xs uppercase font-bold tracking-wider text-[#616f89] dark:text-gray-500 mb-2">Agency Partner</p>
              <div className="flex items-center gap-3">
                <div className="size-8 rounded bg-primary/10 flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined text-lg">verified_user</span>
                </div>
                <div>
                  <p className="font-bold text-sm">LowCode Agency, LLC</p>
                  <p className="text-xs text-[#616f89]">Pre-filled as Counterparty</p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4 px-4 text-[#616f89] dark:text-gray-400">
            <span className="material-symbols-outlined text-sm">lock</span>
            <p className="text-sm">Secure 256-bit encrypted connection</p>
          </div>
        </div>

        <div className="lg:col-span-7 bg-white dark:bg-[#1a202c] rounded-xl shadow-xl shadow-black/5 p-8 border border-[#dbdfe6] dark:border-gray-700 transition-colors">
          <h3 className="text-2xl font-bold mb-8">Contract Information</h3>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <label className="flex flex-col gap-2">
                <span className="text-sm font-semibold text-[#111318] dark:text-gray-200">Full Name</span>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-xl">person</span>
                  <input
                    required
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-3 bg-white dark:bg-gray-800 border border-[#dbdfe6] dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition-all text-base outline-none dark:text-white"
                    placeholder="e.g. Johnathan Doe"
                    type="text"
                  />
                </div>
              </label>
              <label className="flex flex-col gap-2">
                <span className="text-sm font-semibold text-[#111318] dark:text-gray-200">Company Name</span>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-xl">corporate_fare</span>
                  <input
                    required
                    name="companyName"
                    value={formData.companyName}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-3 bg-white dark:bg-gray-800 border border-[#dbdfe6] dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition-all text-base outline-none dark:text-white"
                    placeholder="e.g. Acme Corp"
                    type="text"
                  />
                </div>
              </label>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <label className="flex flex-col gap-2">
                <span className="text-sm font-semibold text-[#111318] dark:text-gray-200">Job Title</span>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-xl">badge</span>
                  <input
                    required
                    name="jobTitle"
                    value={formData.jobTitle}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-3 bg-white dark:bg-gray-800 border border-[#dbdfe6] dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition-all text-base outline-none dark:text-white"
                    placeholder="e.g. Operations Manager"
                    type="text"
                  />
                </div>
              </label>
              <label className="flex flex-col gap-2">
                <span className="text-sm font-semibold text-[#111318] dark:text-gray-200">Work Email Address</span>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-xl">mail</span>
                  <input
                    required
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-3 bg-white dark:bg-gray-800 border border-[#dbdfe6] dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition-all text-base outline-none dark:text-white"
                    placeholder="john@company.com"
                    type="email"
                  />
                </div>
              </label>
            </div>

            <label className="flex flex-col gap-2">
              <span className="text-sm font-semibold text-[#111318] dark:text-gray-200">Company Address</span>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-xl">location_on</span>
                <input
                  required
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  className="w-full pl-10 pr-4 py-3 bg-white dark:bg-gray-800 border border-[#dbdfe6] dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition-all text-base outline-none dark:text-white"
                  placeholder="e.g. 123 Business Way, San Francisco, CA"
                  type="text"
                />
              </div>
            </label>

            <div className="p-4 bg-background-light dark:bg-gray-800/50 rounded-lg border border-dashed border-gray-300 dark:border-gray-600">
              <div className="flex items-start gap-3">
                <span className="material-symbols-outlined text-primary mt-0.5">check_circle</span>
                <div>
                  <p className="text-sm font-bold">Party 2: LowCode Agency, LLC</p>
                  <p className="text-xs text-[#616f89] dark:text-gray-400 mt-1 leading-relaxed">By proceeding, you agree that LowCode Agency&apos;s business registration and address are pre-filled for your convenience in the final contract.</p>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-[#dbdfe6] dark:border-gray-700 flex flex-col md:flex-row items-center justify-between gap-4">
              <p className="text-xs text-[#616f89] dark:text-gray-400 max-w-xs">
                By clicking generate, you agree to our Terms of Service and Privacy Policy.
              </p>
              <button
                type="submit"
                className="w-full md:w-auto min-w-[200px] flex items-center justify-center gap-2 bg-primary text-white font-bold py-4 px-8 rounded-lg hover:bg-primary/90 transition-all shadow-lg shadow-primary/25 active:scale-95"
              >
                Generate Preview
                <span className="material-symbols-outlined">arrow_forward</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default FormStep;
