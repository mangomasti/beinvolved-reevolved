import { useState } from "react";
import { Check, Plus, Minus } from "lucide-react";
import { INTERESTS } from "@/data/mock";
import { MAX_INTERESTS, usePrototype } from "@/context/prototype-context";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

export function InterestPicker() {
  const [expanded, setExpanded] = useState(false);
  const { selectedInterests, toggleInterest } = usePrototype();
  return (
    <section className="interest-panel" aria-labelledby="interest-heading">
      <h3 id="interest-heading">What are you into?</h3>
      <div className="interest-chips">
        {INTERESTS.slice(0, expanded ? INTERESTS.length : 7).map((interest) => {
          const selected = selectedInterests.includes(interest);
          const disabled = !selected && selectedInterests.length >= MAX_INTERESTS;
          const button = (
            <Button
              variant="chip"
              aria-pressed={selected}
              disabled={disabled}
              onClick={() => toggleInterest(interest)}
            >
              {selected && <Check size={14} aria-hidden="true" />}
              {interest}
            </Button>
          );
          return disabled ? (
            <Tooltip key={interest}>
              <TooltipTrigger asChild>
                <span className="disabled-chip" tabIndex={0}>
                  {button}
                </span>
              </TooltipTrigger>
              <TooltipContent>Pick up to 5</TooltipContent>
            </Tooltip>
          ) : (
            <span key={interest}>{button}</span>
          );
        })}
        <Button variant="chip" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
          {expanded ? <Minus aria-hidden="true" /> : <Plus aria-hidden="true" />}
          {expanded ? "less" : "more"}
        </Button>
      </div>
      <p className="interest-helper">Pick up to 5 and we'll recommend clubs.</p>
    </section>
  );
}
