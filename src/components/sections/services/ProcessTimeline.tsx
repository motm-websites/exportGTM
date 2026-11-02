import { ProcessStepper } from "./ProcessStepper";

export function ProcessTimeline({
  note,
  tone = "default",
  steps,
}: {
  note: React.ReactNode;
  tone?: "default" | "panel";
  steps?: { title: string; description: string }[];
}) {
  return <ProcessStepper note={note} tone={tone} steps={steps} />;
}
