import { Info } from "lucide-react";

export function DataCurrencyNote({
  dataAsOf,
  verifyAgainst,
}: {
  dataAsOf: string;
  verifyAgainst: string;
}) {
  return (
    <div className="mx-auto mt-8 flex max-w-3xl gap-3 rounded-2xl border border-accent/20 bg-white p-5">
      <Info className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
      <p className="text-sm leading-relaxed text-body">
        Demand and regulatory figures on this page are drawn from{" "}
        <span className="rounded bg-panel px-1.5 py-0.5 font-mono text-xs text-accent">
          [source — to confirm before publish]
        </span>{" "}
        and are current as of{" "}
        <span className="rounded bg-panel px-1.5 py-0.5 font-mono text-xs text-accent">
          {dataAsOf}
        </span>
        . Trade terms change — verify against {verifyAgainst} before acting.
      </p>
    </div>
  );
}
