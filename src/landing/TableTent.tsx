import "./table-tent.css";

export default function TableTent({ language }: { language: "ar" | "en" }) {
  return (
    <div className="table-tent" dir="ltr" aria-hidden="true">
      <div className="table-tent__shadow" />
      <div className="table-tent__fold">
        <div className="table-tent__back" />
        <div className="table-tent__front">
          <div className="table-tent__print">
            <span className="table-tent__brand">Syrian QR</span>
            <span className="table-tent__mark" />
            <span className="table-tent__title" lang={language}>
              {language === "ar" ? "القائمة" : "Menu"}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
