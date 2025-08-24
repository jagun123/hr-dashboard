import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Legend,
} from "@/components/ui/chart"
import { Brain, TrendingUp, Award, BookOpen, MoreHorizontal } from "lucide-react"

// Sample employee data
const employees = [
  {
    id: 1,
    name: "Alex Johnson",
    role: "Senior Frontend Developer",
    department: "Engineering",
    skills: [
      { name: "JavaScript", level: 95 },
      { name: "React", level: 90 },
      { name: "CSS", level: 85 },
      { name: "TypeScript", level: 80 },
      { name: "Node.js", level: 70 },
    ],
    performance: 92,
    learningProgress: 78,
    avatar: "/placeholder.svg?height=40&width=40",
  },
  {
    id: 2,
    name: "Sarah Williams",
    role: "Product Manager",
    department: "Product",
    skills: [
      { name: "Product Strategy", level: 90 },
      { name: "User Research", level: 85 },
      { name: "Agile", level: 95 },
      { name: "Roadmapping", level: 88 },
      { name: "Analytics", level: 75 },
    ],
    performance: 88,
    learningProgress: 65,
    avatar: "/placeholder.svg?height=40&width=40",
  },
  {
    id: 3,
    name: "Michael Brown",
    role: "DevOps Engineer",
    department: "Engineering",
    skills: [
      { name: "Docker", level: 92 },
      { name: "Kubernetes", level: 88 },
      { name: "AWS", level: 90 },
      { name: "CI/CD", level: 85 },
      { name: "Linux", level: 95 },
    ],
    performance: 95,
    learningProgress: 82,
    avatar: "/placeholder.svg?height=40&width=40",
  },
  {
    id: 4,
    name: "Emily Davis",
    role: "UX Designer",
    department: "Design",
    skills: [
      { name: "UI Design", level: 95 },
      { name: "User Research", level: 88 },
      { name: "Figma", level: 92 },
      { name: "Prototyping", level: 85 },
      { name: "Accessibility", level: 80 },
    ],
    performance: 90,
    learningProgress: 75,
    avatar: "/placeholder.svg?height=40&width=40",
  },
  {
    id: 5,
    name: "David Wilson",
    role: "Backend Developer",
    department: "Engineering",
    skills: [
      { name: "Java", level: 90 },
      { name: "Spring", level: 85 },
      { name: "SQL", level: 92 },
      { name: "API Design", level: 88 },
      { name: "Microservices", level: 80 },
    ],
    performance: 87,
    learningProgress: 70,
    avatar: "/placeholder.svg?height=40&width=40",
  },
]

// Sample learning data
const learningData = [
  { name: "Jan", completed: 12, enrolled: 18 },
  { name: "Feb", completed: 15, enrolled: 22 },
  { name: "Mar", completed: 18, enrolled: 25 },
  { name: "Apr", completed: 22, enrolled: 30 },
  { name: "May", completed: 25, enrolled: 32 },
  { name: "Jun", completed: 30, enrolled: 35 },
]

// Sample skill gap data
const skillGapData = [
  { subject: "AI/ML", A: 120, B: 85, fullMark: 150 },
  { subject: "Cloud", A: 98, B: 90, fullMark: 150 },
  { subject: "DevOps", A: 86, B: 80, fullMark: 150 },
  { subject: "Mobile", A: 99, B: 65, fullMark: 150 },
  { subject: "Security", A: 85, B: 65, fullMark: 150 },
  { subject: "UI/UX", A: 65, B: 85, fullMark: 150 },
]

