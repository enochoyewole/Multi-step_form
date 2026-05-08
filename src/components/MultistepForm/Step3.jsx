import { ADDONS } from "./data.jsx";

export default function Step3({ data, onChange, billingData }) {
  const yearly = billingData === "yearly";

  return (
    <div className="flex flex-col gap-5">
      <div>
        <h1 className="font-bold text-[#022959]" style={{ fontSize: "clamp(24px, 4vw, 32px)" }}>
          Pick add-ons
        </h1>
        <p className="text-[#9699AA] mt-2" style={{ fontSize: "15px" }}>
          Add-ons help enhance your gaming experience.
        </p>
      </div>

      <div className="flex flex-col gap-3 mt-2">
        {ADDONS.map((addon) => {
          const checked = data.includes(addon.name);
          return (
            <button
              key={addon.name}
              onClick={() => {
                const next = checked
                  ? data.filter((a) => a !== addon.name)
                  : [...data, addon.name];
                onChange(next);
              }}
              className="flex items-center text-left rounded-xl border transition-all"
              style={{
                gap: "16px",
                padding: "16px 20px",
                borderColor: checked ? "#483EFF" : "#D6D9E6",
                background: checked ? "#F0F6FF" : "white",
              }}
              onMouseEnter={(e) => { if (!checked) e.currentTarget.style.borderColor = "#483EFF"; }}
              onMouseLeave={(e) => { if (!checked) e.currentTarget.style.borderColor = checked ? "#483EFF" : "#D6D9E6"; }}
            >
              <div
                className="flex items-center justify-center flex-shrink-0 rounded transition-all"
                style={{
                  width: "20px",
                  height: "20px",
                  border: `2px solid ${checked ? "#483EFF" : "#D6D9E6"}`,
                  background: checked ? "#483EFF" : "white",
                }}
              >
                {checked && (
                  <img src="/images/icon-checkmark.svg" alt="" width="12" height="9" />
                )}
              </div>

              <div className="flex-1">
                <p className="font-bold text-[#022959]" style={{ fontSize: "15px" }}>
                  {addon.name}
                </p>
                <p className="text-[#9699AA]" style={{ fontSize: "13px", marginTop: "2px" }}>
                  {addon.desc}
                </p>
              </div>

              <p style={{ fontSize: "14px", color: "#483EFF" }}>
                +${yearly ? addon.yearlyPrice : addon.monthlyPrice}/{yearly ? "yr" : "mo"}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
}