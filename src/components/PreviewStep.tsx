'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { ClientData, SignatureData } from '@/lib/types';
import SignatureCanvas from './SignatureCanvas';
import Turnstile from './Turnstile';

interface PreviewStepProps {
  clientData: ClientData;
  onBack: () => void;
  onSign: (sig: SignatureData, token: string) => void;
  isSubmitting: boolean;
}

const PreviewStep: React.FC<PreviewStepProps> = ({ clientData, onBack, onSign, isSubmitting }) => {
  const [signatureDataUrl, setSignatureDataUrl] = useState<string | null>(null);
  const [typedName, setTypedName] = useState('');
  const [token, setToken] = useState('');
  const [attempt, setAttempt] = useState(0);
  const [signMethod, setSignMethod] = useState<'draw' | 'type'>('draw');
  const today = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });

  // A token works once, so draw a new widget after each attempt.
  const submit = (sig: SignatureData) => {
    onSign(sig, token);
    setToken('');
    setAttempt((n) => n + 1);
  };

  const handleSign = () => {
    if (isSubmitting || !token) return;

    if (signMethod === 'draw' && signatureDataUrl) {
      submit({ dataUrl: signatureDataUrl, type: 'draw' });
    } else if (signMethod === 'type' && typedName.trim()) {
      submit({ dataUrl: '', type: 'type', typedName: typedName.trim() });
    }
  };

  return (
    <div className={`animate-fade-in space-y-8 ${isSubmitting ? 'pointer-events-none opacity-80' : ''}`}>
      <div className="flex flex-wrap gap-2 py-2">
        <button onClick={onBack} disabled={isSubmitting} className="text-[#616f89] dark:text-gray-400 text-sm font-medium hover:text-primary">NDA Generator</button>
        <span className="text-[#616f89] dark:text-gray-600 text-sm">/</span>
        <span className="text-primary dark:text-white text-sm font-medium">Review & Sign</span>
      </div>

      <div className="flex flex-wrap justify-between items-end gap-4">
        <div className="flex flex-col gap-2 max-w-2xl">
          <h1 className="text-[#111318] dark:text-white text-4xl font-black leading-tight tracking-[-0.033em]">Review & Sign your NDA</h1>
          <p className="text-[#616f89] dark:text-gray-400 text-base">Please review the terms below and provide your signature to finalize the agreement.</p>
        </div>
        <button
          onClick={onBack}
          disabled={isSubmitting}
          className="flex min-w-[120px] cursor-pointer items-center justify-center rounded-lg h-10 px-4 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-[#111318] dark:text-white text-sm font-bold shadow-sm hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors disabled:opacity-50"
        >
          <span className="material-symbols-outlined mr-2 text-lg">edit</span>
          Back to Edit
        </button>
      </div>

      <div className="flex flex-col gap-3">
        <div className="flex gap-6 justify-between">
          <p className="text-[#111318] dark:text-white text-sm font-medium">Step 2 of 3: Final Review</p>
          <p className="text-primary text-sm font-bold">{isSubmitting ? 'Processing...' : '66%'}</p>
        </div>
        <div className="rounded-full bg-gray-200 dark:bg-gray-800 h-2 overflow-hidden">
          <div className={`h-full bg-primary transition-all duration-1000 ${isSubmitting ? 'w-[90%] animate-pulse' : 'w-[66%]'}`}></div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 items-start relative">
        {/* Document Preview */}
        <div className="flex-1 w-full bg-white dark:bg-gray-900 rounded-xl shadow-2xl border border-gray-200 dark:border-gray-800 p-8 md:p-12 max-h-[800px] overflow-y-auto transition-colors">
          <div className="flex justify-between items-center border-b border-gray-100 dark:border-gray-800 pb-8 mb-8">
            <div className="flex items-center gap-2">
              <div className="size-8 bg-primary rounded-lg flex items-center justify-center text-white">
                <span className="material-symbols-outlined text-lg">description</span>
              </div>
              <span className="text-xs font-bold uppercase tracking-widest text-gray-400">Official Agreement</span>
            </div>
            <span className="text-xs text-gray-400">Ref: LCA-NDA-{new Date().getFullYear()}</span>
          </div>

          <article className="prose prose-sm dark:prose-invert max-w-none text-[#111318] dark:text-gray-300">
            <h2 className="text-2xl font-bold text-center mb-6 text-[#111318] dark:text-white">MUTUAL NON-DISCLOSURE AGREEMENT</h2>

            <p className="mb-4"><strong>Effective Date:</strong> {today}</p>

            <p className="mb-6"><strong>Parties:</strong></p>
            <ul className="list-none pl-0 mb-6">
              <li className="mb-2"><strong>LowCode Agency, LLC:</strong> 30 N Gould St Ste R, Sheridan, WY 82801</li>
              <li><strong>{clientData.companyName}:</strong> {clientData.address}</li>
            </ul>

            <h3 className="text-lg font-bold mt-8 mb-3">1. Purpose</h3>
            <p className="mb-4">
              The Parties wish to explore a potential business relationship regarding a software development project. In doing so, they may share &quot;Confidential Information&quot; (technical, financial, or business data).
            </p>

            <h3 className="text-lg font-bold mt-8 mb-3">2. Confidentiality Obligations</h3>
            <p className="mb-2">The Party receiving information (the &quot;Recipient&quot;) agrees to:</p>
            <ul className="list-disc pl-6 mb-4">
              <li>Use the information only to evaluate the potential project.</li>
              <li>Protect it with the same degree of care they use for their own secret data.</li>
              <li>Share it only with employees or agents who &quot;need to know&quot; and are bound by similar secrecy rules.</li>
            </ul>
            <p className="mb-4">
              <strong>Marking:</strong> Written info should be marked &quot;Confidential.&quot; Oral info should be identified as confidential at the time of disclosure and confirmed in writing within 30 days.
            </p>

            <h3 className="text-lg font-bold mt-8 mb-3">3. Exclusions</h3>
            <p className="mb-2">This Agreement does not apply to information that:</p>
            <ul className="list-disc pl-6 mb-4">
              <li>Is or becomes public through no fault of the Recipient.</li>
              <li>Was already known to the Recipient before disclosure.</li>
              <li>Is rightfully obtained from a third party without restrictions.</li>
              <li>Is independently developed without using the Disclosing Party&apos;s info.</li>
              <li>Is required to be disclosed by law (provided the Recipient gives the Discloser prompt notice to contest the order).</li>
            </ul>

            <h3 className="text-lg font-bold mt-8 mb-3">4. No Rights or Warranties</h3>
            <ul className="list-disc pl-6 mb-4">
              <li><strong>Ownership:</strong> No licenses or ownership rights are granted under this NDA.</li>
              <li><strong>&quot;As-Is&quot;:</strong> Information is provided &quot;as-is.&quot; Neither party guarantees the accuracy or completeness of the data provided.</li>
              <li><strong>No Commitment:</strong> This NDA does not obligate either party to enter into a contract or partnership.</li>
            </ul>

            <h3 className="text-lg font-bold mt-8 mb-3">5. Export Control & Indemnity</h3>
            <p className="mb-4">
              Recipient will not export any technical data received from the Discloser without complying with U.S. export laws (ITAR/EAR). Recipient agrees to indemnify the Discloser for any legal costs or fines resulting from a breach of this clause.
            </p>

            <h3 className="text-lg font-bold mt-8 mb-3">6. Non-Solicitation</h3>
            <p className="mb-4">
              For the duration of negotiations and one year following, neither party will actively solicit or hire the other party&apos;s employees involved in this project. (General public job postings are exempt).
            </p>

            <h3 className="text-lg font-bold mt-8 mb-3">7. Term and Survival</h3>
            <ul className="list-disc pl-6 mb-4">
              <li><strong>Agreement Duration:</strong> This Agreement expires one year from the Effective Date.</li>
              <li><strong>Protection Period:</strong> The obligation to keep information secret lasts for three years after the Agreement ends.</li>
              <li><strong>Survival:</strong> Sections 4, 5, and 6 survive any termination.</li>
            </ul>

            <h3 className="text-lg font-bold mt-8 mb-3">8. Remedies & Liability</h3>
            <ul className="list-disc pl-6 mb-4">
              <li><strong>Injunctions:</strong> Breach of this NDA may cause irreparable harm; therefore, parties may seek immediate court injunctions.</li>
              <li><strong>Damages:</strong> Neither party is liable for indirect or punitive damages, except in cases of intentional or reckless disclosure.</li>
              <li><strong>Legal Fees:</strong> The prevailing party in any dispute is entitled to recover reasonable attorney&apos;s fees.</li>
            </ul>

            <h3 className="text-lg font-bold mt-8 mb-3">9. Governing Law</h3>
            <p className="mb-4">
              This Agreement is governed by the laws of Sheridan, Wyoming.
            </p>

            <h3 className="text-lg font-bold mt-8 mb-3">10. Entire Agreement</h3>
            <p className="mb-8">
              This is the full agreement between the parties and can only be changed in a writing signed by both.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-16 pt-12 border-t border-gray-100 dark:border-gray-800">
              <div className="space-y-4">
                <p className="text-xs font-bold uppercase text-gray-500">LowCode Agency, LLC</p>
                <div className="h-16 flex items-end">
                  <Image
                    src="/signature.png"
                    alt="Jesus Vargas Signature"
                    width={200}
                    height={60}
                    className="max-h-full w-auto"
                  />
                </div>
                <div className="border-b border-gray-300 dark:border-gray-700 w-full"></div>
                <p className="text-sm">Jesus Vargas, Founder & CEO</p>
              </div>
              <div className="space-y-4">
                <p className="text-xs font-bold uppercase text-gray-500">{clientData.companyName}</p>
                <div className="h-16 flex items-end">
                  {signMethod === 'draw' && signatureDataUrl ? (
                    <img src={signatureDataUrl} alt="Signature" className="max-h-full" />
                  ) : signMethod === 'type' && typedName ? (
                    <span className="font-display italic text-2xl text-primary">{typedName}</span>
                  ) : (
                    <span className="italic text-gray-400">Signature Required</span>
                  )}
                </div>
                <div className="border-b border-gray-300 dark:border-gray-700 w-full"></div>
                <p className="text-sm font-medium">{clientData.fullName}, {clientData.jobTitle}</p>
              </div>
            </div>
          </article>
        </div>

        {/* Sidebar */}
        <div className="w-full lg:w-[380px] flex flex-col gap-6 sticky top-24">
          <div className="bg-white dark:bg-gray-900 rounded-xl p-6 border border-gray-200 dark:border-gray-800 shadow-sm transition-colors">
            <div className="flex items-center gap-2 mb-4">
              <span className="material-symbols-outlined text-primary">draw</span>
              <h3 className="font-bold text-lg">Sign Document</h3>
            </div>

            <div className="flex p-1 bg-gray-100 dark:bg-gray-800 rounded-lg mb-4">
              <button
                onClick={() => setSignMethod('draw')}
                disabled={isSubmitting}
                className={`flex-1 py-1.5 text-xs font-bold rounded-md transition-all ${signMethod === 'draw' ? 'bg-white dark:bg-gray-700 shadow-sm text-primary' : 'text-gray-500'}`}
              >
                Draw
              </button>
              <button
                onClick={() => setSignMethod('type')}
                disabled={isSubmitting}
                className={`flex-1 py-1.5 text-xs font-bold rounded-md transition-all ${signMethod === 'type' ? 'bg-white dark:bg-gray-700 shadow-sm text-primary' : 'text-gray-500'}`}
              >
                Type
              </button>
            </div>

            {signMethod === 'draw' ? (
              <SignatureCanvas onSave={setSignatureDataUrl} onClear={() => setSignatureDataUrl(null)} />
            ) : (
              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Type your full name"
                  value={typedName}
                  disabled={isSubmitting}
                  onChange={(e) => setTypedName(e.target.value)}
                  className="w-full px-4 py-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition-all italic text-xl font-display"
                />
              </div>
            )}

            <div className="mt-6 flex flex-col gap-3">
              <Turnstile key={attempt} onToken={setToken} />
              <button
                disabled={isSubmitting || !token || (signMethod === 'draw' ? !signatureDataUrl : !typedName.trim())}
                onClick={handleSign}
                className="w-full py-3 bg-primary text-white font-bold rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2 shadow-lg shadow-primary/20"
              >
                {isSubmitting ? (
                  <>
                    <div className="size-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    Processing...
                  </>
                ) : (
                  <>
                    <span className="material-symbols-outlined">send</span>
                    Sign & Finalize
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PreviewStep;
