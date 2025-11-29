import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Button } from "./ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Plus, FileText, Calendar, CheckCircle2, Clock, AlertCircle } from "lucide-react";
import { toast } from "sonner@2.0.3";
import { Badge } from "./ui/badge";

export default function AddAssignment() {
  const [assignmentTitle, setAssignmentTitle] = useState("");
  const [courseId, setCourseId] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [dueTime, setDueTime] = useState("");
  const [totalPoints, setTotalPoints] = useState("");
  const [assignmentType, setAssignmentType] = useState("");

  // Mock courses
  const courses = [
    { id: "phy101", name: "Physics 101" },
    { id: "phy301", name: "Advanced Physics" },
    { id: "phy401", name: "Quantum Mechanics" },
  ];

  // Mock existing assignments
  const existingAssignments = [
    { id: 1, title: "Lab Report: Newton's Laws", course: "Physics 101", dueDate: "2025-12-05", submissions: 28, total: 35, status: "Active" },
    { id: 2, title: "Problem Set Chapter 5", course: "Advanced Physics", dueDate: "2025-12-08", submissions: 22, total: 28, status: "Active" },
    { id: 3, title: "Research Paper", course: "Quantum Mechanics", dueDate: "2025-12-10", submissions: 15, total: 22, status: "Active" },
    { id: 4, title: "Midterm Exam Review", course: "Physics 101", dueDate: "2025-11-28", submissions: 35, total: 35, status: "Completed" },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!assignmentTitle || !courseId || !description || !dueDate || !totalPoints || !assignmentType) {
      toast.error("Please fill in all required fields");
      return;
    }

    toast.success("Assignment Created Successfully", {
      description: `${assignmentTitle} has been posted to the course.`,
    });

    // Reset form
    setAssignmentTitle("");
    setCourseId("");
    setDescription("");
    setDueDate("");
    setDueTime("");
    setTotalPoints("");
    setAssignmentType("");
  };

  const getStatusIcon = (status: string) => {
    if (status === "Completed") return <CheckCircle2 className="h-4 w-4 text-green-500" />;
    if (status === "Active") return <Clock className="h-4 w-4 text-blue-500" />;
    return <AlertCircle className="h-4 w-4 text-orange-500" />;
  };

  return (
    <div className="p-6 space-y-6">
      <div>
        <h2 className="text-3xl font-bold">Assignment Management</h2>
        <p className="text-muted-foreground">Create and manage course assignments</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Create New Assignment Form */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Plus className="h-5 w-5" />
              Create New Assignment
            </CardTitle>
            <CardDescription>Post a new assignment for your students</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="assignmentTitle">Assignment Title</Label>
                <Input
                  id="assignmentTitle"
                  placeholder="e.g., Lab Report: Newton's Laws"
                  value={assignmentTitle}
                  onChange={(e) => setAssignmentTitle(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="courseId">Course</Label>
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
                <Label htmlFor="assignmentType">Assignment Type</Label>
                <Select value={assignmentType} onValueChange={setAssignmentType}>
                  <SelectTrigger id="assignmentType">
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="homework">Homework</SelectItem>
                    <SelectItem value="lab">Lab Report</SelectItem>
                    <SelectItem value="project">Project</SelectItem>
                    <SelectItem value="quiz">Quiz</SelectItem>
                    <SelectItem value="exam">Exam</SelectItem>
                    <SelectItem value="essay">Essay</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description & Instructions</Label>
                <Textarea
                  id="description"
                  placeholder="Provide detailed instructions for the assignment..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={4}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="dueDate">Due Date</Label>
                  <Input
                    id="dueDate"
                    type="date"
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="dueTime">Due Time</Label>
                  <Input
                    id="dueTime"
                    type="time"
                    value={dueTime}
                    onChange={(e) => setDueTime(e.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="totalPoints">Total Points</Label>
                <Input
                  id="totalPoints"
                  type="number"
                  placeholder="100"
                  value={totalPoints}
                  onChange={(e) => setTotalPoints(e.target.value)}
                />
              </div>

              <Button type="submit" className="w-full">
                <Plus className="h-4 w-4 mr-2" />
                Create Assignment
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Existing Assignments */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              Recent Assignments
            </CardTitle>
            <CardDescription>Your recently posted assignments</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {existingAssignments.map((assignment) => (
                <div key={assignment.id} className="border rounded-lg p-4 space-y-3">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        {getStatusIcon(assignment.status)}
                        <h4 className="font-semibold">{assignment.title}</h4>
                      </div>
                      <p className="text-sm text-muted-foreground">{assignment.course}</p>
                    </div>
                    <Badge variant={assignment.status === "Completed" ? "secondary" : "default"}>
                      {assignment.status}
                    </Badge>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Calendar className="h-4 w-4" />
                      <span>Due: {assignment.dueDate}</span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <FileText className="h-4 w-4" />
                      <span>{assignment.submissions}/{assignment.total} submitted</span>
                    </div>
                  </div>

                  <div className="flex gap-2 pt-2">
                    <Button variant="outline" size="sm" className="flex-1">
                      View Submissions
                    </Button>
                    <Button variant="outline" size="sm" className="flex-1">
                      Edit
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Assignment Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Assignments</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{existingAssignments.length}</div>
            <p className="text-xs text-muted-foreground">This semester</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Assignments</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {existingAssignments.filter(a => a.status === "Active").length}
            </div>
            <p className="text-xs text-muted-foreground">Awaiting submissions</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Review</CardTitle>
            <AlertCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">23</div>
            <p className="text-xs text-muted-foreground">Submissions to grade</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Submission Rate</CardTitle>
            <CheckCircle2 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">88%</div>
            <p className="text-xs text-muted-foreground">On-time submissions</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
