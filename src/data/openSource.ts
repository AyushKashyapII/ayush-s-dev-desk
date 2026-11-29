/**
 * Open-source contributions shown in Work → History → Open Source.
 *
 * Statuses are a snapshot from GitHub (last checked 2026-11-29). When a PR
 * merges or closes, update its `status` (and `mergedAt`) here.
 */

// project logos: the orgs' GitHub avatars, resized to 96px WebP (shown at ~44px)
import milvusLogo from "@/assets/desk/oss/milvus.webp";
import rayLogo from "@/assets/desk/oss/ray.webp";
import temporalLogo from "@/assets/desk/oss/temporal.webp";

export type PrStatus = "merged" | "open" | "closed";

export type Contribution = {
  /** "owner/name" — the repo the PR lives in */
  repo: string;
  number: number;
  title: string;
  status: PrStatus;
  /** YYYY-MM-DD, merged PRs only */
  mergedAt?: string;
  /** one plain-language line about what it does */
  note: string;
  issue?: { repo: string; number: number; title: string };
};

export type OpenSourceProject = {
  id: string;
  name: string;
  tagline: string;
  logo: string;
  repos: string[];
  contributions: Contribution[];
};

export const GITHUB_USER = "AyushKashyapII";

export const prUrl = (c: Pick<Contribution, "repo" | "number">) =>
  `https://github.com/${c.repo}/pull/${c.number}`;
export const issueUrl = (i: { repo: string; number: number }) =>
  `https://github.com/${i.repo}/issues/${i.number}`;
export const repoUrl = (repo: string) => `https://github.com/${repo}`;
export const myPrsUrl = (repo: string) =>
  `https://github.com/${repo}/pulls?q=is%3Apr+author%3A${GITHUB_USER}`;

