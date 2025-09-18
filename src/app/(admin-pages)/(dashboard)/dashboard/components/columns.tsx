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
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
  } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { toast } from "sonner"

type Job = {
  id: string
  title: string,
  department: string,
  description: string,
  location: "Remote" | "Onsite",
  link: string
}

export const customColumns: ColumnDef<Job>[] = [
    {
      accessorKey: "title",
      header: "Title",
    },
    {
      accessorKey: "department",
      header: "Department",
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
      accessorKey: "location",
      header: "Location",
    },
    {
      id: "actions",
      cell: ({ row }) => {
        const [title, setTitle] = useState(row.original.title);
        const [department, setDepartment] = useState(row.original.department);
        const [description, setDescription] = useState(row.original.description);
        const [location, setLocation] = useState(row.original.location);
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
                  if (confirm('Are you sure you want to delete this job?')) {
                    const res = await fetch(`/api/jobs?id=${row.original.id}`, {
                      method: 'DELETE',
                    });
                    
                    if (res.ok) {
                      toast.success('Job deleted successfully!');
                      router.refresh();
                    } else {
                      toast.error('Failed to delete job.');
                    }
                  }
                }}
              >
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <DialogContent className="font-sora">
            <DialogHeader>
              <DialogTitle>Edit Job</DialogTitle>
              <DialogDescription>
              Are you sure you want to edit this job?
            </DialogDescription>
            </DialogHeader>
            <Label htmlFor="title">Title</Label>
            <Input
              id="title"
              placeholder="Title"
              className="w-full"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
            <Label htmlFor="department">Department</Label>
            <Input
              id="department"
              placeholder="Department"
              className="w-full"
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
            />
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              placeholder="Description" 
              className="w-full resize-none"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
            <Label htmlFor="location">Location</Label>
            <Select value={location} onValueChange={(value: "Remote" | "Onsite") => setLocation(value)}>
              <SelectTrigger className="w-full border-2 border-custom-black/40" id="location">
                  <SelectValue placeholder="Job Type" />
              </SelectTrigger>
              <SelectContent className="font-sora border-2 border-custom-black/40">
                <SelectItem value="Remote">Remote</SelectItem>
                <SelectItem value="Onsite">On-Site</SelectItem>
              </SelectContent>
            </Select>
            <Label htmlFor="link">Job Link</Label>
            <Input
              id="link"
              placeholder="Link"
              className="w-full"
              value={link}
              onChange={(e) => setLink(e.target.value)}
            />
            <div className="flex gap-4">
            <Button
              className="mt-4 flex-1 text-white bg-curious-blue/90 hover:bg-curious-blue"
              onClick={async () => {
                const jobData = {
                  id: row.original.id,
                  title,
                  department,
                  description,
                  location,
                  link,
                };
                const res = await fetch('/api/jobs', {
                  method: 'PUT',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify(jobData),
                });
                if (res.ok) {
                  toast.success('Job updated!');
                  router.refresh();
                } else {
                  toast.error('Failed to update job.');
                }
              }}
            >
              Save Changes
            </Button>
            <Button
              variant="destructive"
              className="mt-4 flex-1"
              onClick={async () => {
                if (confirm('Are you sure you want to delete this job?')) {
                  const res = await fetch(`/api/jobs?id=${row.original.id}`, {
                    method: 'DELETE',
                  });
                  
                  if (res.ok) {
                    toast.success('Job deleted successfully!');
                    router.refresh();
                  } else {
                    toast.error('Failed to delete job.');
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

