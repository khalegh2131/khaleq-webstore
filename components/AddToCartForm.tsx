import type { Locale } from "@/lib/i18n";
import { t } from "@/lib/i18n";
import { addToCartAction } from "@/app/actions";

type Props = {
  locale: Locale;
  productId: number;
  moq: number;
  label: string;
  compact?: boolean;
};

export function AddToCartForm({ locale, productId, moq, label, compact }: Props) {
  const dict = t(locale);

  return (
    <form action={addToCartAction} className={compact ? "add-form add-form-compact" : "add-form"}>
      <input type="hidden" name="locale" value={locale} />
      <input type="hidden" name="id" value={productId} />
      <label className="qty-field">
        <span className="sr-only">{dict.product.quantity}</span>
        <input
          type="number"
          name="qty"
          defaultValue={moq}
          min={moq}
          step={1}
          inputMode="numeric"
          className="mono"
        />
      </label>
      <button type="submit" className="btn btn-primary btn-sm">
        {label}
      </button>
    </form>
  );
}
