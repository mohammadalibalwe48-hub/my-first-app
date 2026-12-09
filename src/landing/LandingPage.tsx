import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowDown,
  ArrowUpRight,
  Globe2,
  QrCode,
  Search,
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
  { id: "all", ar: "كل الأماكن", en: "All places" },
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
  const cover = restaurants[0];

  const clearSearch = () => {
    setQuery("");
    searchInput.current?.focus();
  };

  return (
    <div className="dining-guide" dir={en ? "ltr" : "rtl"} lang={language}>
      <a className="guide-skip" href="#restaurants">
        {t("انتقل إلى المطاعم", "Skip to restaurants")}
      </a>

      <header className="guide-header guide-width">
        <a className="guide-brand" href="/" aria-label="SYRIAN QR" dir="ltr">
          <span className="guide-brand-mark" aria-hidden="true" />
          Syrian QR
        </a>
        <nav
          className="guide-nav"
          aria-label={t("دليل المطاعم", "Dining guide")}
        >
          <a href="#restaurants">
            {t("المطاعم والمقاهي", "Restaurants & cafés")}
          </a>
          <a href="#how-it-works">{t("الطلب من الطاولة", "At the table")}</a>
        </nav>
        <div className="guide-tools">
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
              size={15}
              className="guide-arrow"
              aria-hidden="true"
            />
          </Link>
        </div>
      </header>

      <main>
        <section className="guide-cover" aria-labelledby="guide-title">
          <div className="guide-cover-copy">
            <h1 id="guide-title">
              {t("على سفرة", "A table in")} <em>{t("الشام", "Damascus.")}</em>
            </h1>
            <p>
              {t(
                "قوائم مطاعم دمشق ومقاهيها، من المشاوي عالفحم لفنجان قهوة بعد الظهر.",
                "Find a menu for charcoal grills, mezze to share, or an afternoon coffee.",
              )}
            </p>
            <a className="guide-browse" href="#restaurants">
              {t("تصفّح القوائم", "Browse menus")}
              <ArrowDown size={17} aria-hidden="true" />
            </a>
          </div>
          <Link
            className="guide-cover-photo"
            to={`/c/${cover.slug}`}
            aria-label={t(
              `افتح منيو ${cover.name.ar}`,
              `Open menu for ${cover.name.en}`,
            )}
          >
            <FoodPhoto src={cover.image} alt="" priority />
            <span className="guide-photo-caption">
              <bdi>{cover.name[language]}</bdi>
              <ArrowUpRight
                size={17}
                className="guide-arrow"
                aria-hidden="true"
              />
            </span>
          </Link>
        </section>

        <section
          className="guide-directory guide-width"
          id="restaurants"
          tabIndex={-1}
          aria-labelledby="directory-title"
        >
          <div className="guide-directory-head">
            <h2 id="directory-title">
              {t("المطاعم والمقاهي", "Restaurants & cafés")}
            </h2>
            <div
              className="discovery-search"
              role="search"
              aria-label={t("بحث المنيوهات", "Menu search")}
            >
              <Search size={18} aria-hidden="true" />
              <input
                ref={searchInput}
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={t(
                  "اسم المطعم أو نوع المطبخ",
                  "Restaurant or cuisine",
                )}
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
                  <X size={16} aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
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

          <p className="sr-only" role="status">
            {resultsLabel}
          </p>
          {results.length ? (
            <ul className="guide-venues" role="list">
              {results.map((venue) => (
                <li key={venue.slug}>
                  <Link
                    className="home-venue"
                    to={`/c/${venue.slug}`}
                    aria-label={t(
                      `افتح منيو ${venue.name.ar}`,
                      `Open menu for ${venue.name.en}`,
                    )}
                  >
                    <FoodPhoto
                      className="guide-thumb"
                      src={venue.image}
                      alt=""
                    />
                    <div className="guide-venue-copy">
                      <h3>
                        <bdi>{venue.name[language]}</bdi>
                      </h3>
                      <p>{venue.cuisine[language]}</p>
                    </div>
                    <span className="guide-menu-arrow" aria-hidden="true">
                      <ArrowUpRight size={20} className="guide-arrow" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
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
        </section>

        <section
          className="guide-table-note guide-width"
          id="how-it-works"
          tabIndex={-1}
          aria-labelledby="table-title"
        >
          <QrCode size={34} strokeWidth={1.6} aria-hidden="true" />
          <h2 id="table-title">
            {t("قاعد بالمطعم؟", "Already at the table?")}
          </h2>
          <p>
            {t(
              "امسح رمز الـ QR على طاولتك ليفتح منيو المطعم. اختار أطباقك وابعث طلبك للمطبخ.",
              "Scan the QR code on your table to open its menu. Pick your dishes and send your order to the kitchen.",
            )}
          </p>
        </section>
      </main>

      <footer className="guide-footer guide-width">
        <small dir="ltr">© {new Date().getFullYear()} Syrian QR</small>
        <span>{t("دمشق، سوريا", "Damascus, Syria")}</span>
      </footer>
    </div>
  );
}
