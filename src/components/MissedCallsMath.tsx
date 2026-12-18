import React from 'react';

export function MissedCallsMath() {
  return (
    <section className="bg-[#14213D] text-[#F4EDE0] py-14 sm:py-18 border-b border-[#F4EDE0]/12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center">
        <h2
          className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-[#F4EDE0] tabular-nums"
          style={{ textWrap: 'balance' }}
        >
          3 missed calls a day &times; 30 days = 90 patients lost
        </h2>
        <p className="mt-4 text-sm sm:text-base text-[#F4EDE0]/80 font-mono tabular-nums max-w-2xl mx-auto">
          3 missed enquiries/day &times; 30 days = 90 patients/month walking to the next clinic.
          At KSh 2,500 per visit, that&apos;s KSh 225,000 lost every month.
        </p>
      </div>
    </section>
  );
}
