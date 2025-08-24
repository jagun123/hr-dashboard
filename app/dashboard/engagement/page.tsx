import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "@/components/ui/chart"
import { Heart, TrendingUp, AlertCircle, Award, MessageSquare, Download } from "lucide-react"
import { Progress } from "@/components/ui/progress"

// Sample engagement data
const engagementTrends = [
  { month: "Jan", score: 72 },
  { month: "Feb", score: 75 },
  { month: "Mar", score: 78 },
  { month: "Apr", score: 74 },
  { month: "May", score: 80 },
  { month: "Jun", score: 85 },
]

// Sample sentiment data
const sentimentData = [
  { name: "Positive", value: 65 },
  { name: "Neutral", value: 25 },
  { name: "Negative", value: 10 },
]

const COLORS = ["#00C49F", "#FFBB28", "#FF8042"]

// Sample department engagement scores
const departmentScores = [
  { department: "Engineering", score: 85 },
  { department: "Marketing", score: 78 },
  { department: "Sales", score: 82 },
  { department: "HR", score: 90 },
  { department: "Finance", score: 75 },
]

// Sample retention risk data
const retentionRiskData = [
  { name: "Low Risk", value: 70 },
  { name: "Medium Risk", value: 20 },
  { name: "High Risk", value: 10 },
]

const RISK_COLORS = ["#00C49F", "#FFBB28", "#FF8042"]

export default function EmployeeEngagementPage() {
  return (
    <div className="container mx-auto px-4 lg:px-8">
      <div className="flex flex-col space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-2 sm:space-y-0">
          <h1 className="text-2xl font-bold tracking-tight">Employee Engagement</h1>
          <div className="flex space-x-2">
            <Button>
              <MessageSquare className="mr-2 h-4 w-4" />
              Launch Pulse Survey
            </Button>
            <Button variant="outline">
              <Download className="mr-2 h-4 w-4" />
              Export Report
            </Button>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Overall Engagement</CardTitle>
              <Heart className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">85%</div>
              <p className="text-xs text-muted-foreground">+5% from last quarter</p>
              <Progress value={85} className="mt-2" />
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Participation Rate</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">92%</div>
              <p className="text-xs text-muted-foreground">+2% from last survey</p>
              <Progress value={92} className="mt-2" />
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">eNPS Score</CardTitle>
              <Award className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">42</div>
              <p className="text-xs text-muted-foreground">+8 from last quarter</p>
              <Progress value={70} className="mt-2" />
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Retention Risk</CardTitle>
              <AlertCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">Low</div>
              <p className="text-xs text-muted-foreground">10% high risk employees</p>
              <Progress value={10} className="mt-2 bg-green-100 dark:bg-green-900" />
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="overview" className="space-y-4">
          <TabsList>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="sentiment">Sentiment Analysis</TabsTrigger>
            <TabsTrigger value="retention">Retention</TabsTrigger>
            <TabsTrigger value="recognition">Recognition</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
              <Card className="col-span-4">
                <CardHeader>
                  <CardTitle>Engagement Trends</CardTitle>
                  <CardDescription>Monthly engagement scores over time</CardDescription>
                </CardHeader>
                <CardContent className="pl-2">
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={engagementTrends}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis domain={[50, 100]} />
                      <Tooltip />
                      <Line type="monotone" dataKey="score" stroke="#8884d8" strokeWidth={2} />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card className="col-span-3">
                <CardHeader>
                  <CardTitle>Sentiment Analysis</CardTitle>
                  <CardDescription>AI-powered sentiment from surveys and feedback</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={sentimentData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                        label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      >
                        {sentimentData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Department Engagement Scores</CardTitle>
                <CardDescription>Engagement scores by department</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {departmentScores.map((dept) => (
                    <div key={dept.department} className="space-y-1">
                      <div className="flex items-center justify-between">
                        <div className="text-sm font-medium">{dept.department}</div>
                        <div className="text-sm text-muted-foreground">{dept.score}%</div>
                      </div>
                      <Progress value={dept.score} />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="sentiment">
            <Card>
              <CardHeader>
                <CardTitle>AI Sentiment Analysis</CardTitle>
                <CardDescription>
                  Detailed sentiment analysis from surveys, feedback, and communications.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-start space-x-2">
                    <TrendingUp className="h-5 w-5 text-green-500 mt-0.5" />
                    <div>
                      <p className="font-medium">Work-Life Balance Improvement</p>
                      <p className="text-sm text-muted-foreground">
                        Sentiment analysis shows a 15% increase in positive comments about work-life balance following
                        the implementation of flexible work hours.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-2">
                    <AlertCircle className="h-5 w-5 text-red-500 mt-0.5" />
                    <div>
                      <p className="font-medium">Communication Concerns</p>
                      <p className="text-sm text-muted-foreground">
                        There's a 12% increase in negative sentiment around internal communication, particularly
                        regarding project deadlines and requirements.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-2">
                    <Award className="h-5 w-5 text-amber-500 mt-0.5" />
                    <div>
                      <p className="font-medium">Recognition Program Success</p>
                      <p className="text-sm text-muted-foreground">
                        The new peer recognition program has generated a 20% increase in positive sentiment around
                        feeling valued at work.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="retention" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Retention Risk Analysis</CardTitle>
                <CardDescription>AI-powered retention risk assessment</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <ResponsiveContainer width="100%" height={300}>
                      <PieChart>
                        <Pie
                          data={retentionRiskData}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="value"
                          label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                        >
                          {retentionRiskData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={RISK_COLORS[index % RISK_COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip />
                        <Legend />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="space-y-4">
                    <div className="flex items-start space-x-2">
                      <AlertCircle className="h-5 w-5 text-red-500 mt-0.5" />
                      <div>
                        <p className="font-medium">High Risk Factors</p>
                        <p className="text-sm text-muted-foreground">
                          The primary factors contributing to high retention risk are compensation concerns (45%),
                          limited growth opportunities (30%), and work-life balance issues (25%).
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-2">
                      <TrendingUp className="h-5 w-5 text-amber-500 mt-0.5" />
                      <div>
                        <p className="font-medium">Recommended Actions</p>
                        <p className="text-sm text-muted-foreground">
                          AI suggests targeted compensation reviews for high-risk employees, implementing mentorship
                          programs, and reviewing workload distribution in the engineering team.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="recognition">
            <Card>
              <CardHeader>
                <CardTitle>Recognition & Rewards</CardTitle>
                <CardDescription>Employee recognition programs and rewards tracking.</CardDescription>
              </CardHeader>
              <CardContent>
                <p>Recognition and rewards content would be displayed here.</p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
