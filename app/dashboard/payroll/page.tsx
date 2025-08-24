import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  Legend,
} from "@/components/ui/chart"
import { DollarSign, Calendar, CheckCircle, AlertCircle, Clock, FileText, MoreHorizontal } from "lucide-react"

// Sample payroll data
const payrollHistory = [
  {
    id: 1,
    period: "June 2025",
    date: "June 30, 2025",
    employees: 248,
    amount: "$425,650.00",
    status: "Completed",
  },
  {
    id: 2,
    period: "May 2025",
    date: "May 31, 2025",
    employees: 245,
    amount: "$420,120.00",
    status: "Completed",
  },
  {
    id: 3,
    period: "April 2025",
    date: "April 30, 2025",
    employees: 240,
    amount: "$412,500.00",
    status: "Completed",
  },
  {
    id: 4,
    period: "March 2025",
    date: "March 31, 2025",
    employees: 238,
    amount: "$408,750.00",
    status: "Completed",
  },
  {
    id: 5,
    period: "February 2025",
    date: "February 28, 2025",
    employees: 235,
    amount: "$402,300.00",
    status: "Completed",
  },
]

// Sample expense data
const pendingExpenses = [
  {
    id: 1,
    employee: "Alex Johnson",
    type: "Travel",
    amount: "$1,250.00",
    submitted: "June 15, 2025",
    status: "Pending",
  },
  {
    id: 2,
    employee: "Sarah Williams",
    type: "Office Supplies",
    amount: "$350.00",
    submitted: "June 18, 2025",
    status: "Pending",
  },
  {
    id: 3,
    employee: "Michael Brown",
    type: "Training",
    amount: "$800.00",
    submitted: "June 20, 2025",
    status: "Pending",
  },
]

// Sample payroll expense data
const payrollExpenseData = [
  { month: "Jan", salaries: 380000, benefits: 95000, taxes: 114000 },
  { month: "Feb", salaries: 385000, benefits: 96250, taxes: 115500 },
  { month: "Mar", salaries: 390000, benefits: 97500, taxes: 117000 },
  { month: "Apr", salaries: 395000, benefits: 98750, taxes: 118500 },
  { month: "May", salaries: 400000, benefits: 100000, taxes: 120000 },
  { month: "Jun", salaries: 405000, benefits: 101250, taxes: 121500 },
]

// Sample department expense data
const departmentExpenseData = [
  { month: "Jan", engineering: 180000, marketing: 85000, sales: 120000, admin: 90000 },
  { month: "Feb", engineering: 182000, marketing: 86000, sales: 122000, admin: 91000 },
  { month: "Mar", engineering: 185000, marketing: 87000, sales: 125000, admin: 92000 },
  { month: "Apr", engineering: 188000, marketing: 88000, sales: 128000, admin: 93000 },
  { month: "May", engineering: 190000, marketing: 90000, sales: 130000, admin: 94000 },
  { month: "Jun", engineering: 195000, marketing: 92000, sales: 132000, admin: 95000 },
]

// Status badge component
function StatusBadge({ status }: { status: string }) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "Completed":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300"
      case "Processing":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300"
      case "Pending":
        return "bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-300"
      case "Failed":
        return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300"
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300"
    }
  }

  return (
    <Badge className={getStatusColor(status)} variant="outline">
      {status}
    </Badge>
  )
}

