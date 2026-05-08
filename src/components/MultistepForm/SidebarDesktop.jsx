import { STEPS } from "./data.jsx";

export default function SidebarDesktop({ currentStep }) {
  return (
    <div
      className="hidden sm:flex flex-col gap-8 p-8 rounded-2xl flex-shrink-0"
      style={{
        width: "274px",
        minHeight: "568px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <img
        src="/images/bg-sidebar-desktop.svg"
        alt=""
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          borderRadius: "16px",
        }}
      />
      <div className="flex flex-col gap-5" style={{ position: "relative", zIndex: 10 }}>
        {STEPS.map((s) => (
          <div key={s.number} className="flex items-center gap-4">
            <div
              className="flex items-center justify-center font-bold text-sm flex-shrink-0 rounded-full border-2 transition-all"
              style={{
                width: "36px",
                height: "36px",
                borderColor: currentStep === s.number ? "#BEE2FD" : "rgba(255,255,255,0.5)",
                background: currentStep === s.number ? "#BEE2FD" : "transparent",
                color: currentStep === s.number ? "#022959" : "white",
              }}
            >
              {s.number}
            </div>
            <div>
              <p style={{ fontSize: "11px", color: "#BEE2FD", letterSpacing: "0.1em" }}>
                STEP {s.number}
              </p>
              <p className="font-bold text-white" style={{ fontSize: "13px", letterSpacing: "0.08em" }}>
                {s.label}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}