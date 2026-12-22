import { useRef, useState } from "react";
import { AtlasButton } from "./design/AtlasAtoms";

type ExampleStep = "received" | "working" | "waiting" | "review";

export default function WorkflowExample() {
  const [step, setStep] = useState<ExampleStep>("received");
  const primary = useRef<HTMLButtonElement>(null);
  const transitions: Record<ExampleStep, { label: string; next: ExampleStep }> = {
    received: { label: "Start work", next: "working" },
    working: { label: "Send for review", next: "review" },
    waiting: { label: "Details received", next: "working" },
    review: { label: "Start again", next: "received" },
  };
  const descriptions: Record<ExampleStep, { label: string; copy: string }> = {
    received: { label: "Received", copy: "The request is logged. The person who sent it can see it hasn’t been picked up yet." },
    working: { label: "In progress", copy: "Someone is working on the request. If they need more information, the status should say who needs to act." },
    waiting: { label: "Waiting for details", copy: "The next move belongs to the requester. This is different from work still being in progress." },
    review: { label: "Ready for review", copy: "The change is ready to look at. It hasn’t been published." },
  };

  return (
    <details className="atlas__example">
      <summary>Try a small workflow</summary>
      <p className="atlas__caption">Illustrative example. No live system or data.</p>
      <div className="atlas__state" role="status" aria-atomic="true">
        <strong>{descriptions[step].label}</strong>
        <p>{descriptions[step].copy}</p>
      </div>
      <div className="atlas__actions">
        <AtlasButton ref={primary} onClick={() => setStep(transitions[step].next)}>
          {transitions[step].label}
        </AtlasButton>
        {step === "working" && (
          <AtlasButton
            onClick={() => {
              primary.current?.focus();
              setStep("waiting");
            }}
          >
            Ask for a detail
          </AtlasButton>
        )}
      </div>
    </details>
  );
}
