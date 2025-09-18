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
import { Select } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { 
    SelectContent, 
    SelectItem, 
    SelectTrigger, 
    SelectValue 
} from "@/components/ui/select"
import { useState } from "react"
import { useRouter } from "next/navigation"

export default function JobHeading() {
  const [title, setTitle] = useState("");
  const [department, setDepartment] = useState("");
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState("");
  const [link, setLink] = useState("");
  const router = useRouter();

  return (
    <div className="flex justify-between">
        <h1 className="text-2xl font-semibold">
            Open <span className="text-curious-blue">Positions</span>
        </h1>
        <Dialog>
            <DialogTrigger asChild>
        <Button className="text-white hover:bg-curious-blue bg-curious-blue/90">
            <Plus className="size-5" />
            Add Job
        </Button>
            </DialogTrigger>
        <DialogContent className="font-sora">
            <DialogHeader>
              <DialogTitle>Add Job</DialogTitle>
              <DialogDescription>
              Fill the fields below to add a new job to the site.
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
            <Select value={location} onValueChange={setLocation}>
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
            <Button
              className="mt-4 w-full text-white bg-curious-blue/90 hover:bg-curious-blue"
              onClick={async () => {
                const jobData = {
                  title,
                  department,
                  description,
                  location,
                  link,
                };
                const res = await fetch('/api/jobs', {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify(jobData),
                });
                if (res.ok) {
                  alert('Job added!');
                  router.refresh();
                  // Reset form fields
                  setTitle('');
                  setDepartment('');
                  setDescription('');
                  setLocation('');
                  setLink('');
                } else {
                  alert('Failed to add job.');
                }
              }}
            >
              Save Changes
            </Button>
          </DialogContent>
          </Dialog>
    </div>
  )
}