import { existsSync } from "node:fs";
import { join } from "node:path";
import Story from "@/components/Story";
import { data } from "@/data/invitationData";

export default function Ucapan() {
  const available =
    Boolean(data.audio) &&
    (/^https?:\/\//.test(data.audio) ||
      existsSync(join(process.cwd(), "public", data.audio)));
  return <Story audioAvailable={available} />;
}
