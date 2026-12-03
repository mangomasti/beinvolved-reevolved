import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { showsInlineOptions } from "@/lib/filter-presentation";

interface FilterDropdownProps {
  label: string;
  options: readonly string[];
  selected: string[];
  open: boolean;
  onOpen: () => void;
  onToggle: (option: string) => void;
  initialOptionCount?: number;
}
export function FilterDropdown({
  label,
  options,
  selected,
  open,
  onOpen,
  onToggle,
  initialOptionCount,
}: FilterDropdownProps) {
  const id = useId();
  const [expanded, setExpanded] = useState(false);
  const inline = showsInlineOptions(options);
  const visibleOptions =
    initialOptionCount && !expanded ? options.slice(0, initialOptionCount) : options;
  return (
    <div className="filter-dropdown">
      {inline ? (
        <div className="inline-filter-heading">
          <span>{label}</span>
          {selected.length > 0 && <span className="filter-count">{selected.length}</span>}
        </div>
      ) : (
        <Button
          variant="filter"
          aria-expanded={open}
          aria-controls={`${id}-options`}
          onClick={onOpen}
        >
          <span>{label}</span>
          {selected.length > 0 && <span className="filter-count">{selected.length}</span>}
          <ChevronDown
            aria-hidden="true"
            className={open ? "filter-chevron open" : "filter-chevron"}
          />
        </Button>
      )}
      {(inline || open) && (
        <div id={`${id}-options`} className="filter-options" role="group" aria-label={label}>
          {visibleOptions.map((option, index) => (
            <label key={option} htmlFor={`${id}-${index}`} className="filter-option">
              <Checkbox
                id={`${id}-${index}`}
                checked={selected.includes(option)}
                onCheckedChange={() => onToggle(option)}
              />
              <span>{option}</span>
            </label>
          ))}
          {initialOptionCount && options.length > initialOptionCount && (
            <Button
              variant="link"
              size="sm"
              onClick={() => setExpanded(!expanded)}
              aria-expanded={expanded}
            >
              {expanded ? "Show less" : `+ ${options.length - initialOptionCount} more`}
            </Button>
          )}
        </div>
      )}
    </div>
  );
}
