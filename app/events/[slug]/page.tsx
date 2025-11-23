import BookEvent from "@/components/BookEvent";
import EventCard from "@/components/EventCard";
import { IEvent } from "@/database/event.model";
import { getsimilarEventsBySlug } from "@/lib/actions/event.actions";
import Image from "next/image";
import { notFound } from "next/navigation";

const base_url = process.env.NEXT_PUBLIC_BASE_URL;
const EventDetailsPage = async ({
  params,
}: {
  params: Promise<{ slug: string }>;
}) => {
  const { slug } = await params;
  const request = await fetch(`${base_url}/api/events/${slug}`);

  if (!request.ok) {
    return notFound();
  }

  const response = await request.json();

  if (!response.success || !response.data) {
    return notFound();
  }

  const {
    data: {
      description,
      image,
      overview,
      date,
      time,
      location,
      mode,
      agenda,
      audience,
      tags,
      organizer,
    },
  } = response;
  if (!description) return notFound();

  const EventDetailItem = ({
    icon,
    alt,
    label,
  }: {
    icon: string;
    alt: string;
    label: string;
  }) => {
    return (
      <div className="flex-row-gap-2 items-center ">
        <Image src={icon} alt={alt} width={17} height={17} />
        <p>{label}</p>
      </div>
    );
  };

  const EventAgenda = ({ agendaItems }: { agendaItems: string[] }) => {
    return (
      <div className="agenda">
        <h2>Agenda</h2>
        <ul>
          {agendaItems.map((i) => (
            <li key={i}>{i}</li>
          ))}
        </ul>
      </div>
    );
  };

  const EventTags = ({ tags }: { tags: string[] }) => {
    return (
      <div className="flex flex-row gap-1 flex-wrap">
        {tags.map((tag) => (
          <div
            className="pill hover:shadow-[0_0_10px_2px_#6cff8f] transition-shadow duration-300 "
            key={tag}
          >
            {tag}
          </div>
        ))}
      </div>
    );
  };
  const booking = 10;

  const similarEvents: IEvent[] = await getsimilarEventsBySlug(slug);
  return (
    <section id="event">
      <div className="header">
        <h1>Event Description </h1>
        <p>{description}</p>
      </div>
      <div className="details">
        <div className="content ">
          <Image
            src={image}
            alt="Event Banner"
            width={800}
            height={800}
            className="hover:shadow-[0_0_10px_2px_#6cff8f] transition-shadow duration-300 "
          />
          <section className="flex-col-gap-2">
            <h2> Overview</h2>
            <p>{overview}</p>
          </section>
          <section className="flex-col-gap-2">
            <h2>Event Details</h2>
            <EventDetailItem
              icon="/icons/calendar.svg"
              alt="calendar"
              label={date}
            />
            <EventDetailItem icon="/icons/clock.svg" alt="clock" label={time} />
            <EventDetailItem icon="/icons/pin.svg" alt="pin" label={location} />
            <EventDetailItem icon="/icons/mode.svg" alt="mode" label={mode} />
            <EventDetailItem
              icon="/icons/audience.svg"
              alt="audience"
              label={audience}
            />
          </section>
          <EventAgenda agendaItems={agenda} />
          <section className="flex-col-gap-2">
            <h2>About The Organizer</h2>
            <p>{organizer}</p>
          </section>
          <EventTags tags={JSON.parse(tags[0])} />
        </div>
        <aside className="booking">
          <div className="signup-card">
            <h2>Book Your Spot</h2>
            {booking > 0 ? (
              <p className="text-sm">
                Join {booking} People who already booked their spot!
              </p>
            ) : (
              <p className="text-sm">Be the first to book your spot</p>
            )}

            <BookEvent />
          </div>
        </aside>
      </div>
      <div className="flex w-full flex-col gap-4 pt-20">
        <h2>Similar Events</h2>
        <div className="events">
          {similarEvents.length > 0 &&
            similarEvents.map((similarEvents: IEvent) => (
              <EventCard key={similarEvents.title} {...similarEvents} />
            ))}
        </div>
      </div>
    </section>
  );
};

export default EventDetailsPage;
