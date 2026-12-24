export const formatPrice = (amount: number) => `$${amount}`;

/** 0 → "01", the way dishes are numbered in the hero. */
export const formatPosition = (index: number) => String(index + 1).padStart(2, '0');
