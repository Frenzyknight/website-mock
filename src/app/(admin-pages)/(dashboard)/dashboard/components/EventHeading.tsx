"use client"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTrigger,
    DialogTitle
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { format } from "date-fns"
  import { CalendarIcon } from "lucide-react"
  import { useState } from "react"
  import { cn } from "@/lib/utils"
  import { Calendar } from "@/components/ui/calendar"
  import {
    Popover,
    PopoverContent,
    PopoverTrigger,
  } from "@/components/ui/popover"
import { useRouter } from "next/navigation"
export default function EventHeading() {
  const [title, setTitle] = useState("");
  const [department, setDepartment] = useState("");
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState("");
  const [date, setDate] = useState<Date>();
  const [imgLink, setImgLink] = useState("");
  const [link, setLink] = useState("");
  const router = useRouter();
  return (
    <div className="flex justify-between">
      <h1 className="text-2xl font-semibold">
        News <span className="text-curious-blue">Events</span>
      </h1>
      <Dialog>
        <DialogTrigger asChild>
          <Button className="text-white hover:bg-curious-blue bg-curious-blue/90">
            <Plus className="size-5" />
            Add Event
          </Button>
        </DialogTrigger>
        <DialogContent onCloseAutoFocus={(event) => {
          event.preventDefault();
          document.body.style.pointerEvents = '';
        }} className="font-sora">
          <DialogHeader>
            <DialogTitle>Add Event</DialogTitle>
            <DialogDescription>
              Fill the fields below to add a new event to the site.
            </DialogDescription>
          </DialogHeader>
          <Label htmlFor="event-title">Title</Label>
          <Input
            id="title"
            value={title}
            onChange={e => setTitle(e.target.value)}
            placeholder="Title"
            className="w-full"
          />
          <Label htmlFor="department">Department</Label>
          <Input
            id="department"
            value={department}
            onChange={e => setDepartment(e.target.value)}
            placeholder="Department"
            className="w-full"
          />
          <Label htmlFor="description">Description</Label>
          <Textarea
            id="description"
            value={description}
            onChange={e => setDescription(e.target.value)}
            placeholder="Description"
            className="w-full resize-none"
          />
          <Label htmlFor="location">Location</Label>
          <Input
            id="location"
            value={location}
            onChange={e => setLocation(e.target.value)}
            placeholder="Location"
            className="w-full"
          />
          <Label htmlFor="">Date</Label>
          <Popover modal={true}>
            <PopoverTrigger asChild>
              <Button
                variant={"outline"}
                className={cn(
                  "w-full justify-start text-left font-normal",
                  !date && "text-muted-foreground"
                )}
              >
                <CalendarIcon />
                {date ? format(date, "PPP") : <span>Pick a date</span>}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0">
              <Calendar
                mode="single"
                selected={date}
                onSelect={setDate}
                initialFocus
                className="font-sora"
              />
            </PopoverContent>
          </Popover>
          <Label htmlFor="img-link">Image Link</Label>
          <Input
            id="img-link"
            value={imgLink}
            onChange={e => setImgLink(e.target.value)}
            placeholder="Link"
            className="w-full"
          />
          <Label htmlFor="link">Event Link</Label>
          <Input
            id="link"
            value={link}
            onChange={e => setLink(e.target.value)}
            placeholder="Link"
            className="w-full"
          />
          <Button
            className="mt-4 w-full text-white bg-curious-blue/90 hover:bg-curious-blue"
            onClick={async () => {
              const eventData = {
                title,
                description,
                location,
                date: date ? date.toISOString().split('T')[0] : "",
                imgLink,
                link,
              };
              const res = await fetch('/api/events', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(eventData),
              });
              if (res.ok) {
                alert('Event added!');
                router.refresh();
                // Optionally reset form fields here
              } else {
                alert('Failed to add event.');
              }
            }}
          >
            Save Changes
          </Button>
        </DialogContent>
      </Dialog>
    </div>
  );
}