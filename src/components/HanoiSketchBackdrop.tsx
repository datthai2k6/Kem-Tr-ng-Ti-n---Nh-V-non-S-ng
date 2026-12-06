export function HanoiSketchBackdrop() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* Subtle grain texture */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'radial-gradient(rgba(252, 248, 208, 0.9) 1px, transparent 1px)',
          backgroundSize: '18px 18px',
        }}
      />
      {/* Low-opacity Old Hanoi street facade architectural sketch along bottom */}
      <svg
        viewBox="0 0 1440 220"
        preserveAspectRatio="none"
        className="absolute bottom-0 left-0 w-full h-44 opacity-[0.08] text-[#1F2419]"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path d="M0 210 H1440" />
        {/* Stylized 35 Trang Tien & Hanoi shophouse silhouettes */}
        <path d="M40 210 V95 L80 65 L120 95 V210 M55 120 H105 V165 H55 Z M65 180 H95 V210" />
        <path d="M135 210 V75 H265 V210 M135 110 H265 M155 88 H185 V105 H155 Z M215 88 H245 V105 H215 Z" />
        <path d="M155 130 A14 14 0 0 1 183 130 V168 H155 Z M190 130 A14 14 0 0 1 218 130 V168 H190 Z M225 130 A14 14 0 0 1 253 130 V168 H225 Z" />
        <path d="M290 210 V100 L335 78 L380 100 V210 M310 125 H360 V175 H310 Z" />
        <path d="M420 210 V82 H590 V210 M420 116 H590 M442 135 A16 16 0 0 1 474 135 V178 H442 Z M490 135 A16 16 0 0 1 522 135 V178 H490 Z M538 135 A16 16 0 0 1 570 135 V178 H538 Z" />
        <path d="M620 210 V105 H740 V210 M645 125 H715 V165 H645 Z" />
        <path d="M770 210 V70 L830 50 L890 70 V210 M795 95 H865 V140 H795 Z M805 160 H855 V210" />
        <path d="M920 210 V92 H1090 V210 M920 125 H1090 M945 142 H985 V182 H945 Z M1025 142 H1065 V182 H1025 Z" />
        <path d="M1125 210 V85 L1185 60 L1245 85 V210 M1150 108 H1220 V152 H1150 Z" />
        <path d="M1275 210 V100 H1410 V210 M1295 125 H1390 V170 H1295 Z" />
      </svg>
    </div>
  );
}
