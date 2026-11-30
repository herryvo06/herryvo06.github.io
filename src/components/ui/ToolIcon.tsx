import {
  siAirbyte,
  siApacheairflow,
  siApachekafka,
  siApachespark,
  siClaude,
  siCursor,
  siDatabricks,
  siDocker,
  siDuckdb,
  siGit,
  siGithub,
  siGithubactions,
  siGooglebigquery,
  siGooglecloud,
  siMysql,
  siNumpy,
  siPandas,
  siPostgresql,
  siPython,
  siSnowflake,
  siStreamlit,
  type SimpleIcon,
} from "simple-icons";
import { ToolGlyph } from "./toolGlyphs";

/** Only the icons the stack uses are imported, so the rest of Simple Icons tree-shakes away. */
const SIMPLE: Record<string, SimpleIcon> = {
  airbyte: siAirbyte,
  apacheairflow: siApacheairflow,
  apachekafka: siApachekafka,
  apachespark: siApachespark,
  claude: siClaude,
  cursor: siCursor,
  databricks: siDatabricks,
  docker: siDocker,
  duckdb: siDuckdb,
  git: siGit,
  github: siGithub,
  githubactions: siGithubactions,
  googlebigquery: siGooglebigquery,
  googlecloud: siGooglecloud,
  mysql: siMysql,
  numpy: siNumpy,
  pandas: siPandas,
  postgresql: siPostgresql,
  python: siPython,
  snowflake: siSnowflake,
  streamlit: siStreamlit,
};

/** Monochrome tool logo: a Simple Icons path, or a hand-built glyph for "custom:<slug>". */
export default function ToolIcon({ icon, className = "" }: { icon: string; className?: string }) {
  if (icon.startsWith("custom:")) return <ToolGlyph slug={icon.slice(7)} className={className} />;
  const si = SIMPLE[icon];
  if (!si) return null;
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d={si.path} />
    </svg>
  );
}
