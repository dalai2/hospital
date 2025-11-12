"use client";

import { useState } from "react";

interface FAQItemProps {
  question: string;
  answer: string;
  id: string;
}

export function FAQItem({ question, answer, id }: FAQItemProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={`accordion-item ${isOpen ? "opened" : ""}`}>
      <button
        className="accordion__header w-full text-left"
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-controls={id}
      >
        <span className="accordion__title">{question}</span>
      </button>
      {isOpen && (
        <div id={id} className="accordion__body text-body whitespace-pre-line">
          {answer}
        </div>
      )}
    </div>
  );
}

