import Profile from "@/components/Profile";
import { profile } from "@/data/invitationData";

export const metadata = {
  title: profile.title,
  description: profile.description,
};

export default function Home() {
  return <Profile />;
}
