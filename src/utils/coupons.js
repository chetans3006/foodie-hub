export const COUPONS = {
  FOODIE50: {
    code: "FOODIE50",
    title: "50% off",
    detail: "up to ₹100",
    minOrder: 199,
    percent: 50,
    maxDiscount: 100,
  },
  FEAST20: {
    code: "FEAST20",
    title: "20% off",
    detail: "up to ₹200",
    minOrder: 599,
    percent: 20,
    maxDiscount: 200,
  },
  FREEDEL: {
    code: "FREEDEL",
    title: "Free delivery",
    detail: "above ₹299",
    minOrder: 299,
    freeDelivery: true,
  },
};

export const findCoupon = (code) => COUPONS[code?.trim().toUpperCase()] || null;
