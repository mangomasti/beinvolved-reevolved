import { type Club } from "@/data/mock";
import { joiningFacts } from "@/lib/profile";
export function JoiningFacts({ club }: { club: Club }) {
  const facts = joiningFacts(club);
  return (
    <dl className="joining-facts">
      <div>
        <dt>Meets</dt>
        <dd>{facts.meets}</dd>
      </div>
      <div>
        <dt>Time</dt>
        <dd>{facts.time}</dd>
      </div>
      <div>
        <dt>Dues</dt>
        <dd>{facts.dues}</dd>
      </div>
      <div>
        <dt>Requirements</dt>
        <dd>{facts.requirements}</dd>
      </div>
      <div className="joining-steps">
        <dt>How to join</dt>
        <dd>
          <ol>
            {facts.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </dd>
      </div>
    </dl>
  );
}
