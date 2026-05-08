const FIELDS = [
  { label: "Name", key: "name", placeholder: "e.g. Stephen King", type: "text" },
  { label: "Email Address", key: "email", placeholder: "e.g. stephenking@lorem.com", type: "email" },
  { label: "Phone Number", key: "phone", placeholder: "e.g. +1 234 567 890", type: "tel" },
];

export default function Step1({ data, onChange, errors }) {
  return (
    <div className="flex flex-col gap-5">
      <div>
        <h1 className="font-bold text-[#022959]" style={{ fontSize: "clamp(24px, 4vw, 32px)" }}>
          Personal info
        </h1>
        <p className="text-[#9699AA] mt-2" style={{ fontSize: "15px" }}>
          Please provide your name, email address, and phone number.
        </p>
      </div>

      <div className="flex flex-col gap-4 mt-2">
        {FIELDS.map(({ label, key, placeholder, type }) => (
          <div key={key}>
            <div className="flex justify-between items-center mb-2">
              <label className="font-medium text-[#022959]" style={{ fontSize: "14px" }}>
                {label}
              </label>
              {errors[key] && (
                <span className="font-bold text-[#ED3548]" style={{ fontSize: "13px" }}>
                  {errors[key]}
                </span>
              )}
            </div>
            <input
              type={type}
              placeholder={placeholder}
              value={data[key]}
              onChange={(e) => onChange(key, e.target.value)}
              className="w-full rounded-lg px-4 outline-none transition-all font-medium text-[#022959] placeholder-[#9699AA]"
              style={{
                border: `1px solid ${errors[key] ? "#ED3548" : "#D6D9E6"}`,
                height: "48px",
                fontSize: "15px",
              }}
              onFocus={(e) => {
                if (!errors[key]) e.target.style.borderColor = "#483EFF";
              }}
              onBlur={(e) => {
                if (!errors[key]) e.target.style.borderColor = "#D6D9E6";
              }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}