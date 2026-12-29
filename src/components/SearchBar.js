import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Search, X } from "lucide-react";
import { getSuggestions } from "../utils/restaurants";
import useDismiss from "../utils/useDismiss";
import DishImage from "./DishImage";
import Popover from "./Popover";

// Restaurant, cuisine and dish search with keyboard-friendly suggestions.
const SearchBar = ({ query = "", onSearch }) => {
  const [text, setText] = useState(query);
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const inputRef = useRef(null);
  const listId = useId();
  const navigate = useNavigate();
  const { state } = useLocation();
  const suggestions = useMemo(() => getSuggestions(text), [text]);
  const close = useCallback(() => setIsOpen(false), []);
  const ref = useDismiss(isOpen, close);

  useEffect(() => setText(query), [query]);

  // The search button in the header sends people here.
  useEffect(() => {
    if (state?.focusSearch) inputRef.current?.focus();
  }, [state]);

  const submit = () => {
    close();
    inputRef.current?.blur();
    onSearch(text.trim());
  };

  const pick = (suggestion) => {
    close();
    setText("");
    navigate(suggestion.to);
  };

  const onKeyDown = (event) => {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      if (!suggestions.length) return;
      event.preventDefault();
      setIsOpen(true);
      const step = event.key === "ArrowDown" ? 1 : -1;
      setActiveIndex(
        (index) => (index + step + suggestions.length) % suggestions.length,
      );
    }
  };

  return (
    <div ref={ref} className="relative z-20">
      <form
        role="search"
        onSubmit={(event) => {
          event.preventDefault();
          if (isOpen && suggestions[activeIndex]) pick(suggestions[activeIndex]);
          else submit();
        }}
        className="flex items-center gap-2 rounded-full border border-ink/10 bg-white p-1.5 pl-5 shadow-card transition focus-within:border-brand-600 focus-within:ring-4 focus-within:ring-brand-600/15"
      >
        <Search className="h-5 w-5 shrink-0 text-ink-500" aria-hidden="true" />
        <input
          ref={inputRef}
          type="text"
          role="combobox"
          aria-label="Search restaurants, cuisines or dishes"
          aria-autocomplete="list"
          aria-expanded={isOpen && suggestions.length > 0}
          aria-controls={listId}
          aria-activedescendant={
            isOpen && suggestions[activeIndex]
              ? `${listId}-${activeIndex}`
              : undefined
          }
          autoComplete="off"
          enterKeyHint="search"
          className="min-w-0 flex-1 bg-transparent py-2 text-base placeholder:text-ink-500 focus:outline-none focus-visible:ring-0 focus-visible:ring-offset-0"
          placeholder="Search a restaurant or dish"
          value={text}
          onChange={(event) => {
            setText(event.target.value);
            setActiveIndex(-1);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
          onKeyDown={onKeyDown}
        />
        {text && (
          <button
            type="button"
            aria-label="Clear search"
            onClick={() => {
              setText("");
              onSearch("");
              inputRef.current?.focus();
            }}
            className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-ink-500 transition-colors hover:bg-cream-200 hover:text-ink"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        )}
        <button type="submit" className="btn-primary">
          Search
        </button>
      </form>

      <Popover
        isOpen={isOpen && suggestions.length > 0}
        className="inset-x-0 top-full mt-2 max-h-96 overflow-y-auto p-2"
      >
        <ul id={listId} role="listbox" aria-label="Search suggestions">
          {suggestions.map((suggestion, index) => (
            <li
              key={suggestion.id}
              id={`${listId}-${index}`}
              role="option"
              aria-selected={index === activeIndex}
              onClick={() => pick(suggestion)}
              onMouseEnter={() => setActiveIndex(index)}
              className={`flex cursor-pointer items-center gap-3 rounded-xl p-2 ${
                index === activeIndex ? "bg-cream-100" : ""
              }`}
            >
              <DishImage
                src={suggestion.image}
                width={96}
                height={96}
                className="h-11 w-11 shrink-0 rounded-lg"
              />
              <span className="min-w-0">
                <span className="block truncate text-sm font-semibold">
                  {suggestion.label}
                </span>
                <span className="block truncate text-xs text-ink-500">
                  {suggestion.type}
                </span>
              </span>
            </li>
          ))}
        </ul>
      </Popover>
    </div>
  );
};

export default SearchBar;
