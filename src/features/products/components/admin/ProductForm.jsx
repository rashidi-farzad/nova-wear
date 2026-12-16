import { useFieldArray, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Plus, Trash2 } from "lucide-react";

import Input from "../../../../components/ui/Input";
import Textarea from "../../../../components/ui/Textarea";
import Select from "../../../../components/ui/Select";
import Button from "../../../../components/ui/Button";

const productSchema = z
  .object({
    name: z.string().trim().min(2, "نام محصول حداقل باید ۲ کاراکتر باشد."),
    category: z.string().min(1, "دسته‌بندی را انتخاب کنید."),
    gender: z.enum(["women", "men"], {
      error: "جنسیت را انتخاب کنید.",
    }),
    description: z
      .string()
      .trim()
      .min(10, "توضیحات باید حداقل ۱۰ کاراکتر باشد."),
    price: z.coerce.number().positive("قیمت باید بیشتر از صفر باشد."),
    salePrice: z.union([z.literal(""), z.coerce.number().positive()]),
    image: z.string().trim().min(1, "آدرس تصویر را وارد کنید."),
    badge: z.string(),
    variants: z
      .array(
        z.object({
          color: z.string().trim().min(1, "رنگ را وارد کنید."),
          colorCode: z.string().trim().min(1, "کد رنگ را وارد کنید."),
          size: z.string().trim().min(1, "سایز را وارد کنید."),
          stock: z.coerce.number().int().min(0, "موجودی نمی‌تواند منفی باشد."),
          sku: z.string().trim().min(1, "کد SKU را وارد کنید."),
        }),
      )
      .min(1, "حداقل یک تنوع محصول لازم است."),
  })
  .refine(
    (data) =>
      data.salePrice === "" || Number(data.salePrice) < Number(data.price),
    {
      message: "قیمت تخفیف باید کمتر از قیمت اصلی باشد.",
      path: ["salePrice"],
    },
  );

const defaultValues = {
  name: "",
  category: "",
  gender: "women",
  description: "",
  price: "",
  salePrice: "",
  image: "",
  badge: "",
  variants: [
    {
      color: "",
      colorCode: "#000000",
      size: "",
      stock: 0,
      sku: "",
    },
  ],
};

