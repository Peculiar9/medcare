import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { mockAppointments } from '@/lib/mock-data';
import { Plus, Calendar as CalendarIcon } from 'lucide-react';
import { format } from 'date-fns';
import { AddAppointmentModal } from '@/components/modals/AddAppointmentModal';

export default function Appointments() {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Appointments</h1>
          <p className="text-muted-foreground">Manage patient appointments and queue</p>
        </div>
        <Button onClick={() => setIsAddModalOpen(true)}>
          <Plus className="mr-2 h-4 w-4" />
          New Appointment
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {['scheduled', 'checked-in', 'completed'].map((status) => (
          <Card key={status}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 capitalize">
                <CalendarIcon className="h-5 w-5" />
                {status.replace('-', ' ')}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {mockAppointments
                  .filter((apt) => apt.status === status)
                  .map((apt) => (
                    <div key={apt.id} className="rounded-lg border p-3 space-y-2">
                      <div className="flex items-start justify-between">
                        <p className="font-medium">{apt.patientName}</p>
                        <Badge variant="outline" className="text-xs">
                          {apt.time}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{apt.type}</p>
                      <p className="text-xs text-muted-foreground">
                        with {apt.providerName}
                      </p>
                      {status === 'scheduled' && (
                        <Button size="sm" className="w-full mt-2">
                          Check In
                        </Button>
                      )}
                    </div>
                  ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All Appointments</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {mockAppointments.map((apt) => (
              <div
                key={apt.id}
                className="flex items-center justify-between rounded-lg border p-4"
              >
                <div className="space-y-1">
                  <p className="font-medium">{apt.patientName}</p>
                  <p className="text-sm text-muted-foreground">
                    {format(new Date(apt.date), 'PPP')} at {apt.time} • {apt.type}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    with {apt.providerName}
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

      <AddAppointmentModal open={isAddModalOpen} onOpenChange={setIsAddModalOpen} />
    </div>
  );
}
