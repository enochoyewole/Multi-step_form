import { STEPS } from "./data.jsx";

export default function MobileStepper({ currentStep }) {
  return (
    <div
      className="relative w-full flex justify-center items-center gap-4"
      style={{ height: "172px", overflow: "hidden" }}
    >
      <img
        src="/images/bg-sidebar-mobile.svg"
        alt=""
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
      />
      {STEPS.map((s) => (
        <div
          key={s.number}
          className="flex items-center justify-center font-bold text-sm rounded-full border-2 transition-all"
          style={{
            position: "relative",
            zIndex: 10,
            width: "36px",
            height: "36px",
            borderColor: currentStep === s.number ? "#BEE2FD" : "rgba(255,255,255,0.6)",
            background: currentStep === s.number ? "#BEE2FD" : "transparent",
            color: currentStep === s.number ? "#022959" : "white",
          }}
        >
          {s.number}
        </div>
      ))}
    </div>
  );
}