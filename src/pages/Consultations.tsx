import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { mockEncounters } from '@/lib/mock-data';
import { Plus } from 'lucide-react';
import { format } from 'date-fns';
import { AddConsultationModal } from '@/components/modals/AddConsultationModal';

export default function Consultations() {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Consultations</h1>
          <p className="text-muted-foreground">Manage patient consultations and encounters</p>
        </div>
        <Button onClick={() => setIsAddModalOpen(true)}>
          <Plus className="mr-2 h-4 w-4" />
          New Consultation
        </Button>
      </div>

      <div className="space-y-4">
        {mockEncounters.map((encounter) => (
          <Card key={encounter.id} className="cursor-pointer transition-all hover:shadow-md">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle>{encounter.chiefComplaint}</CardTitle>
                  <p className="text-sm text-muted-foreground">
                    {format(new Date(encounter.date), 'PPP')} • {encounter.providerName}
                  </p>
                </div>
                <Badge variant={encounter.status === 'completed' ? 'default' : 'secondary'}>
                  {encounter.status}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <p className="text-sm font-medium">Type</p>
                  <p className="text-sm text-muted-foreground capitalize">{encounter.type}</p>
                </div>
                {encounter.diagnosis && (
                  <div>
                    <p className="text-sm font-medium">Diagnosis</p>
                    <p className="text-sm text-muted-foreground">{encounter.diagnosis}</p>
                  </div>
                )}
              </div>
              {encounter.vitalSigns && (
                <div>
                  <p className="text-sm font-medium">Vital Signs</p>
                  <div className="mt-1 grid grid-cols-2 gap-2 text-sm md:grid-cols-4">
                    {encounter.vitalSigns.temperature && (
                      <div>
                        <span className="text-muted-foreground">Temp:</span> {encounter.vitalSigns.temperature}
                        °C
                      </div>
                    )}
                    {encounter.vitalSigns.bloodPressureSystolic && (
                      <div>
                        <span className="text-muted-foreground">BP:</span> {encounter.vitalSigns.bloodPressureSystolic}
                        /{encounter.vitalSigns.bloodPressureDiastolic}
                      </div>
                    )}
                    {encounter.vitalSigns.heartRate && (
                      <div>
                        <span className="text-muted-foreground">HR:</span> {encounter.vitalSigns.heartRate} bpm
                      </div>
                    )}
                    {encounter.vitalSigns.oxygenSaturation && (
                      <div>
                        <span className="text-muted-foreground">SpO2:</span> {encounter.vitalSigns.oxygenSaturation}
                        %
                      </div>
                    )}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      <AddConsultationModal open={isAddModalOpen} onOpenChange={setIsAddModalOpen} />
    </div>
  );
}
