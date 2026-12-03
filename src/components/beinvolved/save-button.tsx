import { Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { usePrototype } from "@/context/prototype-context";

export function SaveButton({
  clubId,
  name,
  iconOnly = false,
}: {
  clubId: number;
  name: string;
  iconOnly?: boolean;
}) {
  const { savedClubIds, toggleSaved } = usePrototype();
  const saved = savedClubIds.includes(clubId);
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button
          variant={iconOnly ? "save" : "secondary"}
          size={iconOnly ? "icon" : "default"}
          aria-label={`${saved ? "Unsave" : "Save"} ${name}`}
          aria-pressed={saved}
          onClick={() => toggleSaved(clubId)}
        >
          <Heart className={saved ? "text-primary fill-current" : ""} aria-hidden="true" />
          {!iconOnly && (saved ? "Saved" : "Save")}
        </Button>
      </TooltipTrigger>
      <TooltipContent>{saved ? "Remove from saved clubs" : "Save club"}</TooltipContent>
    </Tooltip>
  );
}
