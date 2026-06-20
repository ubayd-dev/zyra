import { useState } from 'react';

function FaqItem({ question, answer, defaultOpen = false }) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="group rounded-3xl border border-white/10 bg-white/[0.035] backdrop-blur-xl transition-all duration-300 hover:border-white/20 hover:bg-white/[0.06]">
      <button
        type="button"
        onClick={() => setIsOpen((current) => !current)}
        className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left"
      >
        <span className="text-base font-medium text-white transition group-hover:text-cyan-100">
          {question}
        </span>

        <span
          className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/10 bg-white/[0.05] text-lg text-white transition-all duration-300 ${
            isOpen ? 'rotate-45 bg-white text-black' : 'group-hover:bg-white/10'
          }`}
        >
          +
        </span>
      </button>

      <div
        className={`grid transition-all duration-300 ease-out ${
          isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="overflow-hidden">
          <p className="px-6 pb-6 text-sm leading-7 text-zinc-400">
            {answer}
          </p>
        </div>
      </div>
    </div>
  );
}

export default FaqItem;