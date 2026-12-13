import React, { useState, useEffect } from 'react';
import { 
  Compass, 
  Sparkles, 
  GraduationCap, 
  Award, 
  Check, 
  ArrowRight, 
  ArrowLeft, 
  X, 
  Layers,
  Search,
  BookOpen,
  Building2,
  Users
} from 'lucide-react';

export interface TourStep {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  icon: React.ReactNode;
  badge: string;
  tip: string;
}

interface PlatformTourGuideProps {
  isOpen: boolean;
  onClose: () => void;
  onComplete?: () => void;
}

const TOUR_STEPS: TourStep[] = [
  {
    id: 'sidebar-controls',
    title: 'Unified Institutional Navigation',
    subtitle: 'Command all campus tools from one clean sidebar',
    description: 'Access your public Institution Profile, Analytics & Course Builder, Accreditation Hub, Governance roster, Proctoring Audits, Academy Library, Integrations, and Settings from the left menu.',
    icon: <Layers className="w-8 h-8 text-emerald-400" />,
    badge: 'CORE NAVIGATION',
    tip: 'Use the Institution search bar at the top of the sidebar to jump across registered partner campuses.'
  },
  {
    id: 'analytics-builder',
    title: 'Analytics & Curriculum Builder',
    subtitle: 'Design accredited degrees and track institutional KPIs',
    description: 'Monitor enrollment telemetry, cohort completion rates, and revenue distributions, or launch the Course Builder to structure modules and NQF accreditation metadata.',
    icon: <GraduationCap className="w-8 h-8 text-cyan-400" />,
    badge: 'CURRICULUM OPS',
    tip: 'Click + Create Course in Analytics to draft and publish new institutional courses.'
  },
  {
    id: 'accreditation-hub',
    title: 'Accreditation Hub & Governance',
    subtitle: 'Issue verified student and faculty accreditation passes',
    description: 'Generate official Accreditation Codes for cohorts and teaching faculty, inspect active or revoked credentials, and manage campus permissions in Students & Faculty.',
    icon: <Award className="w-8 h-8 text-amber-400" />,
    badge: 'ACCREDITATION',
    tip: 'Open Accreditation Hub anytime to mint a pass and export the credential roster.'
  },
  {
    id: 'proctoring-library',
    title: 'Proctoring Audits & Academy Library',
    subtitle: 'Institutional compliance and repository access',
    description: 'Review remote examination integrity audits in Proctoring & Audits and administer digital archives in the Institutional Academy Library.',
    icon: <Building2 className="w-8 h-8 text-emerald-400" />,
    badge: 'COMPLIANCE & ARCHIVE',
    tip: 'Use Integrations and Settings to configure SSO, SIS sync, and custom campus domains.'
  }
];

export const PlatformTourGuide: React.FC<PlatformTourGuideProps> = ({ isOpen, onClose, onComplete }) => {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);

  useEffect(() => {
    if (isOpen) {
      setCurrentStepIndex(0);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const currentStep = TOUR_STEPS[currentStepIndex];
  const isFirstStep = currentStepIndex === 0;
  const isLastStep = currentStepIndex === TOUR_STEPS.length - 1;

  const handleNext = () => {
    if (isLastStep) {
      handleFinish();
    } else {
      setCurrentStepIndex(prev => prev + 1);
    }
  };

  const handlePrevious = () => {
    if (!isFirstStep) {
      setCurrentStepIndex(prev => prev - 1);
    }
  };

  const handleFinish = () => {
    try {
      localStorage.setItem('cognisacra_tour_completed', 'true');
    } catch (e) {
      // ignore
    }
    if (onComplete) onComplete();
    onClose();
  };

  const handleSkip = () => {
    try {
      localStorage.setItem('cognisacra_tour_completed', 'true');
    } catch (e) {
      // ignore
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-fade-in">
      <div 
        className="w-full max-w-xl rounded-2xl bg-[#0E131C] text-zinc-100 shadow-[0_20px_60px_rgba(0,0,0,0.8)] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Progress bar */}
        <div className="w-full h-1 bg-[#1A2230]">
          <div 
            className="h-full bg-emerald-500 transition-all duration-300"
            style={{ width: `${((currentStepIndex + 1) / TOUR_STEPS.length) * 100}%` }}
          />
        </div>

        {/* Modal Header */}
        <div className="p-6 pb-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 rounded bg-emerald-500/10 text-emerald-400 font-mono text-[11px] font-semibold tracking-wide">
              {currentStep.badge}
            </span>
            <span className="text-xs font-mono text-zinc-500">
              Step {currentStepIndex + 1} of {TOUR_STEPS.length}
            </span>
          </div>

          <button
            type="button"
            onClick={handleSkip}
            className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-[#151C28] transition"
            aria-label="Close tour"
          >
            <X size={18} />
          </button>
        </div>

        {/* Tour Body */}
        <div className="px-6 py-4 space-y-5">
          <div className="flex items-start gap-4">
            <div className="p-3.5 rounded-2xl bg-[#141B26] text-emerald-400 shrink-0 shadow-inner">
              {currentStep.icon}
            </div>
            <div className="space-y-1">
              <h3 className="text-xl font-bold font-serif text-white tracking-tight">
                {currentStep.title}
              </h3>
              <p className="text-xs font-mono text-emerald-400">
                {currentStep.subtitle}
              </p>
            </div>
          </div>

          <p className="text-sm text-zinc-300 font-sans leading-relaxed">
            {currentStep.description}
          </p>

          {/* Quick Tip Box - Minimalist borderless style */}
          <div className="p-3.5 rounded-xl bg-[#141B26] text-xs font-mono text-zinc-300 flex items-start gap-2.5">
            <span className="text-emerald-400 font-bold shrink-0">TIP:</span>
            <span>{currentStep.tip}</span>
          </div>

          {/* Step Dots indicator */}
          <div className="flex items-center justify-center gap-2 pt-2">
            {TOUR_STEPS.map((step, idx) => (
              <button
                key={step.id}
                type="button"
                onClick={() => setCurrentStepIndex(idx)}
                className={`h-1.5 rounded-full transition-all duration-200 ${
                  idx === currentStepIndex 
                    ? 'w-7 bg-emerald-500' 
                    : 'w-2 bg-zinc-700 hover:bg-zinc-500'
                }`}
                aria-label={`Go to step ${idx + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Footer Actions with Skip, Back, Next */}
        <div className="p-6 pt-4 bg-[#0A0E15] flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={handleSkip}
            className="px-4 py-2.5 rounded-xl text-xs font-mono text-zinc-400 hover:text-zinc-200 hover:bg-[#141B26] transition"
          >
            Skip Tour
          </button>

          <div className="flex items-center gap-2">
            {!isFirstStep && (
              <button
                type="button"
                onClick={handlePrevious}
                className="px-4 py-2.5 rounded-xl bg-[#141B26] hover:bg-[#1B2332] text-xs font-mono text-zinc-300 hover:text-white transition flex items-center gap-1.5"
              >
                <ArrowLeft size={14} />
                <span>Back</span>
              </button>
            )}

            <button
              type="button"
              onClick={handleNext}
              className="px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black text-xs font-mono font-bold transition flex items-center gap-2 shadow-lg shadow-emerald-500/20 active:scale-95"
            >
              <span>{isLastStep ? 'Get Started' : 'Next Step'}</span>
              {isLastStep ? <Check size={15} /> : <ArrowRight size={15} />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
