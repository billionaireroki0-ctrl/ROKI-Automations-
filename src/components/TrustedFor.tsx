import React, { useState } from 'react';
import { Activity, Baby, Eye, FlaskConical, HeartPulse, Stethoscope } from 'lucide-react';

interface ClinicSpecialty {
  name: string;
  icon: React.ComponentType<{ className?: string }>;
  example: string;
}

const CLINIC_SPECIALTIES: ClinicSpecialty[] = [
  {
    name: 'Medical Clinics',
    icon: Stethoscope,
    example: 'Qualifies symptoms, urgency, SHA or insurance cover, and books patient consultations automatically.',
  },
  {
    name: 'Dental Clinics',
    icon: HeartPulse,
    example: 'Screens tooth pain urgency, cleaning or extraction needs, and confirms dental chair slots 24/7.',
  },
  {
    name: 'Eye Clinics',
    icon: Eye,
    example: 'Answers consultation and lens pricing, checks insurance cover, and schedules optometrist exams.',
  },
  {
    name: 'Physio Clinics',
    icon: Activity,
    example: 'Qualifies injury type, session urgency, and recurring therapy availability before booking.',
  },
  {
    name: 'Maternity & Pediatrics',
    icon: Baby,
    example: 'Handles antenatal and child checkup enquiries around the clock with SHA verification and reminders.',
  },
  {
    name: 'Diagnostic & Labs',
    icon: FlaskConical,
    example: 'Confirms test prep instructions, turnaround times, and books morning lab sample slots.',
  },
];

export function TrustedFor() {
  const [selectedSpecialty, setSelectedSpecialty] = useState<string>('Medical Clinics');
  const active =
    CLINIC_SPECIALTIES.find((item) => item.name === selectedSpecialty) ?? CLINIC_SPECIALTIES[0];

  return (
    <section className="bg-neutral-50 border-b border-neutral-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-3">
              Trusted For Clinics
            </p>
            <div
              className="flex flex-wrap items-center gap-2.5"
              role="tablist"
              aria-label="Clinic specialties we serve"
            >
              {CLINIC_SPECIALTIES.map((specialty) => {
                const Icon = specialty.icon;
                const isSelected = specialty.name === selectedSpecialty;
                return (
                  <button
                    key={specialty.name}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedSpecialty(specialty.name)}
                    className={`inline-flex items-center gap-2 min-h-[40px] px-4 py-2 rounded-full text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00C853] ${
                      isSelected
                        ? 'bg-[#141916] text-white border border-[#141916]'
                        : 'bg-white text-[#141916] border border-neutral-200 hover:border-[#00C853]'
                    }`}
                  >
                    <Icon
                      className={`w-4 h-4 ${isSelected ? 'text-[#00C853]' : 'text-neutral-500'}`}
                      aria-hidden="true"
                    />
                    {specialty.name}
                  </button>
                );
              })}
            </div>
          </div>

          <p className="text-sm text-neutral-600 md:max-w-sm md:text-right leading-relaxed">
            <span className="font-semibold text-[#141916]">{active.name}:</span> {active.example}
          </p>
        </div>
      </div>
    </section>
  );
}
