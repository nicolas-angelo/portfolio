import Image from "next/image";

export function DecideRoutingArtwork() {
  return (
    <div
      className="project-art"
      data-art="decide"
      role="img"
      aria-label="Three Decide methods. decision.is checks whether a customer wants a refund. decision.classify assigns a category. decision.triage prioritizes work."
    >
      <div className="decide-routing" aria-hidden="true">
        <div className="decide-module decide-classify">
          <code className="font-mono text-[10px] whitespace-nowrap text-neutral-200">
            decision<span className="font-bold text-indigo-300">.classify</span><span className="text-neutral-400">(...)</span>
          </code>
          <span className="decide-category"><i /><i /><i /></span>
        </div>
        <div className="decide-module decide-is">
          <div className="decide-readout relative flex items-center gap-2.5">
            <span className="decide-readout-glow pointer-events-none absolute inset-0" />
            <span className="decide-question-light" />
            <Image className="shrink-0" src="/icons/decide.svg" alt="" width={20} height={20} />
            <code className="font-mono text-[10px] leading-3 font-medium whitespace-nowrap text-neutral-400">
              <span className="block">decision<span className="font-bold text-indigo-300">.is</span>(</span>
              <span className="block pl-2">
                <span className="decide-question font-sans text-[13px] leading-tight font-semibold text-neutral-50">&quot;Wants a refund&quot;</span><span>,</span>
              </span>
              <span className="block pl-2">ticket</span>
              <span className="block">)</span>
            </code>
          </div>
        </div>
        <div className="decide-module decide-triage">
          <span className="decide-priority"><i /><i /><i /></span>
          <code className="font-mono text-[10px] whitespace-nowrap text-neutral-200">
            decision<span className="font-bold text-indigo-300">.triage</span><span className="text-neutral-400">(...)</span>
          </code>
        </div>
      </div>
    </div>
  );
}