export default function TalentManagementPage() {
  return (
    <div className="container mx-auto px-4 lg:px-8">
      <div className="flex flex-col space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-2 sm:space-y-0">
          <h1 className="text-2xl font-bold tracking-tight">Talent Management</h1>
          <div className="flex space-x-2">
            <Button>
              <Brain className="mr-2 h-4 w-4" />
              AI Skill Analysis
            </Button>
            <Button variant="outline">
              <BookOpen className="mr-2 h-4 w-4" />
              Learning Programs
            </Button>
          </div>
        </div>

        <Tabs defaultValue="employees" className="space-y-4">
          <TabsList>
            <TabsTrigger value="employees">Employees</TabsTrigger>
            <TabsTrigger value="skills">Skills & Development</TabsTrigger>
            <TabsTrigger value="performance">Performance</TabsTrigger>
            <TabsTrigger value="career">Career Paths</TabsTrigger>
          </TabsList>

          <TabsContent value="employees">
            <Card>
              <CardHeader>
                <CardTitle>Employee Directory</CardTitle>
                <CardDescription>View and manage employee profiles and skills.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="rounded-md border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Employee</TableHead>
                        <TableHead>Role</TableHead>
                        <TableHead>Department</TableHead>
                        <TableHead>Performance</TableHead>
                        <TableHead>Learning Progress</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {employees.map((employee) => (
                        <TableRow key={employee.id}>
                          <TableCell className="font-medium">
                            <div className="flex items-center space-x-3">
                              <Avatar>
                                <AvatarImage src={employee.avatar} alt={employee.name} />
                                <AvatarFallback>
                                  {employee.name
                                    .split(" ")
                                    .map((n) => n[0])
                                    .join("")}
                                </AvatarFallback>
                              </Avatar>
                              <div>
                                <div className="font-medium">{employee.name}</div>
                                <div className="text-sm text-muted-foreground">{employee.department}</div>
                              </div>
                            </div>
                          </TableCell>
                          <TableCell>{employee.role}</TableCell>
                          <TableCell>{employee.department}</TableCell>
                          <TableCell>
                            <div className="flex items-center space-x-2">
                              <Progress value={employee.performance} className="w-[60px]" />
                              <span className="text-sm font-medium">{employee.performance}%</span>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center space-x-2">
                              <Progress value={employee.learningProgress} className="w-[60px]" />
                              <span className="text-sm font-medium">{employee.learningProgress}%</span>
                            </div>
                          </TableCell>
                          <TableCell className="text-right">
                            <Button variant="ghost" size="icon">
                              <MoreHorizontal className="h-4 w-4" />
                              <span className="sr-only">Actions</span>
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="skills" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
              <Card className="col-span-4">
                <CardHeader>
                  <CardTitle>Learning & Development</CardTitle>
                  <CardDescription>Course enrollments and completions</CardDescription>
                </CardHeader>
                <CardContent className="pl-2">
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={learningData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="enrolled" fill="#8884d8" name="Courses Enrolled" />
                      <Bar dataKey="completed" fill="#82ca9d" name="Courses Completed" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card className="col-span-3">
                <CardHeader>
                  <CardTitle>Organizational Skill Gap Analysis</CardTitle>
                  <CardDescription>Required vs. Current Skills</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <RadarChart outerRadius={90} data={skillGapData}>
                      <PolarGrid />
                      <PolarAngleAxis dataKey="subject" />
                      <PolarRadiusAxis angle={30} domain={[0, 150]} />
                      <Radar name="Required Skills" dataKey="A" stroke="#8884d8" fill="#8884d8" fillOpacity={0.6} />
                      <Radar name="Current Skills" dataKey="B" stroke="#82ca9d" fill="#82ca9d" fillOpacity={0.6} />
                      <Legend />
                      <Tooltip />
                    </RadarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>AI-Powered Skill Recommendations</CardTitle>
                <CardDescription>Personalized learning paths based on skill gaps and career goals</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-start space-x-2">
                    <TrendingUp className="h-5 w-5 text-green-500 mt-0.5" />
                    <div>
                      <p className="font-medium">Engineering Team: Cloud Skills</p>
                      <p className="text-sm text-muted-foreground">
                        Our AI analysis shows a 25% skill gap in cloud technologies. Recommended courses: AWS Certified
                        Solutions Architect, Google Cloud Platform Fundamentals.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-2">
                    <Award className="h-5 w-5 text-amber-500 mt-0.5" />
                    <div>
                      <p className="font-medium">Design Team: UX Research</p>
                      <p className="text-sm text-muted-foreground">
                        The design team would benefit from additional training in user research methodologies.
                        Recommended: Advanced User Research Techniques, Data-Driven Design.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-2">
                    <Brain className="h-5 w-5 text-blue-500 mt-0.5" />
                    <div>
                      <p className="font-medium">Company-wide: AI Literacy</p>
                      <p className="text-sm text-muted-foreground">
                        As AI becomes more prevalent, all departments would benefit from basic AI literacy. Recommended:
                        Introduction to AI for Business, Practical Machine Learning.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="performance">
            <Card>
              <CardHeader>
                <CardTitle>Performance Management</CardTitle>
                <CardDescription>Track and analyze employee performance metrics.</CardDescription>
              </CardHeader>
              <CardContent>
                <p>Performance management content would be displayed here.</p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="career">
            <Card>
              <CardHeader>
                <CardTitle>Career Path Planning</CardTitle>
                <CardDescription>Develop and track career progression paths for employees.</CardDescription>
              </CardHeader>
              <CardContent>
                <p>Career path planning content would be displayed here.</p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
