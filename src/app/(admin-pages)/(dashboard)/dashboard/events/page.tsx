import EventSection from "../components/EventSection"
import { eventsColumns } from "../components/events-columns"
import EventHeading from "../components/EventHeading"

export default async function Events() {
  const res = await fetch("http://localhost:3000/api/events", { 
    cache: "no-store",
    next: { tags: ['events'] } 
  });
  const data = await res.json();
  return (
    <main className="flex flex-col gap-4 py-4 px-6 md:gap-6 md:py-6">
      <EventHeading/>
      <EventSection columns={eventsColumns} data={data}/>
    </main>
  )
}