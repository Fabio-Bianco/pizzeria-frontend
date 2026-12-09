const formatter = new Intl.NumberFormat('it-IT', { style: 'currency', currency: 'EUR' });

export const formatPrice = (cents: number): string => formatter.format(cents / 100);

export const toCents = (euros: number): number => Math.round(euros * 100);
