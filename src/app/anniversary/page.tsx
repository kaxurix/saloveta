import { AlbumStory } from "@/components/Demos";
import { designs, profile } from "@/data/invitationData";

export const metadata = {
  title: designs[1].name + " — " + profile.brand,
  description: designs[1].detail,
};

export default function Page() {
  return <AlbumStory />;
}
