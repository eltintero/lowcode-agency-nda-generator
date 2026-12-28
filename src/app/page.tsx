'use client';

import React, { useRef, useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FormStep from '@/components/FormStep';
import PreviewStep from '@/components/PreviewStep';
import SuccessStep from '@/components/SuccessStep';
import { AppStep, ClientData, SignatureData } from '@/lib/types';

export default function Home() {
  const [step, setStep] = useState<AppStep>(AppStep.FORM);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const submitting = useRef(false);
  const [error, setError] = useState<string | null>(null);
  const [clientData, setClientData] = useState<ClientData>({
    fullName: '',
    companyName: '',
    jobTitle: '',
    email: '',
    address: '',
  });

  const handleFormSubmit = (data: ClientData) => {
    setClientData(data);
    setStep(AppStep.PREVIEW);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSignatureComplete = async (sig: SignatureData, turnstileToken: string) => {
    if (submitting.current) return;
    submitting.current = true;
    setIsSubmitting(true);
    setError(null);

    try {
      const response = await fetch('/api/sign', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          clientData,
          signature: sig,
          turnstileToken,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Failed to process signature');
      }

      setStep(AppStep.SUCCESS);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      console.error('Submission failed', err);
      setError(err instanceof Error ? err.message : 'An unexpected error occurred. Please try again.');
    } finally {
      submitting.current = false;
      setIsSubmitting(false);
    }
  };

  const handleBackToEdit = () => {
    setStep(AppStep.FORM);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReset = () => {
    setClientData({ fullName: '', companyName: '', jobTitle: '', email: '', address: '' });
    setStep(AppStep.FORM);
    setError(null);
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-grow container mx-auto max-w-[1200px] px-6 py-12">
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-600 rounded-lg flex items-center gap-3 animate-shake">
            <span className="material-symbols-outlined">error</span>
            <p className="text-sm font-medium">{error}</p>
            <button onClick={() => setError(null)} className="ml-auto text-red-400 hover:text-red-600">
              <span className="material-symbols-outlined">close</span>
            </button>
          </div>
        )}

        {step === AppStep.FORM && (
          <FormStep
            initialData={clientData}
            onSubmit={handleFormSubmit}
          />
        )}

        {step === AppStep.PREVIEW && (
          <PreviewStep
            clientData={clientData}
            onBack={handleBackToEdit}
            onSign={handleSignatureComplete}
            isSubmitting={isSubmitting}
          />
        )}

        {step === AppStep.SUCCESS && (
          <SuccessStep
            clientData={clientData}
            onReset={handleReset}
          />
        )}
      </main>

      <Footer />
    </div>
  );
}
