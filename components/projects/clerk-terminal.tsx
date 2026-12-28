import Image from "next/image";

const clerkOutput = [
  ["corner", "clerk auth login"],
  ["diamond", "Checking session"],
  ["line", "Waiting for authentication"],
  ["diamond", "Completing authentication"],
  ["check", "Logged in as john@example.com"],
];

export function ClerkTerminal() {
  return (
    <div className="clerk-terminal satin w-full max-w-md font-mono text-xs leading-normal sm:text-sm">
      <div className="clerk-terminal-bar flex gap-1.5 px-4 py-3" aria-hidden="true">
        <i className="size-1.5 rounded-full bg-neutral-300/65" />
        <i className="size-1.5 rounded-full bg-neutral-400/50" />
        <i className="size-1.5 rounded-full bg-neutral-500/45" />
      </div>
      <div className="px-3 pt-2.5 pb-4 sm:px-4">
        <div className="clerk-command flex items-center gap-2.5 rounded-lg px-2.5 py-1.5">
          <Image className="shrink-0" src="/images/clerk-emblem.svg" alt="" width={18} height={18} />
          <p className="font-semibold"><span className="mr-1 text-indigo-300">$</span> clerk init</p>
        </div>
        <div className="clerk-transcript mt-2 space-y-0.5 rounded-lg px-2.5 py-1.5">
          {clerkOutput.map(([mark, line]) => (
            <p key={line} data-output={mark} className="grid grid-cols-[1em_minmax(0,1fr)] gap-2">
              <span className="clerk-output-mark" data-mark={mark} aria-hidden="true" />
              <span className="min-w-0 break-words">{line}</span>
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}
