import { Invitation } from "@/components/Demos";
import { designs, profile } from "@/data/invitationData";

export const metadata = {
  title: designs[2].name + " — " + profile.brand,
  description: designs[2].detail,
};

export default function Page() {
  return <Invitation />;
}
