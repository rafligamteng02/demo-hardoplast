"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { CheckCircle2, MessageCircle, Send } from "lucide-react";

import { submitInquiryAction } from "@/app/actions/inquiries";
import type { Product } from "@/content/products";
import { ui } from "@/content/ui";
import { cn } from "@/lib/cn";
import type { Locale } from "@/lib/i18n";
import { whatsappLink } from "@/lib/site";

import { buttonClasses } from "./ui";

type FormState = {
  name: string;
  company: string;
  email: string;
  phone: string;
  product: string;
  message: string;
};

const emptyForm: FormState = {
  name: "",
  company: "",
  email: "",
  phone: "",
  product: "",
  message: "",
};

const inputClass =
  "w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink shadow-sm outline-none transition placeholder:text-muted/60 focus:border-brand-400 focus:ring-4 focus:ring-brand-100";

export function QuoteForm({
  locale,
  products,
}: {
  locale: Locale;
  products: Product[];
}) {
  const t = ui[locale];
  const [form, setForm] = useState<FormState>(emptyForm);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>(
    {},
  );
  const [sent, setSent] = useState(false);
  const [lastUrl, setLastUrl] = useState("");

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next: Partial<Record<keyof FormState, string>> = {};

    if (!form.name.trim()) next.name = t.contactPage.form.required;
    if (!form.email.trim()) {
      next.email = t.contactPage.form.required;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = t.contactPage.form.invalidEmail;
    }
    if (!form.message.trim()) next.message = t.contactPage.form.required;

    setErrors(next);
    if (Object.keys(next).length > 0) return;

    const productLabel =
      products.find((product) => product.slug === form.product)?.name[locale] ??
      t.contactPage.form.other;

    const lines =
      locale === "id"
        ? [
            "Halo PT Hardo Soloplast, saya ingin meminta penawaran.",
            `Nama: ${form.name}`,
            form.company ? `Perusahaan: ${form.company}` : null,
            `Email: ${form.email}`,
            form.phone ? `Telepon: ${form.phone}` : null,
            `Produk: ${productLabel}`,
            `Pesan: ${form.message}`,
          ]
        : [
            "Hello PT Hardo Soloplast, I would like to request a quotation.",
            `Name: ${form.name}`,
            form.company ? `Company: ${form.company}` : null,
            `Email: ${form.email}`,
            form.phone ? `Phone: ${form.phone}` : null,
            `Product: ${productLabel}`,
            `Message: ${form.message}`,
          ];

    const text = lines.filter(Boolean).join("\n");
    const url = whatsappLink(text);
    setLastUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
    void submitInquiryAction({
      locale,
      name: form.name,
      company: form.company,
      email: form.email,
      phone: form.phone,
      productSlug: form.product,
      message: form.message,
    });
    setSent(true);
  }

  if (sent) {
    return (
      <div
        className="rounded-2xl border border-brand-100 bg-brand-50 p-6 sm:p-8"
        role="status"
        aria-live="polite"
      >
        <CheckCircle2 className="h-10 w-10 text-brand-700" aria-hidden />
        <h3 className="mt-4 text-xl font-bold text-brand-950">
          {t.contactPage.form.success}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          {t.contactPage.form.note}
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <a
            href={lastUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonClasses("primary", "md")}
          >
            <MessageCircle className="h-4 w-4" aria-hidden />
            {t.actions.whatsapp}
          </a>
          <button
            type="button"
            onClick={() => {
              setForm(emptyForm);
              setSent(false);
            }}
            className={buttonClasses("secondary", "md")}
          >
            {t.contactPage.form.submit}
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field
          id="name"
          label={t.contactPage.form.name}
          error={errors.name}
        >
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            value={form.name}
            onChange={(event) => update("name", event.target.value)}
            placeholder={t.contactPage.form.namePlaceholder}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
            className={cn(inputClass, errors.name && "border-red-300")}
          />
        </Field>
        <Field
          id="company"
          label={t.contactPage.form.company}
          error={errors.company}
        >
          <input
            id="company"
            name="company"
            type="text"
            autoComplete="organization"
            value={form.company}
            onChange={(event) => update("company", event.target.value)}
            placeholder={t.contactPage.form.companyPlaceholder}
            className={inputClass}
          />
        </Field>
        <Field id="email" label={t.contactPage.form.email} error={errors.email}>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={(event) => update("email", event.target.value)}
            placeholder={t.contactPage.form.emailPlaceholder}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            className={cn(inputClass, errors.email && "border-red-300")}
          />
        </Field>
        <Field id="phone" label={t.contactPage.form.phone} error={errors.phone}>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={form.phone}
            onChange={(event) => update("phone", event.target.value)}
            placeholder={t.contactPage.form.phonePlaceholder}
            className={inputClass}
          />
        </Field>
      </div>

      <Field
        id="product"
        label={t.contactPage.form.product}
        error={errors.product}
      >
        <select
          id="product"
          name="product"
          value={form.product}
          onChange={(event) => update("product", event.target.value)}
          className={cn(inputClass, "appearance-none pr-10")}
        >
          <option value="">{t.contactPage.form.productPlaceholder}</option>
          {products.map((product) => (
            <option key={product.slug} value={product.slug}>
              {product.name[locale]}
            </option>
          ))}
          <option value="other">{t.contactPage.form.other}</option>
        </select>
      </Field>

      <Field
        id="message"
        label={t.contactPage.form.message}
        error={errors.message}
      >
        <textarea
          id="message"
          name="message"
          rows={5}
          value={form.message}
          onChange={(event) => update("message", event.target.value)}
          placeholder={t.contactPage.form.messagePlaceholder}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
          className={cn(inputClass, "resize-y", errors.message && "border-red-300")}
        />
      </Field>

      <button type="submit" className={buttonClasses("primary", "lg", "w-full")}>
        <Send className="h-4 w-4" aria-hidden />
        {t.contactPage.form.submit}
      </button>
      <p className="text-xs leading-relaxed text-muted">
        {t.contactPage.form.note}
      </p>
    </form>
  );
}

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-1.5 block text-sm font-semibold text-brand-950"
      >
        {label}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} role="alert" className="mt-1 text-xs text-red-600">
          {error}
        </p>
      ) : null}
    </div>
  );
}
