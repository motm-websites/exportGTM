import { ProcessStepper } from "./ProcessStepper";

export function ProcessTimeline({
  note,
  tone = "default",
}: {
  note: string;
  tone?: "default" | "panel";
}) {
  return <ProcessStepper note={note} tone={tone} />;
}
