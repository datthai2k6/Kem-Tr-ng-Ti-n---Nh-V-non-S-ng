import { SLIDE_19_REFERENCES } from '../../data/deckData';

function renderCitationLine(entry: string) {
  const urlIndex = entry.indexOf('https://');
  if (urlIndex === -1) {
    return <span>{entry}</span>;
  }

  const prefix = entry.slice(0, urlIndex);
  const url = entry.slice(urlIndex).trim();

  return (
    <>
      <span>{prefix}</span>
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="break-all text-[#2E5D1A] underline decoration-[#3C7424]/45 underline-offset-2 transition-colors hover:text-[#1F2419] hover:decoration-[#1F2419]"
      >
        {url}
      </a>
    </>
  );
}

export function Slide19References() {
  return (
    <section
      aria-label="Slide 11: References and Sources"
      className="relative flex h-full w-full flex-col overflow-hidden bg-[#F7F3EE] px-[clamp(24px,4vw,64px)] py-[clamp(16px,2.4vh,28px)] text-[#1F2419]"
    >
      {/* Simple Clean Header */}
      <header className="flex shrink-0 items-center justify-between gap-4 border-b border-[#D9D2C4] pb-3">
        <div>
          <p className="font-display text-[12px] font-bold uppercase tracking-[0.16em] text-[#3C7424]">
            11 · Bibliography &amp; Citations
          </p>
          <h1 className="mt-0.5 font-display text-[clamp(24px,2.4vw,34px)] font-black tracking-tight text-[#1F2419]">
            References
          </h1>
        </div>

        <img
          src="/assets/aistudio/logo-green_2cd60355.png"
          alt="Kem Tràng Tiền Since 1958"
          referrerPolicy="no-referrer"
          className="h-11 w-auto object-contain"
        />
      </header>

      {/* Clean Plain-Text Reference List (Zero Fluff, Easy to Read & Scan) */}
      <div className="mt-4 flex-1 min-h-0 overflow-y-auto rounded-xl border border-[#D9D2C4] bg-[#FFFDF9] px-7 py-5 shadow-xs">
        <ol className="space-y-2.5 text-[clamp(13.5px,1.02vw,15px)] leading-relaxed text-[#1F2419]">
          {SLIDE_19_REFERENCES.map((refLine, idx) => (
            <li
              key={refLine}
              className="pl-6 -indent-6 border-b border-[#EFEAE0] pb-2 last:border-b-0 last:pb-0"
            >
              <span className="mr-2 font-display text-[12px] font-bold tabular-nums text-[#8C8476]">
                {String(idx + 1).padStart(2, '0')}.
              </span>
              {renderCitationLine(refLine)}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