export default function PayrollPage() {
  return (
    <div className="container mx-auto px-4 lg:px-8">
      <div className="flex flex-col space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-2 sm:space-y-0">
          <h1 className="text-2xl font-bold tracking-tight">Payroll & Benefits</h1>
          <div className="flex space-x-2">
            <Button>
              <DollarSign className="mr-2 h-4 w-4" />
              Run Payroll
            </Button>
            <Button variant="outline">
              <Calendar className="mr-2 h-4 w-4" />
              Schedule
            </Button>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Next Payroll</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">July 31, 2025</div>
              <p className="text-xs text-muted-foreground">Estimated: $430,000.00</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">YTD Payroll</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">$2,069,320.00</div>
              <p className="text-xs text-muted-foreground">+4.2% from last year</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pending Expenses</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">$2,400.00</div>
              <p className="text-xs text-muted-foreground">3 requests pending</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Tax Compliance</CardTitle>
              <CheckCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">100%</div>
              <p className="text-xs text-muted-foreground">All filings up to date</p>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="history" className="space-y-4">
          <TabsList>
            <TabsTrigger value="history">Payroll History</TabsTrigger>
            <TabsTrigger value="expenses">Expenses</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="taxes">Tax Management</TabsTrigger>
          </TabsList>

          <TabsContent value="history">
            <Card>
              <CardHeader>
                <CardTitle>Payroll History</CardTitle>
                <CardDescription>View and manage past payroll runs.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="rounded-md border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Period</TableHead>
                        <TableHead>Date</TableHead>
                        <TableHead>Employees</TableHead>
                        <TableHead>Amount</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {payrollHistory.map((payroll) => (
                        <TableRow key={payroll.id}>
                          <TableCell className="font-medium">{payroll.period}</TableCell>
                          <TableCell>{payroll.date}</TableCell>
                          <TableCell>{payroll.employees}</TableCell>
                          <TableCell>{payroll.amount}</TableCell>
                          <TableCell>
                            <StatusBadge status={payroll.status} />
                          </TableCell>
                          <TableCell className="text-right">
                            <Button variant="ghost" size="icon">
                              <FileText className="h-4 w-4" />
                              <span className="sr-only">View Report</span>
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

          <TabsContent value="expenses">
            <Card>
              <CardHeader>
                <CardTitle>Pending Expense Approvals</CardTitle>
                <CardDescription>Review and approve employee expense requests.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="rounded-md border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Employee</TableHead>
                        <TableHead>Type</TableHead>
                        <TableHead>Amount</TableHead>
                        <TableHead>Submitted</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {pendingExpenses.map((expense) => (
                        <TableRow key={expense.id}>
                          <TableCell className="font-medium">{expense.employee}</TableCell>
                          <TableCell>{expense.type}</TableCell>
                          <TableCell>{expense.amount}</TableCell>
                          <TableCell>{expense.submitted}</TableCell>
                          <TableCell>
                            <StatusBadge status={expense.status} />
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

          <TabsContent value="analytics" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
              <Card className="col-span-4">
                <CardHeader>
                  <CardTitle>Payroll Expense Breakdown</CardTitle>
                  <CardDescription>Monthly payroll expenses by category</CardDescription>
                </CardHeader>
                <CardContent className="pl-2">
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={payrollExpenseData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="salaries" fill="#8884d8" name="Salaries" />
                      <Bar dataKey="benefits" fill="#82ca9d" name="Benefits" />
                      <Bar dataKey="taxes" fill="#ffc658" name="Taxes" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card className="col-span-3">
                <CardHeader>
                  <CardTitle>Department Expense Trends</CardTitle>
                  <CardDescription>Monthly expenses by department</CardDescription>
                </CardHeader>
                <CardContent className="pl-2">
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={departmentExpenseData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Line type="monotone" dataKey="engineering" stroke="#8884d8" name="Engineering" />
                      <Line type="monotone" dataKey="marketing" stroke="#82ca9d" name="Marketing" />
                      <Line type="monotone" dataKey="sales" stroke="#ffc658" name="Sales" />
                      <Line type="monotone" dataKey="admin" stroke="#ff8042" name="Admin" />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>AI-Powered Payroll Insights</CardTitle>
                <CardDescription>Automated analysis and recommendations</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-start space-x-2">
                    <AlertCircle className="h-5 w-5 text-amber-500 mt-0.5" />
                    <div>
                      <p className="font-medium">Overtime Trend Detected</p>
                      <p className="text-sm text-muted-foreground">
                        Engineering department overtime has increased by 15% in the last quarter. Consider reviewing
                        workload distribution or hiring additional staff.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-2">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />
                    <div>
                      <p className="font-medium">Tax Optimization Opportunity</p>
                      <p className="text-sm text-muted-foreground">
                        Based on current benefit structure, there's an opportunity to optimize tax deductions by
                        restructuring the employee health benefits package.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-2">
                    <DollarSign className="h-5 w-5 text-blue-500 mt-0.5" />
                    <div>
                      <p className="font-medium">Budget Forecast</p>
                      <p className="text-sm text-muted-foreground">
                        Based on current hiring plans and salary trends, payroll expenses are projected to increase by
                        8.5% in the next fiscal year.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="taxes">
            <Card>
              <CardHeader>
                <CardTitle>Tax Management</CardTitle>
                <CardDescription>Manage tax filings, compliance, and reporting.</CardDescription>
              </CardHeader>
              <CardContent>
                <p>Tax management content would be displayed here.</p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
