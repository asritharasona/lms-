import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Button } from "./ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Plus, BookOpen, FileText, Video, Link as LinkIcon, Download, Trash2, Edit } from "lucide-react";
import { toast } from "sonner@2.0.3";
import { Badge } from "./ui/badge";

export default function ManageResources() {
  const [resourceTitle, setResourceTitle] = useState("");
  const [resourceType, setResourceType] = useState("");
  const [courseId, setCourseId] = useState("");
  const [description, setDescription] = useState("");
  const [resourceLink, setResourceLink] = useState("");

  // Mock courses
  const courses = [
    { id: "phy101", name: "Physics 101" },
    { id: "phy301", name: "Advanced Physics" },
    { id: "phy401", name: "Quantum Mechanics" },
    { id: "all", name: "All Courses" },
  ];

  // Mock existing resources
  const existingResources = [
    { 
      id: 1, 
      title: "Newton's Laws Complete Guide", 
      type: "PDF Document", 
      course: "Physics 101", 
      downloads: 142, 
      uploadDate: "2024-11-15",
      size: "2.4 MB"
    },
    { 
      id: 2, 
      title: "Quantum Mechanics Lecture Series", 
      type: "Video", 
      course: "Quantum Mechanics", 
      downloads: 87, 
      uploadDate: "2024-11-20",
      size: "Video Playlist"
    },
    { 
      id: 3, 
      title: "Physics Formula Reference Sheet", 
      type: "PDF Document", 
      course: "All Courses", 
      downloads: 235, 
      uploadDate: "2024-11-10",
      size: "850 KB"
    },
    { 
      id: 4, 
      title: "MIT OpenCourseWare - Physics", 
      type: "External Link", 
      course: "All Courses", 
      downloads: 56, 
      uploadDate: "2024-11-05",
      size: "N/A"
    },
    { 
      id: 5, 
      title: "Lab Safety Guidelines", 
      type: "PDF Document", 
      course: "Physics 101", 
      downloads: 98, 
      uploadDate: "2024-11-01",
      size: "1.2 MB"
    },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!resourceTitle || !resourceType || !courseId || !description) {
      toast.error("Please fill in all required fields");
      return;
    }

    toast.success("Resource Added Successfully", {
      description: `${resourceTitle} has been added to the resource library.`,
    });

    // Reset form
    setResourceTitle("");
    setResourceType("");
    setCourseId("");
    setDescription("");
    setResourceLink("");
  };

  const getResourceIcon = (type: string) => {
    if (type.includes("PDF") || type.includes("Document")) return <FileText className="h-5 w-5 text-red-500" />;
    if (type.includes("Video")) return <Video className="h-5 w-5 text-blue-500" />;
    if (type.includes("Link")) return <LinkIcon className="h-5 w-5 text-green-500" />;
    return <BookOpen className="h-5 w-5 text-purple-500" />;
  };

  const getResourceBadgeVariant = (type: string) => {
    if (type.includes("PDF")) return "destructive";
    if (type.includes("Video")) return "default";
    if (type.includes("Link")) return "secondary";
    return "outline";
  };

  return (
    <div className="p-6 space-y-6">
      <div>
        <h2 className="text-3xl font-bold">Resource Library Management</h2>
        <p className="text-muted-foreground">Add and manage learning resources for your students</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Add New Resource Form */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Plus className="h-5 w-5" />
              Add New Resource
            </CardTitle>
            <CardDescription>Upload or link educational materials</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="resourceTitle">Resource Title</Label>
                <Input
                  id="resourceTitle"
                  placeholder="e.g., Newton's Laws Complete Guide"
                  value={resourceTitle}
                  onChange={(e) => setResourceTitle(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="resourceType">Resource Type</Label>
                <Select value={resourceType} onValueChange={setResourceType}>
                  <SelectTrigger id="resourceType">
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pdf">PDF Document</SelectItem>
                    <SelectItem value="video">Video</SelectItem>
                    <SelectItem value="link">External Link</SelectItem>
                    <SelectItem value="slides">Presentation Slides</SelectItem>
                    <SelectItem value="textbook">Textbook Chapter</SelectItem>
                    <SelectItem value="article">Research Article</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="courseId">Assign to Course</Label>
                <Select value={courseId} onValueChange={setCourseId}>
                  <SelectTrigger id="courseId">
                    <SelectValue placeholder="Select course" />
                  </SelectTrigger>
                  <SelectContent>
                    {courses.map((course) => (
                      <SelectItem key={course.id} value={course.id}>
                        {course.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  placeholder="Brief description of the resource content..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={3}
                />
              </div>

              {resourceType === "link" && (
                <div className="space-y-2">
                  <Label htmlFor="resourceLink">Resource URL</Label>
                  <Input
                    id="resourceLink"
                    type="url"
                    placeholder="https://example.com/resource"
                    value={resourceLink}
                    onChange={(e) => setResourceLink(e.target.value)}
                  />
                </div>
              )}

              {resourceType && resourceType !== "link" && (
                <div className="space-y-2">
                  <Label htmlFor="fileUpload">Upload File</Label>
                  <div className="border-2 border-dashed rounded-lg p-6 text-center cursor-pointer hover:border-primary transition-colors">
                    <Input
                      id="fileUpload"
                      type="file"
                      className="hidden"
                    />
                    <label htmlFor="fileUpload" className="cursor-pointer">
                      <div className="flex flex-col items-center gap-2">
                        <FileText className="h-8 w-8 text-muted-foreground" />
                        <p className="text-sm">Click to upload or drag and drop</p>
                        <p className="text-xs text-muted-foreground">PDF, DOC, PPT, or Video files</p>
                      </div>
                    </label>
                  </div>
                </div>
              )}

              <Button type="submit" className="w-full">
                <Plus className="h-4 w-4 mr-2" />
                Add Resource
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Resource Statistics */}
        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Resources</CardTitle>
                <BookOpen className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{existingResources.length}</div>
                <p className="text-xs text-muted-foreground">In library</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Downloads</CardTitle>
                <Download className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {existingResources.reduce((sum, resource) => sum + resource.downloads, 0)}
                </div>
                <p className="text-xs text-muted-foreground">All time</p>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Resource Type Breakdown</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">PDF Documents</span>
                <span>3 files</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Videos</span>
                <span>1 file</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">External Links</span>
                <span>1 link</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Existing Resources List */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BookOpen className="h-5 w-5" />
            Resource Library
          </CardTitle>
          <CardDescription>All resources in your library</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {existingResources.map((resource) => (
              <div key={resource.id} className="border rounded-lg p-4">
                <div className="flex items-start gap-4">
                  <div className="mt-1">
                    {getResourceIcon(resource.type)}
                  </div>
                  <div className="flex-1 space-y-2">
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className="font-semibold">{resource.title}</h4>
                        <p className="text-sm text-muted-foreground">{resource.course}</p>
                      </div>
                      <Badge variant={getResourceBadgeVariant(resource.type)}>
                        {resource.type}
                      </Badge>
                    </div>
                    
                    <div className="grid grid-cols-3 gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Download className="h-3 w-3" />
                        <span>{resource.downloads} downloads</span>
                      </div>
                      <div>
                        Uploaded: {resource.uploadDate}
                      </div>
                      <div>
                        Size: {resource.size}
                      </div>
                    </div>

                    <div className="flex gap-2 pt-2">
                      <Button variant="outline" size="sm">
                        <Download className="h-3 w-3 mr-1" />
                        Download
                      </Button>
                      <Button variant="outline" size="sm">
                        <Edit className="h-3 w-3 mr-1" />
                        Edit
                      </Button>
                      <Button variant="outline" size="sm">
                        <Trash2 className="h-3 w-3 mr-1" />
                        Delete
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
