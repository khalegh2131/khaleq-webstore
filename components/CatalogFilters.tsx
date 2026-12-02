import type { Locale } from "@/lib/i18n";
import { t } from "@/lib/i18n";

type Brand = { slug: string; name: string; total?: number };

type Props = {
  locale: Locale;
  action: string;
  brands: Brand[];
  selected: {
    brands: string[];
    inStock: boolean;
    min?: number;
    max?: number;
  };
  sort?: string;
  q?: string;
};

export function CatalogFilters({ locale, action, brands, selected, sort, q }: Props) {
  const dict = t(locale);

  return (
    <form className="filters" method="get" action={action}>
      {sort ? <input type="hidden" name="sort" value={sort} /> : null}
      {q ? <input type="hidden" name="q" value={q} /> : null}

      <div className="filter-group">
        <h2>{dict.catalog.brand}</h2>
        {brands.map((brand) => (
          <label className="check" key={brand.slug}>
            <input
              type="checkbox"
              name="brand"
              value={brand.slug}
              defaultChecked={selected.brands.includes(brand.slug)}
            />
            <span>{brand.name}</span>
            {brand.total ? <span className="count mono">{brand.total}</span> : null}
          </label>
        ))}
      </div>

      <div className="filter-group">
        <h2>{dict.catalog.availability}</h2>
        <label className="check">
          <input type="checkbox" name="stock" value="1" defaultChecked={selected.inStock} />
          <span>{dict.catalog.inStockOnly}</span>
        </label>
      </div>

      <div className="filter-group">
        <h2>{dict.catalog.priceRange}</h2>
        <div className="price-inputs">
          <input
            name="min"
            inputMode="numeric"
            placeholder={dict.catalog.min}
            defaultValue={selected.min ? selected.min : ""}
            aria-label={dict.catalog.min}
          />
          <input
            name="max"
            inputMode="numeric"
            placeholder={dict.catalog.max}
            defaultValue={selected.max ? selected.max : ""}
            aria-label={dict.catalog.max}
          />
        </div>
      </div>

      <div className="filter-actions">
        <button type="submit" className="btn btn-primary btn-sm">
          {dict.catalog.apply}
        </button>
        <a href={action} className="btn btn-ghost btn-sm">
          {dict.catalog.clear}
        </a>
      </div>
    </form>
  );
}