function ProductForm({ initialData, onSubmit, submitText = "ثبت محصول" }) {
  const formInitialValues = initialData
    ? {
        ...initialData,
        salePrice: initialData.salePrice ?? "",
      }
    : defaultValues;

  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(productSchema),
    defaultValues: formInitialValues,
  });

  const {
    fields: variants,
    append,
    remove,
  } = useFieldArray({
    control,
    name: "variants",
    keyName: "fieldId",
  });

  const categoryOptions = [
    { value: "", label: "انتخاب دسته‌بندی" },
    { value: "پوشاک زنانه", label: "پوشاک زنانه" },
    { value: "پوشاک مردانه", label: "پوشاک مردانه" },
  ];

  const genderOptions = [
    { value: "women", label: "زنانه" },
    { value: "men", label: "مردانه" },
  ];

  const badgeOptions = [
    { value: "", label: "بدون نشان" },
    { value: "جدید", label: "جدید" },
    { value: "پرفروش", label: "پرفروش" },
    { value: "تخفیف ویژه", label: "تخفیف ویژه" },
  ];

  const submitHandler = (data) => {
    onSubmit({
      ...data,
      price: Number(data.price),
      salePrice: data.salePrice === "" ? null : Number(data.salePrice),
      variants: data.variants.map((variant) => ({
        ...variant,
        stock: Number(variant.stock),
      })),
    });
  };

  return (
    <form onSubmit={handleSubmit(submitHandler)} className="space-y-8">
      <section className="rounded-2xl border border-gray-200 bg-white p-5 sm:p-7">
        <h2 className="mb-6 text-lg font-bold">اطلاعات اصلی محصول</h2>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-medium">نام محصول</label>
            <Input
              {...register("name")}
              placeholder="مثلاً تیشرت ساده مردانه"
            />
            {errors.name && (
              <p className="mt-1 text-xs text-red-500">{errors.name.message}</p>
            )}
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">دسته‌بندی</label>
            <Select {...register("category")} options={categoryOptions} />
            {errors.category && (
              <p className="mt-1 text-xs text-red-500">
                {errors.category.message}
              </p>
            )}
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">جنسیت</label>
            <Select {...register("gender")} options={genderOptions} />
            {errors.gender && (
              <p className="mt-1 text-xs text-red-500">
                {errors.gender.message}
              </p>
            )}
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">نشان محصول</label>
            <Select {...register("badge")} options={badgeOptions} />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              قیمت اصلی (تومان)
            </label>
            <Input type="number" {...register("price")} placeholder="1250000" />
            {errors.price && (
              <p className="mt-1 text-xs text-red-500">
                {errors.price.message}
              </p>
            )}
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              قیمت تخفیف‌خورده (تومان)
            </label>
            <Input
              type="number"
              {...register("salePrice")}
              placeholder="اختیاری"
            />
            {errors.salePrice && (
              <p className="mt-1 text-xs text-red-500">
                {errors.salePrice.message}
              </p>
            )}
          </div>

          <div className="sm:col-span-2">
            <label className="mb-2 block text-sm font-medium">
              آدرس تصویر محصول
            </label>
            <Input
              {...register("image")}
              placeholder="https://example.com/image.jpg"
            />
            {errors.image && (
              <p className="mt-1 text-xs text-red-500">
                {errors.image.message}
              </p>
            )}
          </div>

          <div className="sm:col-span-2">
            <label className="mb-2 block text-sm font-medium">
              توضیحات محصول
            </label>
            <Textarea
              {...register("description")}
              rows={4}
              placeholder="توضیحات کامل محصول..."
            />
            {errors.description && (
              <p className="mt-1 text-xs text-red-500">
                {errors.description.message}
              </p>
            )}
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-gray-200 bg-white p-5 sm:p-7">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold">رنگ، سایز و موجودی</h2>
            <p className="mt-1 text-sm text-muted">
              برای هر ترکیب رنگ و سایز، موجودی و SKU جداگانه ثبت کن.
            </p>
          </div>

          <Button
            type="button"
            variant="outline"
            onClick={() =>
              append({
                color: "",
                colorCode: "#000000",
                size: "",
                stock: 0,
                sku: "",
              })
            }
          >
            <Plus size={17} />
            افزودن تنوع
          </Button>
        </div>

        <div className="space-y-5">
          {variants.map((variant, index) => (
            <div
              key={variant.fieldId}
              className="rounded-xl border border-gray-200 p-4"
            >
              <div className="mb-4 flex items-center justify-between">
                <h3 className="font-medium">تنوع شماره {index + 1}</h3>

                <button
                  type="button"
                  disabled={variants.length === 1}
                  onClick={() => remove(index)}
                  className="rounded-lg p-2 text-red-500 transition hover:bg-red-50 disabled:opacity-30"
                  aria-label="حذف تنوع"
                >
                  <Trash2 size={17} />
                </button>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <div>
                  <label className="mb-2 block text-sm">نام رنگ</label>
                  <Input
                    {...register(`variants.${index}.color`)}
                    placeholder="مثلاً سفید"
                  />
                  {errors.variants?.[index]?.color && (
                    <p className="mt-1 text-xs text-red-500">
                      {errors.variants[index].color.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="mb-2 block text-sm">کد رنگ</label>
                  <Input
                    type="color"
                    {...register(`variants.${index}.colorCode`)}
                    className="h-11 cursor-pointer"
                  />
                  {errors.variants?.[index]?.colorCode && (
                    <p className="mt-1 text-xs text-red-500">
                      {errors.variants[index].colorCode.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="mb-2 block text-sm">سایز</label>
                  <Input
                    {...register(`variants.${index}.size`)}
                    placeholder="مثلاً M"
                  />
                  {errors.variants?.[index]?.size && (
                    <p className="mt-1 text-xs text-red-500">
                      {errors.variants[index].size.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="mb-2 block text-sm">موجودی</label>
                  <Input
                    type="number"
                    min="0"
                    {...register(`variants.${index}.stock`)}
                  />
                  {errors.variants?.[index]?.stock && (
                    <p className="mt-1 text-xs text-red-500">
                      {errors.variants[index].stock.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="mb-2 block text-sm">کد SKU</label>
                  <Input
                    {...register(`variants.${index}.sku`)}
                    placeholder="مثلاً TS-W-M"
                  />
                  {errors.variants?.[index]?.sku && (
                    <p className="mt-1 text-xs text-red-500">
                      {errors.variants[index].sku.message}
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {errors.variants?.root && (
          <p className="mt-3 text-sm text-red-500">
            {errors.variants.root.message}
          </p>
        )}
      </section>

      <div className="flex justify-end gap-3">
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "در حال ثبت..." : submitText}
        </Button>
      </div>
    </form>
  );
}

export default ProductForm;
