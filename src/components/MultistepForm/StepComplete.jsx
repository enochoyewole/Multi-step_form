export default function StepComplete() {
  return (
    <div className="flex flex-col items-center justify-center text-center flex-1" style={{ gap: "24px", padding: "48px 0" }}>
      <img src="/images/icon-thank-you.svg" alt="Thank you" width="80" height="80" />

      <div>
        <h1 className="font-bold text-[#022959]" style={{ fontSize: "clamp(24px, 4vw, 32px)" }}>
          Thank you!
        </h1>
        <p
          className="text-[#9699AA] mx-auto"
          style={{ fontSize: "15px", marginTop: "12px", lineHeight: "1.7", maxWidth: "320px" }}
        >
          Thanks for confirming your subscription! We hope you have fun using our platform.
          If you ever need support, please feel free to email us at support@loremgaming.com.
        </p>
      </div>
    </div>
  );
}