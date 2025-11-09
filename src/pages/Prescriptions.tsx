import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { mockPrescriptions } from '@/lib/mock-data';
import { Plus, CheckCircle } from 'lucide-react';
import { format } from 'date-fns';
import { AddPrescriptionModal } from '@/components/modals/AddPrescriptionModal';

export default function Prescriptions() {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Prescriptions</h1>
          <p className="text-muted-foreground">Manage patient prescriptions and medications</p>
        </div>
        <Button onClick={() => setIsAddModalOpen(true)}>
          <Plus className="mr-2 h-4 w-4" />
          New Prescription
        </Button>
      </div>

      <div className="space-y-4">
        {mockPrescriptions.map((prescription) => (
          <Card key={prescription.id}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle>{prescription.medication}</CardTitle>
                  <p className="text-sm text-muted-foreground">
                    {prescription.dosage} • {prescription.frequency}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <Badge
                    variant={
                      prescription.status === 'active'
                        ? 'default'
                        : prescription.status === 'dispensed'
                        ? 'secondary'
                        : 'outline'
                    }
                  >
                    {prescription.status}
                  </Badge>
                  {prescription.status === 'active' && (
                    <Button size="sm" variant="outline">
                      <CheckCircle className="mr-2 h-4 w-4" />
                      Dispense
                    </Button>
                  )}
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                <div>
                  <p className="text-sm font-medium">Duration</p>
                  <p className="text-sm text-muted-foreground">{prescription.duration}</p>
                </div>
                {prescription.instructions && (
                  <div>
                    <p className="text-sm font-medium">Instructions</p>
                    <p className="text-sm text-muted-foreground">{prescription.instructions}</p>
                  </div>
                )}
                <div>
                  <p className="text-sm font-medium">Prescribed by</p>
                  <p className="text-sm text-muted-foreground">{prescription.prescribedBy}</p>
                </div>
                <div>
                  <p className="text-sm font-medium">Date</p>
                  <p className="text-sm text-muted-foreground">
                    {format(new Date(prescription.prescribedDate), 'PPP')}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <AddPrescriptionModal open={isAddModalOpen} onOpenChange={setIsAddModalOpen} />
    </div>
  );
}
