import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, FileText, Calendar, TestTube, TrendingUp, TrendingDown } from 'lucide-react';
import { mockPatients, mockAppointments, mockLabTests, mockEncounters } from '@/lib/mock-data';
import { Badge } from '@/components/ui/badge';
import { AddConsultationModal } from '@/components/modals/AddConsultationModal';
import { AddAppointmentModal } from '@/components/modals/AddAppointmentModal';
import { useNavigate } from 'react-router-dom';

export default function Dashboard() {
  const [isConsultationModalOpen, setIsConsultationModalOpen] = useState(false);
  const [isAppointmentModalOpen, setIsAppointmentModalOpen] = useState(false);
  const navigate = useNavigate();
  const stats = [
    {
      title: 'Total Patients',
      value: mockPatients.length,
      change: '+12%',
      trend: 'up',
      icon: Users,
      color: 'text-primary',
    },
    {
      title: "Today's Appointments",
      value: mockAppointments.filter((a) => a.status === 'scheduled').length,
      change: '+5%',
      trend: 'up',
      icon: Calendar,
      color: 'text-secondary',
    },
    {
      title: 'Pending Lab Tests',
      value: mockLabTests.filter((t) => t.status === 'pending').length,
      change: '-8%',
      trend: 'down',
      icon: TestTube,
      color: 'text-warning',
    },
    {
      title: 'Consultations Today',
      value: mockEncounters.length,
      change: '+18%',
      trend: 'up',
      icon: FileText,
      color: 'text-success',
    },
  ];

  const recentAppointments = mockAppointments.slice(0, 5);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground">
          Welcome back! Here's your clinic overview.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">
                {stat.title}
              </CardTitle>
              <stat.icon className={`h-4 w-4 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                {stat.trend === 'up' ? (
                  <TrendingUp className="h-3 w-3 text-success" />
                ) : (
                  <TrendingDown className="h-3 w-3 text-destructive" />
                )}
                <span>{stat.change} from last week</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Recent Appointments */}
      <Card>
        <CardHeader>
          <CardTitle>Today's Appointments</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentAppointments.map((apt) => (
              <div
                key={apt.id}
                className="flex items-center justify-between rounded-lg border p-4"
              >
                <div className="space-y-1">
                  <p className="font-medium">{apt.patientName}</p>
                  <p className="text-sm text-muted-foreground">
                    {apt.time} • {apt.type}
                  </p>
                </div>
                <Badge
                  variant={
                    apt.status === 'checked-in'
                      ? 'default'
                      : apt.status === 'completed'
                      ? 'secondary'
                      : 'outline'
                  }
                  className="capitalize"
                >
                  {apt.status}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="grid gap-6 md:grid-cols-3">
        <Card className="cursor-pointer transition-all hover:shadow-md" onClick={() => setIsConsultationModalOpen(true)}>
          <CardContent className="flex items-center gap-4 p-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <FileText className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-semibold">New Consultation</h3>
              <p className="text-sm text-muted-foreground">
                Start a new patient visit
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="cursor-pointer transition-all hover:shadow-md" onClick={() => setIsAppointmentModalOpen(true)}>
          <CardContent className="flex items-center gap-4 p-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-secondary/10 text-secondary">
              <Calendar className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-semibold">Schedule Appointment</h3>
              <p className="text-sm text-muted-foreground">
                Book a new appointment
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="cursor-pointer transition-all hover:shadow-md" onClick={() => navigate('/patients')}>
          <CardContent className="flex items-center gap-4 p-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-success/10 text-success">
              <Users className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-semibold">Search Patients</h3>
              <p className="text-sm text-muted-foreground">
                Find patient records
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      <AddConsultationModal open={isConsultationModalOpen} onOpenChange={setIsConsultationModalOpen} />
      <AddAppointmentModal open={isAppointmentModalOpen} onOpenChange={setIsAppointmentModalOpen} />
    </div>
  );
}
