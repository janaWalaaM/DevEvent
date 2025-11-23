import Image from "next/image";
import Link from "next/link";
interface Props {
  image: string;
  title: string;
  slug: string;
  location: string;
  date: string;
  time: string;
}

function EventCard({ title, image, slug, location, date, time }: Props) {
  return (
    <Link href={`/events/${slug}`} id="event-card">
      <Image
        src={image}
        alt={title}
        width={410}
        height={300}
        className="poster"
      />
      <div className="flex flex-row gap-2">
        <img src="/icons/pin.svg" alt="location" height={14} width={14} />
        <p>{location}</p>
      </div>
      <p className="title">{title}</p>
      <div className="datetime">
        <img src="/icons/calendar.svg" alt="calender" height={14} width={14} />
        <p>{date}</p>
        <img src="/icons/clock.svg" alt="time" height={14} width={14} />
        <p>{time}</p>
      </div>
    </Link>
  );
}

export default EventCard;
