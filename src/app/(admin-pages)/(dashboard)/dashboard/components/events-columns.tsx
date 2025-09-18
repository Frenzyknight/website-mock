"use client"
import { ColumnDef } from "@tanstack/react-table"
import { MoreHorizontal } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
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
import { toast } from "sonner"

  type NewsEvent = {
    id: string
    title: string,
    description: string,
    location: string,
    date: string,
    imgLink: string,
    link: string
  }

export const eventsColumns: ColumnDef<NewsEvent>[] = [
    {
      accessorKey: "title",
      header: "Title",
    },
    {
      accessorKey: "description",
      header: "Description",
      cell: ({ row }) => (
        <div className="break-words whitespace-pre-line">
          {row.getValue("description")}
        </div>
      ),
    },
    {
      accessorKey: "date",
      header: "Date",
    },
    {
      accessorKey: "location",
      header: "Location",
    },
    {
      id: "actions",
      cell: ({ row }) => {
        const [title, setTitle] = useState(row.original.title);
        const [description, setDescription] = useState(row.original.description);
        const [location, setLocation] = useState(row.original.location);
        const [date, setDate] = useState<Date | undefined>(row.original.date ? new Date(row.original.date) : undefined);
        const [imgLink, setImgLink] = useState(row.original.imgLink);
        const [link, setLink] = useState(row.original.link);
        const router = useRouter();
        return (
        <Dialog>
          <DropdownMenu modal>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="h-8 w-8 p-0">
                <span className="sr-only">Open menu</span>
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="font-sora">
                <DialogTrigger className="w-full">
                    <DropdownMenuItem>
                        Edit
                    </DropdownMenuItem>
                </DialogTrigger>
              <DropdownMenuSeparator />
              <DropdownMenuItem 
                className="text-red-500 hover:text-red-500"
                onClick={async () => {
                  if (confirm('Are you sure you want to delete this event?')) {
                    const res = await fetch(`/api/events?id=${row.original.id}`, {
                      method: 'DELETE',
                    });
                    
                    if (res.ok) {
                      toast.success('Event deleted successfully!');
                      router.refresh();
                    } else {
                      toast.error('Failed to delete event.');
                    }
                  }
                }}
              >
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <DialogContent onCloseAutoFocus={(event) => {
            event.preventDefault();
            document.body.style.pointerEvents = '';
          }} className="font-sora">
            <DialogHeader>
              <DialogTitle>Edit Event</DialogTitle>
              <DialogDescription>
              Are you sure you want to edit this Event?
            </DialogDescription>
            </DialogHeader>
            <Label htmlFor="title">Title</Label>
            <Input
            id="title"
              value={title}
              onChange={e => setTitle(e.target.value)}
              placeholder="Title"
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
                placeholder="Image Link"
                className="w-full"
              />
              <Label htmlFor="link">Event Link</Label>
              <Input
              id="link"
                value={link}
                onChange={e => setLink(e.target.value)}
                placeholder="Event Link"
                className="w-full"
              />
              <div className="flex gap-4">
              <Button
                className="mt-4 flex-1 text-white bg-curious-blue/90 hover:bg-curious-blue"
                onClick={async () => {
                  const eventData = {
                    id: row.original.id, // include the id for update
                    title,
                    description,
                    location,
                    date: date ? date.toISOString().split('T')[0] : row.original.date,
                    imgLink,
                    link,
                  };
                  const res = await fetch('/api/events', {
                    method: 'PUT', // Use PUT for update
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(eventData),
                  });
                  if (res.ok) {
                    toast.success('Event updated!');
                    router.refresh()
                  } else {
                    toast.error('Failed to update event.');
                  }
                }}
              >
                Save Changes
              </Button>
              <Button
                variant="destructive"
                className="mt-4 flex-1"
                onClick={async () => {
                  if (confirm('Are you sure you want to delete this event?')) {
                    const res = await fetch(`/api/events?id=${row.original.id}`, {
                      method: 'DELETE',
                    });
                    
                    if (res.ok) {
                      toast.success('Event deleted successfully!');
                      router.refresh();
                    } else {
                      toast.error('Failed to delete event.');
                    }
                  }
                }}
              >
                Delete
              </Button>
              </div>
            </DialogContent>
          </Dialog>
        )
      },
    },

  ]

