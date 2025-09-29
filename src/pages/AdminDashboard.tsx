import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import StudentForm from '@/components/StudentForm';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell
} from "recharts";
import { IndianRupee, IndianRupeeIcon } from 'lucide-react';



// ========== Hostel Management ==========
const HostelManagement = ({ onClose }: { onClose: () => void }) => {
  const hostels = [
    { block: "A", capacity: 120, occupied: 114 },
    { block: "B", capacity: 100, occupied: 92 },
    { block: "C", capacity: 80, occupied: 65 },
  ];

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-xl w-[600px]">
        <h2 className="text-lg font-bold mb-4">Hostel Management</h2>
        <table className="w-full text-sm border">
          <thead>
            <tr className="bg-gray-100">
              <th className="p-2 text-left">Block</th>
              <th className="p-2 text-left">Capacity</th>
              <th className="p-2 text-left">Occupied</th>
              <th className="p-2 text-left">Vacant</th>
            </tr>
          </thead>
          <tbody>
            {hostels.map((h, i) => (
              <tr key={i} className="border-t">
                <td className="p-2">{h.block}</td>
                <td className="p-2">{h.capacity}</td>
                <td className="p-2">{h.occupied}</td>
                <td className="p-2">{h.capacity - h.occupied}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <button onClick={onClose} className="mt-4 px-4 py-2 bg-primary text-white rounded-lg">Close</button>
      </div>
    </div>
  );
};


// ========== Fee Reports ==========
const FeeReports = ({ onClose }: { onClose: () => void }) => {
  const fees = [
    { department: "Computer Science", collected: 95, pending: 5 },
    { department: "Mechanical Eng.", collected: 90, pending: 10 },
    { department: "Electronics", collected: 93, pending: 7 },
    { department: "Biotech", collected: 88, pending: 12 },
  ];

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-xl w-[700px]">
        <h2 className="text-lg font-bold mb-4">Fee Reports</h2>

        {/* Bar Chart */}
        <div className="h-64 mb-6">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={fees}>
              <XAxis dataKey="department" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="collected" fill="#4CAF50" name="Collected %" />
              <Bar dataKey="pending" fill="#F44336" name="Pending %" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Table */}
        <table className="w-full text-sm border">
          <thead>
            <tr className="bg-gray-100">
              <th className="p-2 text-left">Department</th>
              <th className="p-2 text-left">Collected %</th>
              <th className="p-2 text-left">Pending %</th>
            </tr>
          </thead>
          <tbody>
            {fees.map((f, i) => (
              <tr key={i} className="border-t">
                <td className="p-2">{f.department}</td>
                <td className="p-2">{f.collected}%</td>
                <td className="p-2">{f.pending}%</td>
              </tr>
            ))}
          </tbody>
        </table>

        <button onClick={onClose} className="mt-4 px-4 py-2 bg-primary text-white rounded-lg">Close</button>
      </div>
    </div>
  );
};