export const OPEN_SOURCE: OpenSourceProject[] = [
  {
    id: "milvus",
    name: "Milvus",
    tagline: "Open-source vector database",
    logo: milvusLogo,
    repos: ["milvus-io/milvus", "milvus-io/milvus-proto"],
    contributions: [
      {
        repo: "milvus-io/milvus",
        number: 50666,
        title: "Bitwise operators (&, |, ^) in filter expressions",
        status: "merged",
        mergedAt: "2026-06-30",
        note: "1000+ lines across the protobuf plan, Go parser and C++ execution engine.",
        issue: {
          repo: "milvus-io/milvus",
          number: 24490,
          title: "Bitwise AND and OR operators in filter expression",
        },
      },
      {
        repo: "milvus-io/milvus",
        number: 51051,
        title: "Shift (<<, >>) and bitwise NOT (~) in filter expressions",
        status: "merged",
        mergedAt: "2026-07-27",
        note: "~ is rewritten at parse time to x ^ -1; shift amounts are range-checked.",
        issue: {
          repo: "milvus-io/milvus",
          number: 50964,
          title: "Complete the bitwise operator family: ~, << and >>",
        },
      },
      {
        repo: "milvus-io/milvus",
        number: 54171,
        title: "Correlated multi-column IN via AND/OR lowering",
        status: "merged",
        mergedAt: "2026-10-13",
        note: "Lowered at parse time with no proto or engine change; NULL-semantics tests added after review.",
        issue: {
          repo: "milvus-io/milvus",
          number: 52832,
          title: "Row value constructor IN predicate (tuple IN) for multi-field filtering",
        },
      },
      {
        repo: "milvus-io/milvus-proto",
        number: 630,
        title: "Decimal data type for fixed-point numeric fields",
        status: "merged",
        mergedAt: "2026-07-13",
        note: "The proto type slot for exact fixed-point numerics, carried via existing fields.",
        issue: {
          repo: "milvus-io/milvus",
          number: 50956,
          title: "Add Decimal/Numeric field type for exact fixed-point values",
        },
      },
      {
        repo: "milvus-io/milvus-proto",
        number: 650,
        title: "Canonical Decimal wire encoding",
        status: "merged",
        mergedAt: "2026-08-04",
        note: "Defines how Decimal values are encoded on the wire, so every SDK agrees.",
        issue: {
          repo: "milvus-io/milvus",
          number: 50956,
          title: "Add Decimal/Numeric field type for exact fixed-point values",
        },
      },
      {
        repo: "milvus-io/milvus",
        number: 51636,
        title: "Decimal field type for exact fixed-point numerics",
        status: "open",
        note: "The server-side implementation of Decimal, in design review.",
        issue: {
          repo: "milvus-io/milvus",
          number: 50956,
          title: "Add Decimal/Numeric field type for exact fixed-point values",
        },
      },
      {
        repo: "milvus-io/milvus",
        number: 52506,
        title: "Nested arithmetic in filter expressions",
        status: "open",
        note: "Depth-2 chained arithmetic inside scalar filters.",
        issue: {
          repo: "milvus-io/milvus",
          number: 51269,
          title: "Support nested / chained arithmetic in scalar filter expressions",
        },
      },
      {
        repo: "milvus-io/milvus",
        number: 53208,
        title: "Finite timeouts for proxy REST body reads",
        status: "open",
        note: "Replaces the 0s (unbounded) read/write timeout defaults with finite ones.",
        issue: {
          repo: "milvus-io/milvus",
          number: 53074,
          title: "Bound proxy REST body reads with a read budget",
        },
      },
      {
        repo: "milvus-io/milvus",
        number: 52757,
        title: "Bounded retry and failure surfacing for compaction tasks",
        status: "closed",
        note: "Generic bounded retries for DataCoord compaction.",
        issue: {
          repo: "milvus-io/milvus",
          number: 52708,
          title: "DataCoord compaction lacks generic bounded retry and failure surfacing",
        },
      },
    ],
  },
  {
    id: "ray",
    name: "Ray",
    tagline: "Distributed compute framework for AI",
    logo: rayLogo,
    repos: ["ray-project/ray"],
    contributions: [
      {
        repo: "ray-project/ray",
        number: 63795,
        title: "Dashboard: link workers to actor detail pages",
        status: "merged",
        mergedAt: "2026-06-15",
        note: "Worker rows now link straight to their actor's page, with nil IDs handled.",
        issue: {
          repo: "ray-project/ray",
          number: 49342,
          title: "Improve displaying and navigation for tasks/actors",
        },
      },
      {
        repo: "ray-project/ray",
        number: 63695,
        title: "RLlib: fix AlgorithmConfig.to_dict() for the New API Stack",
        status: "merged",
        mergedAt: "2026-06-23",
        note: "to_dict() no longer returns misleading values on the new API stack.",
        issue: {
          repo: "ray-project/ray",
          number: 63669,
          title: "AlgorithmConfig.to_dict() returns misleading values for new-API-stack",
        },
      },
      {
        repo: "ray-project/ray",
        number: 64546,
        title: "Serve LLM: asyncio.create_task in KVRouterActor",
        status: "merged",
        mergedAt: "2026-07-13",
        note: "Moved off ensure_future after auditing every call site.",
      },
      {
        repo: "ray-project/ray",
        number: 64542,
        title: "Exclusive NIC assignment for NIXL/UCX transfers",
        status: "open",
        note: "Application-level NIC pinning for direct transport.",
        issue: {
          repo: "ray-project/ray",
          number: 64426,
          title: "Have NICs be a first-class schedulable resource in Ray Core",
        },
      },
      {
        repo: "ray-project/ray",
        number: 63952,
        title: "Exempt critical system actors from the OOM killer",
        status: "closed",
        note: "Root-caused the OOM killer repeatedly killing Serve's controller; built a shield across protobuf → C++ raylet → Cython → Python.",
        issue: {
          repo: "ray-project/ray",
          number: 63862,
          title: "OOM killer kills ServeController in Ray Serve",
        },
      },
    ],
  },
  {
    id: "temporal",
    name: "Temporal Go SDK",
    tagline: "Durable workflow execution",
    logo: temporalLogo,
    repos: ["temporalio/sdk-go"],
    contributions: [
      {
        repo: "temporalio/sdk-go",
        number: 2666,
        title: "Replay-stable WorkflowRandomStream.Uint64",
        status: "merged",
        mergedAt: "2026-09-14",
        note: "Defined stable Read/Uint64 interleaving so workflows replay deterministically.",
        issue: {
          repo: "temporalio/sdk-go",
          number: 2547,
          title: "WorkflowRandomStream: define stable Read/Uint64 interleaving semantics",
        },
      },
      {
        repo: "temporalio/sdk-go",
        number: 2678,
        title: "Fix TestTaskQueueStats flakiness",
        status: "merged",
        mergedAt: "2026-10-01",
        note: "Found the timing bug behind a disabled test and fixed it with EventuallyWithT.",
        issue: {
          repo: "temporalio/sdk-go",
          number: 2025,
          title: "Fix DescribeTaskQueueEnhanced w/ stats to use non-deprecated APIs",
        },
      },
    ],
  },
];
