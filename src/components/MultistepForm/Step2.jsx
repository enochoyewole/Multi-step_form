import { PLANS } from "./data.jsx";

export default function Step2({ data, onChange }) {
  const yearly = data.billing === "yearly";

  return (
    <div className="flex flex-col gap-5">
      <div>
        <h1 className="font-bold text-[#022959]" style={{ fontSize: "clamp(24px, 4vw, 32px)" }}>
          Select your plan
        </h1>
        <p className="text-[#9699AA] mt-2" style={{ fontSize: "15px" }}>
          You have the option of monthly or yearly billing.
        </p>
      </div>

      <div className="grid gap-3 mt-2" style={{ gridTemplateColumns: "repeat(1, 1fr)" }}
        ref={(el) => {
          if (el) {
            el.style.gridTemplateColumns = window.innerWidth >= 640 ? "repeat(3, 1fr)" : "repeat(1, 1fr)";
          }
        }}
      >
        {PLANS.map((plan) => {
          const selected = data.plan === plan.name;
          return (
            <button
              key={plan.name}
              onClick={() => onChange("plan", plan.name)}
              className="flex sm:flex-col items-start text-left rounded-xl border transition-all"
              style={{
                borderColor: selected ? "#483EFF" : "#D6D9E6",
                background: selected ? "#F0F6FF" : "white",
                padding: "16px",
                gap: window.innerWidth >= 640 ? "40px" : "16px",
              }}
              onMouseEnter={(e) => { if (!selected) e.currentTarget.style.borderColor = "#483EFF"; }}
              onMouseLeave={(e) => { if (!selected) e.currentTarget.style.borderColor = selected ? "#483EFF" : "#D6D9E6"; }}
            >
              {plan.icon}
              <div style={{ marginTop: window.innerWidth >= 640 ? "auto" : "0" }}>
                <p className="font-bold text-[#022959]" style={{ fontSize: "15px" }}>{plan.name}</p>
                <p className="text-[#9699AA]" style={{ fontSize: "14px", marginTop: "4px" }}>
                  {yearly ? `$${plan.yearlyPrice}/yr` : `$${plan.monthlyPrice}/mo`}
                </p>
                {yearly && (
                  <p className="font-medium text-[#022959]" style={{ fontSize: "12px", marginTop: "6px" }}>
                    2 months free
                  </p>
                )}
              </div>
            </button>
          );
        })}
      </div>

      <div
        className="flex items-center justify-center gap-6 rounded-xl"
        style={{ background: "#F8F9FF", padding: "12px 16px" }}
      >
        <span
          className="font-bold"
          style={{ fontSize: "14px", color: !yearly ? "#022959" : "#9699AA" }}
        >
          Monthly
        </span>
        <button
          onClick={() => onChange("billing", yearly ? "monthly" : "yearly")}
          className="relative flex-shrink-0 rounded-full transition-all"
          style={{ width: "44px", height: "24px", background: "#022959" }}
        >
          <span
            className="absolute rounded-full bg-white transition-all"
            style={{
              top: "4px",
              width: "16px",
              height: "16px",
              left: yearly ? "calc(100% - 20px)" : "4px",
            }}
          />
        </button>
        <span
          className="font-bold"
          style={{ fontSize: "14px", color: yearly ? "#022959" : "#9699AA" }}
        >
          Yearly
        </span>
      </div>
    </div>
  );
}