import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { INTERESTS, type Interest } from "@/data/mock";

export const DEFAULT_SAVED_CLUB_IDS = [1, 11];
export const MAX_INTERESTS = 5;
export function toggleInterestSelection(current: Interest[], interest: Interest): Interest[] {
  if (current.includes(interest)) return current.filter((item) => item !== interest);
  return current.length < MAX_INTERESTS ? [...current, interest] : current;
}
export function readPreferences(raw: string | null): {
  savedClubIds: number[];
  selectedInterests: Interest[];
} {
  const defaults = {
    savedClubIds: [...DEFAULT_SAVED_CLUB_IDS],
    selectedInterests: [] as Interest[],
  };
  if (!raw) return defaults;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return defaults;
    const data = parsed as Record<string, unknown>;
    const saved = data["savedClubIds"];
    const interests = data["selectedInterests"];
    return {
      savedClubIds: Array.isArray(saved)
        ? [
            ...new Set(
              saved.filter(
                (id): id is number =>
                  typeof id === "number" && Number.isInteger(id) && id >= 1 && id <= 12,
              ),
            ),
          ]
        : defaults.savedClubIds,
      selectedInterests: Array.isArray(interests)
        ? [
            ...new Set(
              interests.filter((value): value is Interest =>
                INTERESTS.some((interest) => interest === value),
              ),
            ),
          ].slice(0, MAX_INTERESTS)
        : [],
    };
  } catch {
    return defaults;
  }
}
interface PrototypeState {
  savedClubIds: number[];
  selectedInterests: Interest[];
  toggleSaved: (id: number) => void;
  saveClub: (id: number) => void;
  toggleInterest: (interest: Interest) => void;
  setSelectedInterests: (interests: Interest[]) => void;
}
const PrototypeContext = createContext<PrototypeState | null>(null);
const STORAGE_KEY = "beinvolved-preferences";
export function PrototypeProvider({ children }: { children: ReactNode }) {
  const [savedClubIds, setSavedClubIds] = useState<number[]>([...DEFAULT_SAVED_CLUB_IDS]);
  const [selectedInterests, setInterests] = useState<Interest[]>([]);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    try {
      const preferences = readPreferences(localStorage.getItem(STORAGE_KEY));
      setSavedClubIds(preferences.savedClubIds);
      setInterests(preferences.selectedInterests);
    } catch {
      /* Storage can be unavailable in private browsing. */
    }
    setReady(true);
  }, []);
  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ savedClubIds, selectedInterests }));
    } catch {
      /* Keep in-memory state usable when storage is blocked. */
    }
  }, [ready, savedClubIds, selectedInterests]);
  return (
    <PrototypeContext.Provider
      value={{
        savedClubIds,
        selectedInterests,
        toggleSaved: (id) =>
          setSavedClubIds((current) =>
            current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
          ),
        saveClub: (id) =>
          setSavedClubIds((current) => (current.includes(id) ? current : [...current, id])),
        toggleInterest: (interest) =>
          setInterests((current) => toggleInterestSelection(current, interest)),
        setSelectedInterests: (interests) =>
          setInterests([...new Set(interests)].slice(0, MAX_INTERESTS)),
      }}
    >
      {children}
    </PrototypeContext.Provider>
  );
}
export function usePrototype() {
  const context = useContext(PrototypeContext);
  if (!context) throw new Error("usePrototype must be used inside PrototypeProvider");
  return context;
}
