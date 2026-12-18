import { notFound } from "next/navigation";
import { profile, specials } from "@/data/invitationData";
import Experience from "@/components/Experience";

export const dynamicParams = false;
export function generateStaticParams() {
  return specials.map(({ slug }) => ({ slug }));
}
type Props = { params: Promise<{ slug: string }> };
async function resolveDemo({ params }: Props) {
  const { slug } = await params;
  return specials.find((item) => item.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const item = await resolveDemo(props);
  const title = item.name + " — " + profile.brand;
  return {
    title,
    description: item.detail,
    openGraph: {
      title,
      description: item.detail,
      images: [
        {
          url: "/previews/" + item.slug + ".jpg",
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
  };
}
export default async function Page(props: Props) {
  const item = await resolveDemo(props);
  return <Experience key={item.slug} item={item} />;
}
