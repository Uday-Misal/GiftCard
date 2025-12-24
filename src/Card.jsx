import { useEffect, useState } from "react";

export default function Card({
  children,
  onNext,
  onBack,
  isLast,
  canGoBack,
  buttonText
}) {
  const [leaving, setLeaving] = useState(null); // "next" | "back"

  // 🔴 RESET animation state when card content changes
  useEffect(() => {
    setLeaving(null);
  }, [children]);

  const handleNext = () => {
    setLeaving("next");
    setTimeout(() => onNext(), 400);
  };

  const handleBack = () => {
    setLeaving("back");
    setTimeout(() => onBack(), 400);
  };

  return (
    <div className="card-container">
      <div
        className={`card ${
          leaving === "next"
            ? "card-exit-next"
            : leaving === "back"
            ? "card-exit-back"
            : "card-enter"
        }`}
      >
        {children}

        <div className="card-actions">
          {canGoBack && (
            <button className="back-btn" onClick={handleBack}>
              Back
            </button>
          )}

          {!isLast && (
            <button className="next-btn" onClick={handleNext}>
              {buttonText}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
