import React, { useState } from 'react';
import { Check, Copy, FileText, X } from 'lucide-react';
import { PROFILE, EXPERIENCE, FLAGSHIP_ARCHITECTURES } from '../data/portfolioData';

interface ExecutiveReportModalProps {
  open: boolean;
  onClose: () => void;
  theme: 'dark' | 'light';
}

export const ExecutiveReportModal: React.FC<ExecutiveReportModalProps> = ({
  open,
  onClose,
  theme,
}) => {
  const [copied, setCopied] = useState(false);
  const isDark = theme === 'dark';

  if (!open) return null;

  const plainReport = [
    `Mula Ram — Tech Lead & AI/ML Engineer`,
    `Experience: ${PROFILE.experienceYears} | Education: ${PROFILE.education}, ${PROFILE.institution}`,
    `Links: ${PROFILE.links.linkedin} | ${PROFILE.links.githubPersonal} | ${PROFILE.links.vercel} | ${PROFILE.links.githubPages}`,
    `Production Apps: TAG Connect (${PROFILE.links.tagConnectPlay}) | TAG Recruit (${PROFILE.links.tagRecruitWeb})`,
    ``,
    `Summary:`,
    PROFILE.summary,
    ``,
    `Architecture Case Studies:`,
    ...FLAGSHIP_ARCHITECTURES.map(
      (a) => `- ${a.name} (${a.org}): ${a.headlineMetric} — ${a.summary}`
    ),
    ``,
    `Experience Highlights:`,
    ...EXPERIENCE.map(
      (e) => `- ${e.role} @ ${e.company} (${e.period}): ${e.achievements[0]}`
    ),
  ].join('\n');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(plainReport);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className={`max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-xl border p-6 sm:p-8 ${
          isDark
            ? 'border-stone-700 bg-[#15171A] text-stone-100'
            : 'border-stone-200 bg-[#FAF9F6] text-stone-900'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className={`flex items-start justify-between gap-4 border-b pb-4 ${
            isDark ? 'border-stone-800' : 'border-stone-200'
          }`}
        >
          <div className="flex items-center gap-2.5">
            <span
              className={`flex h-9 w-9 items-center justify-center rounded-md border ${
                isDark
                  ? 'border-stone-700 bg-stone-900 text-teal-400'
                  : 'border-stone-300 bg-white text-teal-700'
              }`}
            >
              <FileText className="h-4 w-4" />
            </span>
            <div>
              <h3 className="font-editorial text-lg font-medium">
                Resume &amp; Architecture Brief
              </h3>
              <p className="font-mono text-xs text-stone-500">
                Sanitized summary · Copyable plain text
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopy}
              className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-medium cursor-pointer ${
                isDark
                  ? 'border-stone-700 bg-stone-800 text-stone-200 hover:border-stone-500'
                  : 'border-stone-300 bg-white text-stone-800 hover:border-stone-400'
              }`}
            >
              {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              {copied ? 'Copied' : 'Copy Brief'}
            </button>
            <button
              onClick={onClose}
              className={`rounded-md border p-1.5 cursor-pointer ${
                isDark
                  ? 'border-stone-700 text-stone-400 hover:text-white'
                  : 'border-stone-300 text-stone-500 hover:text-stone-900'
              }`}
              aria-label="Close resume brief"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <pre
          className={`mt-5 whitespace-pre-wrap rounded-lg border p-4 font-mono text-xs leading-relaxed ${
            isDark
              ? 'border-stone-800 bg-stone-950/70 text-stone-300'
              : 'border-stone-200 bg-white text-stone-700'
          }`}
        >
          {plainReport}
        </pre>
      </div>
    </div>
  );
};
