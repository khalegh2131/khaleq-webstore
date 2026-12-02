import type { Locale } from "./i18n";

export const ORDER_STATUS_LABELS: Record<Locale, Record<string, string>> = {
  fa: {
    pending: "در انتظار تأیید",
    confirmed: "تأییدشده",
    shipped: "ارسال‌شده",
    cancelled: "لغو‌شده",
  },
  en: {
    pending: "Pending",
    confirmed: "Confirmed",
    shipped: "Shipped",
    cancelled: "Cancelled",
  },
  ar: {
    pending: "بانتظار التأكيد",
    confirmed: "مؤكد",
    shipped: "تم الشحن",
    cancelled: "ملغى",
  },
};

export function statusLabel(status: string, locale: Locale): string {
  return ORDER_STATUS_LABELS[locale][status] ?? status;
}
