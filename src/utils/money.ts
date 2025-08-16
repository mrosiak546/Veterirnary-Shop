export const formatPrice = (value: number, currency = "PLN") =>
    new Intl.NumberFormat("pl-PL", { style: "currency", currency }).format(value);
