import { Search, SlidersHorizontal } from "lucide-react";

import Input from "../../../components/ui/Input";
import Select from "../../../components/ui/Select";

function ProductFilters({
  search,
  onSearchChange,
  category,
  onCategoryChange,
  sort,
  onSortChange,
  onlyDiscounted,
  onDiscountChange,
}) {
  return (
    <div className="rounded-2xl border border-border bg-white p-4 sm:p-5">
      <div className="mb-5 flex items-center gap-2">
        <SlidersHorizontal size={19} />
        <h2 className="font-bold">فیلتر محصولات</h2>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Input
          label="جستجوی محصول"
          placeholder="نام محصول..."
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          className="pr-10"
        />

        <Select
          label="دسته‌بندی"
          value={category}
          onChange={(event) => onCategoryChange(event.target.value)}
          options={[
            { label: "همه محصولات", value: "all" },
            { label: "پوشاک زنانه", value: "women" },
            { label: "پوشاک مردانه", value: "men" },
          ]}
        />

        <Select
          label="مرتب‌سازی"
          value={sort}
          onChange={(event) => onSortChange(event.target.value)}
          options={[
            { label: "جدیدترین", value: "newest" },
            { label: "ارزان‌ترین", value: "price-asc" },
            { label: "گران‌ترین", value: "price-desc" },
          ]}
        />

        <label className="flex cursor-pointer items-center gap-3 self-end rounded-xl border border-border px-4 py-3 text-sm">
          <input
            type="checkbox"
            checked={onlyDiscounted}
            onChange={(event) => onDiscountChange(event.target.checked)}
            className="size-4 accent-black"
          />
          فقط محصولات تخفیف‌دار
        </label>
      </div>
    </div>
  );
}

export default ProductFilters;
