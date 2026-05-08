export const PLANS = [
  {
    name: "Arcade",
    monthlyPrice: 9,
    yearlyPrice: 90,
    icon: <img src="/images/icon-arcade.svg" alt="Arcade" width="40" height="40" />,
  },
  {
    name: "Advanced",
    monthlyPrice: 12,
    yearlyPrice: 120,
    icon: <img src="/images/icon-advanced.svg" alt="Advanced" width="40" height="40" />,
  },
  {
    name: "Pro",
    monthlyPrice: 15,
    yearlyPrice: 150,
    icon: <img src="/images/icon-pro.svg" alt="Pro" width="40" height="40" />,
  },
];

export const ADDONS = [
  { name: "Online service", desc: "Access to multiplayer games", monthlyPrice: 1, yearlyPrice: 10 },
  { name: "Larger storage", desc: "Extra 1TB of cloud save", monthlyPrice: 2, yearlyPrice: 20 },
  { name: "Customizable profile", desc: "Custom theme on your profile", monthlyPrice: 2, yearlyPrice: 20 },
];

export const STEPS = [
  { number: 1, label: "YOUR INFO" },
  { number: 2, label: "SELECT PLAN" },
  { number: 3, label: "ADD-ONS" },
  { number: 4, label: "SUMMARY" },
];