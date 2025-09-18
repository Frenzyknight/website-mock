import JobSection from "./components/JobSection"
import { customColumns } from "./components/columns"
import JobHeading from "./components/JobHeading"

export default async function Jobs() {
  const res = await fetch("http://localhost:3000/api/jobs", { 
    cache: "no-store",
    next: { tags: ['jobs'] } 
  });
  const data = await res.json();

  return (
    <main className="flex flex-col gap-4 py-4 px-6 md:gap-6 md:py-6">
      <JobHeading />
      <JobSection columns={customColumns} data={data}/>
    </main>  
  )
}