// ========== Analytics ==========
const AnalyticsDashboard = ({ onClose }: { onClose: () => void }) => {
  const admissions = [
    { course: "Computer Science", students: 1020 },
    { course: "Mechanical Eng.", students: 740 },
    { course: "Electronics", students: 530 },
    { course: "Biotechnology", students: 310 },
  ];

  const total = admissions.reduce((acc, a) => acc + a.students, 0);
  const COLORS = ["#4CAF50", "#2196F3", "#FFC107", "#F44336"];

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-xl w-[700px]">
        <h2 className="text-lg font-bold mb-4">Analytics Dashboard</h2>

        {/* Pie Chart */}
        <div className="h-64 mb-6">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={admissions}
                dataKey="students"
                nameKey="course"
                outerRadius={100}
                label
              >
                {admissions.map((_, index) => (
                  <Cell key={index} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Table */}
        <table className="w-full text-sm border">
          <thead>
            <tr className="bg-gray-100">
              <th className="p-2 text-left">Course</th>
              <th className="p-2 text-left">Students</th>
              <th className="p-2 text-left">% of Total</th>
            </tr>
          </thead>
          <tbody>
            {admissions.map((a, i) => (
              <tr key={i} className="border-t">
                <td className="p-2">{a.course}</td>
                <td className="p-2">{a.students}</td>
                <td className="p-2">{((a.students / total) * 100).toFixed(1)}%</td>
              </tr>
            ))}
          </tbody>
        </table>

        <button onClick={onClose} className="mt-4 px-4 py-2 bg-primary text-white rounded-lg">Close</button>
      </div>
    </div>
  );
};


import { 
  Users, 
  Building, 
  DollarSign,
  IndianRupee,
  TrendingUp, 
  UserPlus,
  Home,
  AlertCircle,
  CheckCircle,
  Clock,
  BarChart3
} from 'lucide-react';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [showStudentForm, setShowStudentForm] = useState(false);
  const [students, setStudents] = useState([
  { name: "Rashi", id: "CS2024001", course: "Electronics", status: "active" },
  { name: "Madhav", id: "ME2024002", course: "Mechanical Eng.", status: "active" },
  { name: "Kavy", id: "EC2024003", course: "Computer Science", status: "active" },
  { name: "Panav", id: "CS2024004", course: "Computer Science", status: "active" },
  { name: "Mahi", id: "BT2024005", course: "Biotechnology", status: "pending" }

  ]);

  
  const [showHostel, setShowHostel] = useState(false);
  const [showFeeReports, setShowFeeReports] = useState(false);
  const [showAnalytics, setShowAnalytics] = useState(false);


  const [metrics, setMetrics] = useState({
    totalStudents: 2847,
    hostelOccupancy: 89,
    feeCollection: 45.2,
    pendingApplications: 47
  });

  const handleAddStudent = (newStudent: any) => {
    setStudents(prev => [newStudent, ...prev]);
    setMetrics(prev => ({
      ...prev,
      totalStudents: prev.totalStudents + 1,
      pendingApplications: prev.pendingApplications - 1
    }));
  };

  const handleQuickAction = (action: string) => {
    switch(action) {
      case 'add-student':
        setShowStudentForm(true);
        break;
      case 'manage-hostels':
        setShowHostel(true);
        toast({
          title: "Hostel Management",
          description: "Opening hostel management panel...",
        });
        break;
      case 'fee-reports':
        setShowFeeReports(true);
        toast({
          title: "Fee Reports",
          description: "Generating comprehensive fee reports...",
        });
        break;
      case 'analytics':
        setShowAnalytics(true);
        toast({
          title: "Analytics Dashboard",
          description: "Loading advanced analytics...",
        });
        break;
      default:
        break;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card shadow-sm">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 gradient-primary rounded-lg flex items-center justify-center">
              <BarChart3 className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">Admin Dashboard</h1>
              <p className="text-sm text-muted-foreground">Campus Connect ERP</p>
            </div>
          </div>
          <Button variant="outline" onClick={() => navigate('/')}>
            <Home className="w-4 h-4 mr-2" />
            Back to Portal
          </Button>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8">
        {/* Key Metrics */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-foreground mb-6">Overview</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="gradient-card shadow-elegant animate-scale-in">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-muted-foreground text-sm font-medium">Total Students</p>
                    <p className="text-2xl font-bold text-foreground">{metrics.totalStudents.toLocaleString()}</p>
                    <div className="flex items-center mt-2">
                      <TrendingUp className="w-4 h-4 text-accent mr-1" />
                      <span className="text-accent text-sm font-medium">+12% from last month</span>
                    </div>
                  </div>
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Users className="w-6 h-6 text-primary" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="gradient-card shadow-elegant animate-scale-in" style={{ animationDelay: '0.1s' }}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-muted-foreground text-sm font-medium">Hostel Occupancy</p>
                    <p className="text-2xl font-bold text-foreground">{metrics.hostelOccupancy}%</p>
                    <div className="flex items-center mt-2">
                      <AlertCircle className="w-4 h-4 text-warning mr-1" />
                      <span className="text-warning text-sm font-medium">Near capacity</span>
                    </div>
                  </div>
                  <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
                    <Building className="w-6 h-6 text-accent" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="gradient-card shadow-elegant animate-scale-in" style={{ animationDelay: '0.2s' }}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-muted-foreground text-sm font-medium">Fee Collection</p>
                    <p className="text-2xl font-bold text-foreground">₹{metrics.feeCollection}L</p>
                    <div className="flex items-center mt-2">
                      <CheckCircle className="w-4 h-4 text-accent mr-1" />
                      <span className="text-accent text-sm font-medium">94% collected</span>
                    </div>
                  </div>
                  <div className="w-12 h-12 bg-warning/10 rounded-lg flex items-center justify-center">
                    {/* <DollarSign className="w-6 h-6 text-warning" /> */}
                    <IndianRupeeIcon className="w-6 h-6 text-warning" />

                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="gradient-card shadow-elegant animate-scale-in" style={{ animationDelay: '0.3s' }}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-muted-foreground text-sm font-medium">Pending Applications</p>
                    <p className="text-2xl font-bold text-foreground">{metrics.pendingApplications}</p>
                    <div className="flex items-center mt-2">
                      <Clock className="w-4 h-4 text-muted-foreground mr-1" />
                      <span className="text-muted-foreground text-sm font-medium">Awaiting review</span>
                    </div>
                  </div>
                  <div className="w-12 h-12 bg-muted/10 rounded-lg flex items-center justify-center">
                    <UserPlus className="w-6 h-6 text-muted-foreground" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Recent Students */}
          <div className="lg:col-span-2">
            <Card className="shadow-elegant animate-fade-in">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="w-5 h-5" />
                  Recent Student Admissions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {students.slice(0, 5).map((student, index) => (
                    <div key={index} className="flex items-center justify-between p-4 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                          <span className="text-primary-foreground font-semibold text-sm">
                            {student.name.split(' ').map(n => n[0]).join('')}
                          </span>
                        </div>
                        <div>
                          <p className="font-medium text-foreground">{student.name}</p>
                          <p className="text-sm text-muted-foreground">{student.id} • {student.course}</p>
                        </div>
                      </div>
                      <Badge variant={student.status === 'active' ? 'default' : 'secondary'}>
                        {student.status === 'active' ? 'Active' : 'Pending'}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Quick Actions & Alerts */}
          <div className="space-y-6">
            <Card className="shadow-elegant animate-fade-in">
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button 
                  className="w-full justify-start"
                  onClick={() => handleQuickAction('add-student')}
                >
                  <UserPlus className="w-4 h-4 mr-2" />
                  Add New Student
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full justify-start"
                  onClick={() => handleQuickAction('manage-hostels')}
                >
                  <Building className="w-4 h-4 mr-2" />
                  Manage Hostels
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full justify-start"
                  onClick={() => handleQuickAction('fee-reports')}
                >
                  {/* <DollarSign className="w-4 h-4 mr-2" /> */}
                  <IndianRupeeIcon className="w-6 h-6" />

                  Fee Reports
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full justify-start"
                  onClick={() => handleQuickAction('analytics')}
                >
                  <BarChart3 className="w-4 h-4 mr-2" />
                  Analytics
                </Button>
              </CardContent>
            </Card>

            <Card className="shadow-elegant animate-fade-in">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertCircle className="w-5 h-5 text-warning" />
                  System Alerts
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="p-3 bg-warning/10 border border-warning/20 rounded-lg">
                  <p className="text-sm font-medium text-warning">Hostel Near Capacity</p>
                  <p className="text-xs text-muted-foreground mt-1">Block A is 95% full</p>
                </div>
                <div className="p-3 bg-accent/10 border border-accent/20 rounded-lg">
                  <p className="text-sm font-medium text-accent">Fee Deadline Approaching</p>
                  <p className="text-xs text-muted-foreground mt-1">127 students pending</p>
                </div>
                <div className="p-3 bg-primary/10 border border-primary/20 rounded-lg">
                  <p className="text-sm font-medium text-primary">New Applications</p>
                  <p className="text-xs text-muted-foreground mt-1">47 pending reviews</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
      
      {showStudentForm && (
        <StudentForm
          onClose={() => setShowStudentForm(false)}
          onSubmit={handleAddStudent}
        />
      )}

      {showHostel && (
  <HostelManagement
    onClose={() => setShowHostel(false)}
  />
)}

{showFeeReports && (
  <FeeReports
    onClose={() => setShowFeeReports(false)}
  />
)}

{showAnalytics && (
  <AnalyticsDashboard
    onClose={() => setShowAnalytics(false)}
  />
)}


    </div>
  );
};

export default AdminDashboard;