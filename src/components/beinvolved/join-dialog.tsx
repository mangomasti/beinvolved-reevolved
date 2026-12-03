import { toast } from "sonner";
import { type Club } from "@/data/mock";
import { canMarkInterested } from "@/lib/profile";
import { usePrototype } from "@/context/prototype-context";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";
import { JoiningFacts } from "./joining-facts";
export function JoinDialog({ club }: { club: Club }) {
  const { saveClub } = usePrototype();
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Join</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>How to join {club.name}</DialogTitle>
          <DialogDescription>{club.category}</DialogDescription>
        </DialogHeader>
        {!club.accepting && (
          <p className="membership-notice">This club is not accepting members right now</p>
        )}
        <JoiningFacts club={club} />
        <DialogFooter>
          <Button
            disabled={!canMarkInterested(club)}
            onClick={() => {
              if (!canMarkInterested(club)) return;
              saveClub(club.id);
              toast("Added to your saved clubs");
            }}
          >
            Mark as interested
          </Button>
          <DialogClose asChild>
            <Button variant="secondary">Close</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
