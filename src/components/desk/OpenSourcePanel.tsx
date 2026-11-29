import {
  ArrowUpRight,
  CircleDot,
  GitMerge,
  GitPullRequest,
  GitPullRequestClosed,
} from "lucide-react";
import {
  OPEN_SOURCE,
  issueUrl,
  myPrsUrl,
  prUrl,
  repoUrl,
  type Contribution,
  type PrStatus,
} from "@/data/openSource";

/** GitHub's own colour language: purple = merged, green = open, grey = closed. */
const STATUS: Record<PrStatus, { label: string; icon: typeof GitMerge; className: string }> = {
  merged: {
    label: "Merged",
    icon: GitMerge,
    className: "bg-[#8250df]/10 text-[#8250df] ring-[#8250df]/25",
  },
  open: {
    label: "In review",
    icon: GitPullRequest,
    className: "bg-[#1a7f37]/10 text-[#1a7f37] ring-[#1a7f37]/25",
  },
  closed: {
    label: "Closed",
    icon: GitPullRequestClosed,
    className: "bg-foreground/[0.04] text-muted-foreground ring-foreground/10",
  },
};
const ORDER: Record<PrStatus, number> = { merged: 0, open: 1, closed: 2 };

// newest merges first, then open PRs, then closed ones
const sortContributions = (list: Contribution[]) =>
  [...list].sort(
    (a, b) =>
      ORDER[a.status] - ORDER[b.status] || (b.mergedAt ?? "").localeCompare(a.mergedAt ?? ""),
  );

// fixed time zone so server and browser render the same text
const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });

const all = OPEN_SOURCE.flatMap((p) => p.contributions);
const mergedCount = all.filter((c) => c.status === "merged").length;
const openCount = all.filter((c) => c.status === "open").length;

export function OpenSourcePanel() {
  return (
    <div className="mt-3">
      <h3 className="font-newsreader text-3xl font-bold text-foreground">Open Source</h3>
      <p className="mt-1 text-sm text-foreground/80">
        Pull requests to the infrastructure I like building on.
      </p>
      <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.16em] text-foreground/70">
        {mergedCount} merged · {openCount} in review · {OPEN_SOURCE.length} projects
      </p>

      <div className="mt-6 space-y-8">
        {OPEN_SOURCE.map((project) => (
          <section key={project.id} aria-labelledby={`oss-${project.id}`}>
            <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-1 border-b border-border/60 pb-2">
              <div className="flex items-center gap-3">
                <img
                  src={project.logo}
                  alt={`${project.name} logo`}
                  width={44}
                  height={44}
                  loading="lazy"
                  draggable={false}
                  className="h-11 w-11 shrink-0 rounded-lg border border-border/60 bg-white object-contain"
                />
                <div>
                  <h4
                    id={`oss-${project.id}`}
                    className="font-newsreader text-2xl font-bold leading-none text-foreground"
                  >
                    {project.name}
                  </h4>
                  <p className="mt-1 text-xs text-muted-foreground">{project.tagline}</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-x-3 gap-y-1 font-mono text-[11px] text-foreground/70">
                {project.repos.map((repo) => (
                  <a
                    key={repo}
                    href={repoUrl(repo)}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-0.5 hover:text-foreground"
                  >
                    {repo}
                    <ArrowUpRight className="h-3 w-3" aria-hidden />
                  </a>
                ))}
                <a
                  href={myPrsUrl(project.repos[0])}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-0.5 text-primary hover:underline"
                >
                  all my PRs
                  <ArrowUpRight className="h-3 w-3" aria-hidden />
                </a>
              </div>
            </div>

            <ul className="mt-3 space-y-2.5">
              {sortContributions(project.contributions).map((c) => {
                const status = STATUS[c.status];
                const StatusIcon = status.icon;
                return (
                  <li
                    key={`${c.repo}#${c.number}`}
                    className="rounded-md border border-border/60 bg-paper/80 p-3 transition-colors hover:border-foreground/20"
                  >
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide ring-1 ${status.className}`}
                      >
                        <StatusIcon className="h-3 w-3" aria-hidden />
                        {status.label}
                      </span>
                      <a
                        href={prUrl(c)}
                        target="_blank"
                        rel="noreferrer"
                        className="text-sm font-medium text-foreground hover:underline"
                      >
                        {c.title}
                      </a>
                    </div>

                    <p className="mt-1 font-mono text-[11px] text-muted-foreground">
                      <a
                        href={prUrl(c)}
                        target="_blank"
                        rel="noreferrer"
                        className="hover:text-foreground"
                      >
                        {c.repo !== project.repos[0] ? c.repo.split("/")[1] : ""}#{c.number}
                      </a>
                      {c.mergedAt ? ` · merged ${formatDate(c.mergedAt)}` : ""}
                    </p>

                    <p className="mt-1.5 text-sm leading-6 text-foreground/80">{c.note}</p>

                    {c.issue && (
                      <a
                        href={issueUrl(c.issue)}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-1.5 inline-flex items-start gap-1.5 text-xs text-foreground/65 hover:text-foreground"
                      >
                        <CircleDot className="mt-0.5 h-3 w-3 shrink-0" aria-hidden />
                        <span>
                          <span className="font-mono">issue #{c.issue.number}</span> ·{" "}
                          {c.issue.title}
                        </span>
                      </a>
                    )}
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
