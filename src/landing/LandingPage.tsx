import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  Globe2,
  ScanLine,
  Search,
  Leaf,
  X,
} from "lucide-react";
import { Button, EmptyState, FoodPhoto } from "../components/AppKit";
import "../features/customer/app.css";
import "./landing.css";

const restaurants = [
  {
    slug: "sufra",
    name: { ar: "سُفرة الشام", en: "Sufra Sham" },
    cuisine: {
      ar: "مطبخ شامي · مقبلات ومشاوي",
      en: "Levantine · Mezze & grills",
    },
    image: "/images/syrian-table-hero.webp",
    type: "food",
  },
  {
    slug: "cozy",
    name: { ar: "Cozy Corner", en: "Cozy Corner" },
    cuisine: {
      ar: "قهوة · حلويات ولقمات خفيفة",
      en: "Coffee · Sweets & light bites",
    },
    image: "/images/coffee.webp",
    type: "coffee",
  },
];

const categories = [
  { id: "all", ar: "الكل", en: "All" },
  { id: "food", ar: "مطبخ شامي", en: "Levantine" },
  { id: "coffee", ar: "قهوة", en: "Coffee" },
] as const;

function searchText(value: string) {
  return value.trim().normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
}

export default function LandingPage({
  language,
  onToggleLanguage,
}: {
  language: "ar" | "en";
  onToggleLanguage: () => void;
}) {
  const en = language === "en";
  const t = (ar: string, english: string) => (en ? english : ar);
  const [query, setQuery] = useState("");
  const [category, setCategory] =
    useState<(typeof categories)[number]["id"]>("all");
  const searchInput = useRef<HTMLInputElement>(null);
  const needle = searchText(query);
  const results = restaurants.filter(
    ({ type, name, cuisine }) =>
      (category === "all" || category === type) &&
      searchText(
        `${name.ar} ${name.en} ${cuisine.ar} ${cuisine.en} دمشق Damascus`,
      ).includes(needle),
  );
  const resultsLabel =
    results.length === 0
      ? t("ما في أماكن مطابقة", "No places found")
      : results.length === 1
        ? t("مكان واحد", "1 place")
        : t("مكانين", "2 places");

  const clearSearch = () => {
    setQuery("");
    searchInput.current?.focus();
  };

  return (
    <div className="dining-guide" dir={en ? "ltr" : "rtl"} lang={language}>
      <a className="guide-skip" href="#restaurants">
        {t("انتقل إلى المطاعم", "Skip to restaurants")}
      </a>
      <div className="guide-sheet">
        <header className="guide-header">
          <a className="guide-brand" href="/" aria-label="SYRIAN QR">
            <span className="guide-brand__mark" aria-hidden="true">
              <Leaf size={18} />
            </span>
            <span dir="ltr">SYRIAN QR</span>
          </a>
          <nav
            className="guide-nav"
            aria-label={t("روابط الموقع", "Site links")}
          >
            <button
              type="button"
              className="guide-language"
              onClick={onToggleLanguage}
              aria-label={t("التبديل إلى الإنجليزية", "Switch to Arabic")}
            >
              <Globe2 size={16} aria-hidden="true" />
              <span lang={en ? "ar" : "en"}>{en ? "العربية" : "English"}</span>
            </button>
            <Link
              className="guide-admin"
              to="/admin"
              onClick={() => window.scrollTo({ top: 0, behavior: "instant" })}
            >
              {t("دخول المطاعم", "Staff sign in")}
              <ArrowUpRight
                size={16}
                className="guide-arrow"
                aria-hidden="true"
              />
            </Link>
          </nav>
        </header>

        <main id="restaurants" tabIndex={-1} aria-labelledby="guide-title">
          <section className="guide-banner">
          <h1 className="guide-title" id="guide-title">
            {t("منيوهات", "Menus in")} <em>{t("دمشق", "Damascus")}</em>
          </h1>
          </section>

          <div
            className="guide-toolbar"
            role="search"
            aria-label={t("البحث عن مكان", "Find a place")}
          >
            <div
              className="discovery-categories"
              role="group"
              aria-label={t("نوع المكان", "Filter by cuisine")}
            >
              {categories.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={category === item.id}
                  onClick={() => setCategory(item.id)}
                >
                  {item[language]}
                </button>
              ))}
            </div>
            <div className="discovery-search">
              <Search size={17} aria-hidden="true" />
              <input
                ref={searchInput}
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={t("مطعم أو نوع مطبخ", "Restaurant or cuisine")}
                aria-label={t(
                  "ابحث عن مطعم أو نوع مطبخ",
                  "Search by restaurant or cuisine",
                )}
              />
              {query && (
                <button
                  type="button"
                  onClick={clearSearch}
                  aria-label={t("مسح البحث", "Clear search")}
                >
                  <X size={15} aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          <p className="sr-only" role="status">
            {resultsLabel}
          </p>
          {results.length ? (
            <div className="guide-venues">
              {results.map((venue, index) => (
                <Link
                  key={venue.slug}
                  className="home-venue"
                  to={`/c/${venue.slug}`}
                  aria-label={t(
                    `افتح منيو ${venue.name.ar}`,
                    `Open menu for ${venue.name.en}`,
                  )}
                >
                  <FoodPhoto
                    className="venue-photo"
                    src={venue.image}
                    alt=""
                    priority={index === 0}
                  />
                  <div className="venue-caption">
                    <div className="venue-details">
                      <h2>
                        <bdi>{venue.name[language]}</bdi>
                      </h2>
                      <p>{venue.cuisine[language]}</p>
                    </div>
                    <span className="venue-menu">
                      {t("افتح المنيو", "Open menu")}
                      <ArrowUpRight
                        size={17}
                        className="guide-arrow"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <EmptyState
              icon={<Search aria-hidden="true" />}
              title={t("ما لقينا مكان مطابق", "No places found")}
              description={t(
                "جرّب اسم مطعم أو نوع مطبخ تاني.",
                "Try another restaurant name or cuisine.",
              )}
              action={
                <Button
                  type="button"
                  onClick={() => {
                    setCategory("all");
                    clearSearch();
                  }}
                >
                  {t("عرض كل الأماكن", "Show all places")}
                </Button>
              }
            />
          )}

          <section
            className="guide-table-note"
            aria-labelledby="table-title"
            id="how-it-works"
          >
            <div className="guide-table-note__title">
              <ScanLine size={23} strokeWidth={1.5} aria-hidden="true" />
              <h2 id="table-title">{t("على الطاولة", "At the table")}</h2>
            </div>
            <p>
              {t(
                "امسح رمز الـ QR على طاولتك ليفتح المنيو على موبايلك. اختار أطباقك وابعث طلبك للمطبخ.",
                "Scan the QR code on your table to open the menu on your phone. Choose your dishes and send your order to the kitchen.",
              )}
            </p>
          </section>
        </main>

        <footer className="guide-footer">
          <small dir="ltr">© {new Date().getFullYear()} SYRIAN QR</small>
          <span>{t("دمشق، سوريا", "Damascus, Syria")}</span>
        </footer>
      </div>
    </div>
  );
}
