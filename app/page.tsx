import EventCard from "@/components/EventCard";
import ExploreBtn from "@/components/ExploreBtn";
import { IEvent } from "@/database";
import { cacheLife } from "next/cache";
const base_url = process.env.NEXT_PUBLIC_BASE_URL;
if (!base_url) {
  throw new Error(
    "NEXT_PUBLIC_BASE_URL environment variable is not configured"
  );
}
const Page = async () => {
  "use cache";
  cacheLife("hours");
  const response = await fetch(`${base_url}/api/events`);

  if (!response.ok) {
    console.error("Failed to fetch events:", response.statusText);
    return (
      <section className="text-center">
        <p>Failed to load events.</p>
      </section>
    );
  }

  const data = await response.json();
  const events = data.events || [];

  return (
    <section className="text-center">
      <h1>
        The Hub for Every Dev <br />
        The Event You can't Miss
      </h1>
      <p className="text-center mt-5">
        Hachathons , Meetups ,and conferences , All in One Place
      </p>
      <ExploreBtn />
      <div className="mt-20 space-y-7">
        <h3>Featured Events</h3>
        <ul className="events">
          {events &&
            events.length > 0 &&
            events.map((event: IEvent) => (
              <li key={event.title} className="list-none">
                <EventCard {...event} />
              </li>
            ))}
        </ul>
      </div>
    </section>
  );
};

export default Page;
