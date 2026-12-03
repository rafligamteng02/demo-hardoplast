import {
  Boxes,
  Layers,
  Palette,
  Ruler,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { ui } from "@/content/ui";
import { getProducts } from "@/lib/data/products";
import type { Locale } from "@/lib/i18n";

import { CtaBand } from "../CtaBand";
import { PageHero } from "../PageHero";
import { ProductCard } from "../ProductCard";
import { Reveal } from "../Reveal";
import { Chip, Container, SectionHeading } from "../ui";

const customizeIcons: LucideIcon[] = [Ruler, Palette, Layers, Boxes];

export async function ProductsPage({ locale }: { locale: Locale }) {
  const t = ui[locale];
  const products = await getProducts();
  const categories = Array.from(
    new Set(products.map((product) => product.category[locale])),
  );

  return (
    <>
      <PageHero
        locale={locale}
        eyebrow={t.productsPage.hero.eyebrow}
        title={t.productsPage.hero.title}
        description={t.productsPage.hero.description}
        image="/images/warehouse.jpg"
        crumb={t.nav.products}
      />

      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
            <SectionHeading
              eyebrow={t.productsPage.hero.eyebrow}
              title={t.productsPage.intro.title}
              description={t.productsPage.intro.description}
            />
            <div className="flex flex-wrap gap-2 lg:justify-end">
              {categories.map((category) => (
                <Chip key={category} tone="brand">
                  {category}
                </Chip>
              ))}
            </div>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product, index) => (
              <Reveal key={product.slug} delay={index * 60}>
                <ProductCard product={product} locale={locale} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-surface py-16 sm:py-20 lg:py-24">
        <Container>
          <SectionHeading
            eyebrow={t.productsPage.customize.eyebrow}
            title={t.productsPage.customize.title}
            description={t.productsPage.customize.description}
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {t.productsPage.customize.items.map((item, index) => {
              const Icon = customizeIcons[index] ?? Boxes;
              return (
                <Reveal key={item.title} delay={index * 70}>
                  <div className="h-full rounded-2xl border border-line bg-white p-6 shadow-soft">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
                      <Icon className="h-5 w-5" aria-hidden />
                    </span>
                    <h3 className="mt-4 text-base font-bold text-brand-950">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      <CtaBand
        locale={locale}
        title={t.productsPage.cta.title}
        description={t.productsPage.cta.description}
      />
    </>
  );
}
