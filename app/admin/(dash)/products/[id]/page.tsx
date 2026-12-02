import Link from "next/link";
import { notFound } from "next/navigation";
import { getBrands, getCategories, getProductById, parseSpecs } from "@/lib/store";
import { toInt } from "@/lib/format";
import { saveProductAction } from "@/app/actions";

export const dynamic = "force-dynamic";

const DRAWINGS = ["bearing", "bolt", "valve", "gear", "motor", "sensor", "tool", "cylinder", "generic"];

export default async function AdminProductForm({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id: idParam } = await params;
  const isNew = idParam === "new";
  const id = isNew ? 0 : toInt(idParam);

  const product = isNew ? null : await getProductById("fa", id);
  if (!isNew && !product) notFound();

  const [categories, brands] = await Promise.all([getCategories("fa"), getBrands()]);

  const specsLines = product
    ? parseSpecs(product.specs_json, "fa")
        .map((spec) => `${spec.label}|${spec.value}`)
        .join("\n")
    : "";

  return (
    <>
      <div className="admin-head">
        <div>
          <h1>{isNew ? "محصول جدید" : "ویرایش محصول"}</h1>
          <p>{isNew ? "افزودن کالا به کاتالوگ" : product?.sku}</p>
        </div>
        <Link href="/admin/products" className="btn btn-ghost btn-sm">
          بازگشت
        </Link>
      </div>

      <form action={saveProductAction} className="admin-form">
        <input type="hidden" name="id" value={id} />

        <h2>مشخصات پایه</h2>

        <div className="field">
          <label htmlFor="sku">کد فنی</label>
          <input id="sku" name="sku" className="input mono" defaultValue={product?.sku ?? ""} required />
        </div>
        <div className="field">
          <label htmlFor="slug">نشانی (slug)</label>
          <input id="slug" name="slug" className="input mono" defaultValue={product?.slug ?? ""} required />
        </div>
        <div className="field">
          <label htmlFor="drawing">نقشه فنی</label>
          <select id="drawing" name="drawing" className="select" defaultValue={product?.drawing ?? "generic"}>
            {DRAWINGS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <div className="field">
          <label htmlFor="category_id">دسته‌بندی</label>
          <select id="category_id" name="category_id" className="select" defaultValue={product?.category_id ?? 1}>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
        </div>

        <div className="field">
          <label htmlFor="brand_id">برند</label>
          <select id="brand_id" name="brand_id" className="select" defaultValue={product?.brand_id ?? ""}>
            <option value="">—</option>
            {brands.map((brand) => (
              <option key={brand.id} value={brand.id}>
                {brand.name}
              </option>
            ))}
          </select>
        </div>

        <div className="field">
          <label htmlFor="unit">واحد</label>
          <input id="unit" name="unit" className="input" defaultValue={product?.unit ?? "عدد"} />
        </div>

        <h2>قیمت و موجودی</h2>

        <div className="field">
          <label htmlFor="price">قیمت (تومان — صفر = استعلامی)</label>
          <input
            id="price"
            name="price"
            className="input mono"
            inputMode="numeric"
            defaultValue={product?.price ?? 0}
          />
        </div>
        <div className="field">
          <label htmlFor="stock">موجودی</label>
          <input id="stock" name="stock" className="input mono" inputMode="numeric" defaultValue={product?.stock ?? 0} />
        </div>
        <div className="field">
          <label htmlFor="lead_days">زمان تأمین (روز)</label>
          <input
            id="lead_days"
            name="lead_days"
            className="input mono"
            inputMode="numeric"
            defaultValue={product?.lead_days ?? 0}
          />
        </div>
        <div className="field">
          <label htmlFor="moq">حداقل سفارش</label>
          <input id="moq" name="moq" className="input mono" inputMode="numeric" defaultValue={product?.moq ?? 1} />
        </div>
        <div className="field">
          <label htmlFor="pack_size">بسته‌بندی</label>
          <input
            id="pack_size"
            name="pack_size"
            className="input mono"
            inputMode="numeric"
            defaultValue={product?.pack_size ?? 1}
          />
        </div>
        <div className="field">
          <label htmlFor="featured">نمایش در کالاهای پرگردش</label>
          <select id="featured" name="featured" className="select" defaultValue={product?.featured ? "1" : "0"}>
            <option value="0">خیر</option>
            <option value="1">بله</option>
          </select>
        </div>

        <h2>محتوا</h2>

        <div className="field">
          <label htmlFor="name_fa">نام فارسی</label>
          <input id="name_fa" name="name_fa" className="input" defaultValue={product?.name ?? ""} required />
        </div>
        <div className="field">
          <label htmlFor="name_en">Name (English)</label>
          <input id="name_en" name="name_en" className="input" dir="ltr" />
        </div>
        <div className="field">
          <label htmlFor="name_ar">الاسم (العربية)</label>
          <input id="name_ar" name="name_ar" className="input" dir="rtl" />
        </div>

        <div className="field span-3">
          <label htmlFor="summary_fa">توضیح کوتاه (فارسی)</label>
          <input id="summary_fa" name="summary_fa" className="input" defaultValue={product?.summary ?? ""} />
        </div>

        <div className="field span-2">
          <label htmlFor="description_fa">توضیحات کامل (فارسی)</label>
          <textarea
            id="description_fa"
            name="description_fa"
            className="textarea"
            defaultValue={product?.description ?? ""}
          />
        </div>
        <div className="field">
          <label htmlFor="specs">مشخصات فنی — هر خط: عنوان|مقدار</label>
          <textarea
            id="specs"
            name="specs"
            className="textarea"
            defaultValue={specsLines}
            placeholder="قطر داخلی|25 mm"
          />
        </div>

        <div className="field span-3" style={{ flexDirection: "row", gap: 10 }}>
          <button type="submit" className="btn btn-primary btn-sm">
            ذخیره محصول
          </button>
          <Link href="/admin/products" className="btn btn-ghost btn-sm">
            انصراف
          </Link>
        </div>
      </form>
    </>
  );
}
