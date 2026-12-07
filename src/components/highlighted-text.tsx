import { Fragment } from "react";
const keywords = [
  "OpenAPI-generated TypeScript clients",
  "TanStack Query",
  "TanStack Table",
  "TanStack Virtual",
  "snapshot-based synchronization",
  "path-based CI/CD",
  "frontend technology choices",
  "mentored a junior frontend engineer",
  "FastAPI",
  "RBAC",
  "Socket.IO",
  "OAuth integrations",
  "real-time",
  "architecture",
  "MVP",
  "TypeScript",
  "React",
  "Next.js",
  "Express.js",
];
const pattern = new RegExp(
  `(${keywords.map((word) => word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`,
  "gi",
);
export default function HighlightedText({ children }: { children: string }) {
  return (
    <>
      {children.split(pattern).map((part, index) =>
        index % 2 ? (
          <strong className="keyword" key={index}>
            {part}
          </strong>
        ) : (
          <Fragment key={index}>{part}</Fragment>
        ),
      )}
    </>
  );
}
