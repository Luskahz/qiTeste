import type { ReactNode } from "react";

interface OptionCardProps {
  optionId: string;
  optionLabel: string;
  name: string;
  controlType: "radio" | "checkbox";
  selected: boolean;
  disabled?: boolean;
  ariaLabel: string;
  caption?: string;
  onChange: () => void;
  children: ReactNode;
}

export function OptionCard({
  optionId,
  optionLabel,
  name,
  controlType,
  selected,
  disabled,
  ariaLabel,
  caption,
  onChange,
  children
}: OptionCardProps) {
  return (
    <label
      className={`answer-option-card${selected ? " answer-option-card-selected" : ""}`}
      htmlFor={`${name}-${optionId}`}
      aria-label={ariaLabel}
    >
      <input
        id={`${name}-${optionId}`}
        className="answer-option-input"
        type={controlType}
        name={name}
        checked={selected}
        disabled={disabled}
        onChange={onChange}
      />
      <span className="answer-option-check" aria-hidden="true" />
      <span className="answer-option-letter">{optionLabel}</span>
      <span className="answer-option-main">{children}</span>
      {caption ? <span className="answer-option-caption">{caption}</span> : null}
    </label>
  );
}
