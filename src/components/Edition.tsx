import Image from "next/image";
import { stories, scenePhoto, type Special } from "@/data/invitationData";
import s from "./Storybook.module.css";

export function Edition({ item }: { item: Special }) {
  const story = stories[item.slug];
  const [first, ...rest] = item.name.split(" ");
  return (
    <div className={s.edition} data-edition={story.style}>
      <Image
        src={scenePhoto(story.images[0])}
        alt=""
        width={900}
        height={1200}
        loading="eager"
      />
      <div className={s.type}>
        <div>{story.issue}</div>
        <div className={s.title}>
          {first} <em>{rest.join(" ")}</em>
        </div>
        <div>
          {story.by} &nbsp; / &nbsp; {story.to}
        </div>
      </div>
      {story.style === "record" && <div className={s.disc} />}
      {story.style === "night" && <div className={s.stars} />}
    </div>
  );
}
