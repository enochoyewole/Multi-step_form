import { PLANS, ADDONS } from "./data.jsx";

export default function Step4({ formData, onChangePlan }) {
  const yearly = formData.billing === "yearly";
  const suffix = yearly ? "yr" : "mo";
  const plan = PLANS.find((p) => p.name === formData.plan);
  const planPrice = plan ? (yearly ? plan.yearlyPrice : plan.monthlyPrice) : 0;
  const selectedAddons = ADDONS.filter((a) => formData.addons.includes(a.name));
  const addonsTotal = selectedAddons.reduce(
    (sum, a) => sum + (yearly ? a.yearlyPrice : a.monthlyPrice),
    0
  );
  const total = planPrice + addonsTotal;

  return (
    <div className="flex flex-col gap-5">
      <div>
        <h1 className="font-bold text-[#022959]" style={{ fontSize: "clamp(24px, 4vw, 32px)" }}>
          Finishing up
        </h1>
        <p className="text-[#9699AA] mt-2" style={{ fontSize: "15px" }}>
          Double-check everything looks OK before confirming.
        </p>
      </div>

      <div className="rounded-xl mt-2" style={{ background: "#F8F9FF", padding: "16px 24px" }}>
        <div
          className="flex items-center justify-between"
          style={{ paddingBottom: "16px", borderBottom: "1px solid #D6D9E6" }}
        >
          <div>
            <p className="font-bold text-[#022959]" style={{ fontSize: "15px" }}>
              {plan?.name} ({yearly ? "Yearly" : "Monthly"})
            </p>
            <button
              onClick={onChangePlan}
              className="text-[#9699AA] underline transition-colors hover:text-[#483EFF]"
              style={{ fontSize: "14px", marginTop: "4px" }}
            >
              Change
            </button>
          </div>
          <p className="font-bold text-[#022959]" style={{ fontSize: "15px" }}>
            ${planPrice}/{suffix}
          </p>
        </div>

        {selectedAddons.length > 0 && (
          <div className="flex flex-col gap-3" style={{ paddingTop: "16px" }}>
            {selectedAddons.map((a) => (
              <div key={a.name} className="flex justify-between items-center">
                <p className="text-[#9699AA]" style={{ fontSize: "14px" }}>{a.name}</p>
                <p className="text-[#022959]" style={{ fontSize: "14px" }}>
                  +${yearly ? a.yearlyPrice : a.monthlyPrice}/{suffix}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="flex justify-between items-center" style={{ padding: "0 24px" }}>
        <p className="text-[#9699AA]" style={{ fontSize: "14px" }}>
          Total (per {yearly ? "year" : "month"})
        </p>
        <p className="font-bold text-[#483EFF]" style={{ fontSize: "20px" }}>
          +${total}/{suffix}
        </p>
      </div>
    </div>
  );
}