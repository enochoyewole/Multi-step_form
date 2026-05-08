import { useState } from "react";
import SidebarDesktop from "./SidebarDesktop.jsx";
import MobileStepper from "./Mobilestepper.jsx";
import Step1 from "./Step1.jsx";
import Step2 from "./Step2.jsx";
import Step3 from "./Step3.jsx";
import Step4 from "./Step4.jsx";
import StepComplete from "./StepComplete.jsx";

export default function MultistepForm() {
  const [step, setStep] = useState(1);
  const [done, setDone] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    plan: "Arcade",
    billing: "monthly",
    addons: [],
  });
  const [errors, setErrors] = useState({});

  const validateStep1 = () => {
    const errs = {};
    if (!formData.name.trim()) errs.name = "This field is required";
    if (!formData.email.trim()) errs.email = "This field is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) errs.email = "Invalid email";
    if (!formData.phone.trim()) errs.phone = "This field is required";
    return errs;
  };

  const next = () => {
    if (step === 1) {
      const errs = validateStep1();
      if (Object.keys(errs).length) { setErrors(errs); return; }
      setErrors({});
    }
    if (step === 4) { setDone(true); return; }
    setStep((s) => s + 1);
  };

  const back = () => setStep((s) => s - 1);

  const update = (key, val) => {
    setFormData((prev) => ({ ...prev, [key]: val }));
    if (errors[key]) setErrors((e) => { const n = { ...e }; delete n[key]; return n; });
  };

  const stepContent = done ? (
    <StepComplete />
  ) : step === 1 ? (
    <Step1 data={formData} onChange={update} errors={errors} />
  ) : step === 2 ? (
    <Step2 data={formData} onChange={update} />
  ) : step === 3 ? (
    <Step3 data={formData.addons} onChange={(v) => update("addons", v)} billingData={formData.billing} />
  ) : (
    <Step4 formData={formData} onChangePlan={() => setStep(2)} />
  );

  return (
    <>
      {/* MOBILE */}
      <div className="sm:hidden min-h-screen flex flex-col" style={{ background: "#EFF5FF" }}>
        <MobileStepper currentStep={step} />

        <div
          className="mx-4 rounded-2xl bg-white px-6 py-8"
          style={{ marginTop: "-32px", boxShadow: "0 8px 40px rgba(0,0,0,0.08)", position: "relative", zIndex: 10 }}
        >
          {stepContent}
        </div>

        <div style={{ height: "80px" }} />

        {!done && (
          <div
            className="fixed bottom-0 left-0 right-0 flex justify-between items-center bg-white px-6"
            style={{ height: "72px", zIndex: 100, boxShadow: "0 -2px 10px rgba(0,0,0,0.05)" }}
          >
            {step > 1 ? (
              <button
                onClick={back}
                className="font-medium transition-colors hover:text-[#022959]"
                style={{ color: "#9699AA", fontSize: "14px" }}
              >
                Go Back
              </button>
            ) : (
              <div />
            )}
            <button
              onClick={next}
              className="font-medium text-white rounded-xl transition-opacity hover:opacity-80"
              style={{ background: step === 4 ? "#483EFF" : "#022959", padding: "12px 20px", fontSize: "14px" }}
            >
              {step === 4 ? "Confirm" : "Next Step"}
            </button>
          </div>
        )}
      </div>

      {/* DESKTOP */}
      <div className="hidden sm:flex min-h-screen items-center justify-center p-4" style={{ background: "#EFF5FF" }}>
        <div
          className="flex flex-row bg-white rounded-2xl w-full"
          style={{ maxWidth: "940px", padding: "16px", gap: "16px", boxShadow: "0 20px 60px rgba(0,0,0,0.1)" }}
        >
          <SidebarDesktop currentStep={step} />

          <div className="flex flex-col flex-1 py-10 px-12">
            <div className="flex-1">{stepContent}</div>

            {!done && (
              <div className="flex justify-between items-center mt-8 pt-4">
                {step > 1 ? (
                  <button
                    onClick={back}
                    className="font-medium transition-colors hover:text-[#022959]"
                    style={{ color: "#9699AA", fontSize: "15px" }}
                  >
                    Go Back
                  </button>
                ) : (
                  <div />
                )}
                <button
                  onClick={next}
                  className="font-medium text-white rounded-xl transition-opacity hover:opacity-80"
                  style={{ background: step === 4 ? "#483EFF" : "#022959", padding: "12px 24px", fontSize: "15px" }}
                >
                  {step === 4 ? "Confirm" : "Next Step"}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}