import { useEffect, useRef, useState } from "react";
import { FiCheck, FiChevronDown } from "react-icons/fi";

const Dropdown = ({
  id,
  value,
  options,
  onChange,
  onBlur,
  placeholder = "Select an option",
  ariaLabel,
  ariaDescribedBy,
  icon: Icon,
  disabled = false,
  invalid = false,
  placement = "bottom",
  compact = false,
}) => {
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const dropdownRef = useRef(null);
  const buttonRef = useRef(null);

  const selectedIndex = options.findIndex(
    (option) => String(option.value) === String(value),
  );
  const selectedOption = options[selectedIndex];

  const closeDropdown = () => {
    setOpen(false);
    onBlur?.();
  };

  const openDropdown = () => {
    if (disabled) return;
    setActiveIndex(selectedIndex >= 0 ? selectedIndex : 0);
    setOpen(true);
  };

  useEffect(() => {
    const closeOnOutsideClick = (event) => {
      if (open && !dropdownRef.current?.contains(event.target)) {
        setOpen(false);
        onBlur?.();
      }
    };

    document.addEventListener("mousedown", closeOnOutsideClick);
    return () => document.removeEventListener("mousedown", closeOnOutsideClick);
  }, [onBlur, open]);

  const selectOption = (option) => {
    onChange(option.value);
    closeDropdown();
    buttonRef.current?.focus();
  };

  const handleKeyDown = (event) => {
    if (disabled) return;

    if (event.key === "Escape") {
      closeDropdown();
      return;
    }

    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (options.length === 0) return;

      if (!open) {
        openDropdown();
        return;
      }

      const direction = event.key === "ArrowDown" ? 1 : -1;
      setActiveIndex((index) =>
        (index + direction + options.length) % options.length,
      );
      return;
    }

    if ((event.key === "Enter" || event.key === " ") && open) {
      event.preventDefault();
      if (options[activeIndex]) selectOption(options[activeIndex]);
    }
  };

  const triggerSize = compact
    ? "h-9 min-w-20 rounded-lg pl-3 pr-8 text-sm font-semibold"
    : `h-13 w-full rounded-xl pr-11 text-base ${Icon ? "pl-12" : "pl-4"}`;

  return (
    <div className="relative" ref={dropdownRef}>
      {Icon && (
        <Icon
          aria-hidden="true"
          className="pointer-events-none absolute left-4 top-1/2 z-10 size-5 -translate-y-1/2 text-slate-400"
        />
      )}

      <button
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-invalid={invalid}
        aria-label={ariaLabel}
        aria-describedby={ariaDescribedBy}
        className={`${triggerSize} truncate border text-left outline-none transition focus:ring-4 ${
          disabled
            ? "cursor-not-allowed border-slate-200 bg-slate-100 text-slate-500"
            : "border-slate-300 bg-white text-slate-950 hover:border-slate-400 focus:border-teal-600 focus:ring-teal-100"
        } ${invalid ? "border-rose-400 focus:border-rose-500 focus:ring-rose-100" : ""}`}
        disabled={disabled}
        id={id}
        onClick={() => (open ? closeDropdown() : openDropdown())}
        onKeyDown={handleKeyDown}
        ref={buttonRef}
        type="button"
      >
        <span className={selectedOption ? "" : "text-slate-400"}>
          {selectedOption?.label || placeholder}
        </span>
      </button>

      <FiChevronDown
        aria-hidden="true"
        className={`pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-slate-500 transition-transform ${
          open ? "rotate-180" : ""
        }`}
      />

      {open && (
        <div
          aria-label={ariaLabel}
          className={`absolute left-0 z-50 max-h-60 min-w-full overflow-y-auto rounded-xl border border-slate-200 bg-white py-1.5 shadow-xl shadow-slate-950/15 ${
            placement === "top" ? "bottom-full mb-1" : "top-full mt-1"
          }`}
          role="listbox"
        >
          {options.length === 0 ? (
            <p className="whitespace-nowrap px-4 py-3 text-sm text-slate-400">
              No options available
            </p>
          ) : (
            options.map((option, index) => {
              const selected = String(option.value) === String(value);

              return (
                <button
                  aria-selected={selected}
                  className={`flex w-full items-center justify-between gap-4 whitespace-nowrap px-4 py-2.5 text-left text-sm transition ${
                    selected
                      ? "bg-teal-50 font-semibold text-teal-700"
                      : "text-slate-600 hover:bg-slate-50 hover:text-slate-950"
                  } ${activeIndex === index && !selected ? "bg-slate-50" : ""}`}
                  key={option.value}
                  onClick={() => selectOption(option)}
                  onMouseEnter={() => setActiveIndex(index)}
                  role="option"
                  type="button"
                >
                  {option.label}
                  {selected && <FiCheck aria-hidden="true" className="size-4" />}
                </button>
              );
            })
          )}
        </div>
      )}
    </div>
  );
};

export default Dropdown;
