import { useState } from "react";
import { Check, ChefHat } from "lucide-react";
import TableTent from "./TableTent";
import "./table-guide.css";

const steps = [
  {
    label: { ar: "رمز الطاولة", en: "Table code" },
    detail: {
      ar: "امسح رمز الـ QR الموجود على طاولتك بكاميرا موبايلك. بيفتح معك منيو المطعم المرتبط بهالطاولة.",
      en: "Point your phone’s camera at the QR code on your table. It opens the restaurant’s menu for that table.",
    },
  },
  {
    label: { ar: "اختيار الأطباق", en: "Pick dishes" },
    detail: {
      ar: "اختار أطباقك والإضافات اللي بتحبّها. فيك تعدّل الكمية وتشوف طلبك كامل بالسلّة.",
      en: "Choose your dishes and extras. You can adjust quantities and review everything in your basket.",
    },
  },
  {
    label: { ar: "إرسال الطلب", en: "Send order" },
    detail: {
      ar: "راجع التفاصيل وأكّد الطلب ليوصل للمطبخ. فيك تتابع حالته من صفحة طلباتك.",
      en: "Review and confirm your order to send it to the kitchen. Follow its progress from your orders page.",
    },
  },
] as const;

export default function TableGuide({ language }: { language: "ar" | "en" }) {
  const [active, setActive] = useState(0);
  const en = language === "en";
  const dishes = en ? ["Hummus", "Fattoush"] : ["حمّص", "فتّوش"];

  return (
    <section
      className="guide-table-note guide-width"
      id="how-it-works"
      tabIndex={-1}
      aria-labelledby="table-title"
    >
      <div className="table-guide-copy">
        <h2 id="table-title">
          {en ? "How table ordering works" : "كيف بتطلب من الطاولة؟"}
        </h2>
        <div
          className="table-guide-steps"
          role="group"
          aria-labelledby="table-title"
        >
          {steps.map((step, index) => (
            <button
              type="button"
              key={step.label.en}
              onClick={() => setActive(index)}
              aria-pressed={active === index}
              aria-controls="table-instructions"
            >
              {step.label[language]}
            </button>
          ))}
        </div>
        <p id="table-instructions" role="status">
          {steps[active].detail[language]}
        </p>
      </div>
      <div className="table-guide-stage" aria-hidden="true">
        <div className="table-guide-object" key={active}>
          {active === 0 && <TableTent language={language} />}
          {active === 1 && (
            <div className="table-guide-phone">
              <div className="table-guide-phone-screen">
                <img
                  src="/images/syrian-table-hero.webp"
                  alt=""
                  loading="lazy"
                />
                <div className="table-guide-phone-menu">
                  <strong>{en ? "Sufra Sham" : "سُفرة الشام"}</strong>
                  {dishes.map((dish) => (
                    <span key={dish}>
                      {dish}
                      <Check size={14} />
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}
          {active === 2 && (
            <div className="table-guide-ticket">
              <ChefHat size={28} strokeWidth={1.6} />
              <strong>{en ? "Kitchen ticket" : "طلب المطبخ"}</strong>
              <div className="table-guide-ticket-lines">
                {dishes.map((dish) => (
                  <span key={dish}>
                    <bdi>1 ×</bdi>
                    {dish}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
