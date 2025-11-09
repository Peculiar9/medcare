import { useParams } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Timeline } from '@/components/Timeline';
import {
  mockPatients,
  mockEncounters,
  mockPrescriptions,
  mockLabTests,
} from '@/lib/mock-data';
import { User, Phone, Mail, MapPin, Calendar, Plus } from 'lucide-react';
import { format } from 'date-fns';

export default function PatientProfile() {
  const { id } = useParams();
  const patient = mockPatients.find((p) => p.id === id);

  if (!patient) {
    return (
      <div className="flex h-full items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold">Patient not found</h2>
          <p className="text-muted-foreground">The patient you're looking for doesn't exist</p>
        </div>
      </div>
    );
  }

  const patientEncounters = mockEncounters.filter((e) => e.patientId === id);
  const patientPrescriptions = mockPrescriptions.filter((p) => p.patientId === id);
  const patientLabTests = mockLabTests.filter((t) => t.patientId === id);

  const age = Math.floor(
    (new Date().getTime() - new Date(patient.dob).getTime()) / (365.25 * 24 * 60 * 60 * 1000)
  );

  return (
    <div className="space-y-6">
      {/* Patient Header */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
            <div className="flex gap-4">
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/10 text-primary">
                <User className="h-10 w-10" />
              </div>
              <div className="space-y-2">
                <div>
                  <h1 className="text-2xl font-bold">
                    {patient.firstName} {patient.lastName}
                  </h1>
                  <p className="text-muted-foreground">
                    {age} years • {patient.gender} • Patient ID: {patient.id}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {patient.allergies?.map((allergy) => (
                    <Badge key={allergy} variant="destructive">
                      Allergy: {allergy}
                    </Badge>
                  ))}
                  {patient.chronicConditions?.map((condition) => (
                    <Badge key={condition} variant="secondary">
                      {condition}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
            <div className="flex gap-2">
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                New Consultation
              </Button>
              <Button variant="outline">Edit Patient</Button>
            </div>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            <div className="flex items-center gap-2 text-sm">
              <Calendar className="h-4 w-4 text-muted-foreground" />
              <span className="text-muted-foreground">DOB:</span>
              <span className="font-medium">{format(new Date(patient.dob), 'MMM d, yyyy')}</span>
            </div>
            {patient.phone && (
              <div className="flex items-center gap-2 text-sm">
                <Phone className="h-4 w-4 text-muted-foreground" />
                <span className="text-muted-foreground">Phone:</span>
                <span className="font-medium">{patient.phone}</span>
              </div>
            )}
            {patient.email && (
              <div className="flex items-center gap-2 text-sm">
                <Mail className="h-4 w-4 text-muted-foreground" />
                <span className="text-muted-foreground">Email:</span>
                <span className="font-medium">{patient.email}</span>
              </div>
            )}
            {patient.address && (
              <div className="flex items-center gap-2 text-sm md:col-span-3">
                <MapPin className="h-4 w-4 text-muted-foreground" />
                <span className="text-muted-foreground">Address:</span>
                <span className="font-medium">{patient.address}</span>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Patient Details Tabs */}
      <Tabs defaultValue="encounters" className="space-y-4">
        <TabsList>
          <TabsTrigger value="encounters">Encounters</TabsTrigger>
          <TabsTrigger value="prescriptions">Prescriptions</TabsTrigger>
          <TabsTrigger value="lab-results">Lab Results</TabsTrigger>
          <TabsTrigger value="immunizations">Immunizations</TabsTrigger>
        </TabsList>

        <TabsContent value="encounters" className="space-y-4">
          {patientEncounters.length > 0 ? (
            <Timeline>
              {patientEncounters.map((encounter) => (
                <Timeline.Item
                  key={encounter.id}
                  title={encounter.chiefComplaint}
                  description={encounter.diagnosis}
                  actor={encounter.providerName}
                  timestamp={encounter.date}
                  variant={encounter.status === 'completed' ? 'success' : 'default'}
                  expandable
                >
                  <div className="space-y-3">
                    {encounter.notes && (
                      <div>
                        <p className="text-sm font-medium">Notes</p>
                        <p className="text-sm text-muted-foreground">{encounter.notes}</p>
                      </div>
                    )}
                    {encounter.vitalSigns && (
                      <div>
                        <p className="text-sm font-medium">Vital Signs</p>
                        <div className="mt-1 grid grid-cols-2 gap-2 text-sm md:grid-cols-4">
                          {encounter.vitalSigns.temperature && (
                            <div>
                              <span className="text-muted-foreground">Temp:</span>{' '}
                              {encounter.vitalSigns.temperature}°C
                            </div>
                          )}
                          {encounter.vitalSigns.bloodPressureSystolic && (
                            <div>
                              <span className="text-muted-foreground">BP:</span>{' '}
                              {encounter.vitalSigns.bloodPressureSystolic}/
                              {encounter.vitalSigns.bloodPressureDiastolic}
                            </div>
                          )}
                          {encounter.vitalSigns.heartRate && (
                            <div>
                              <span className="text-muted-foreground">HR:</span>{' '}
                              {encounter.vitalSigns.heartRate} bpm
                            </div>
                          )}
                          {encounter.vitalSigns.oxygenSaturation && (
                            <div>
                              <span className="text-muted-foreground">SpO2:</span>{' '}
                              {encounter.vitalSigns.oxygenSaturation}%
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                </Timeline.Item>
              ))}
            </Timeline>
          ) : (
            <Card>
              <CardContent className="flex h-32 items-center justify-center text-muted-foreground">
                No encounters recorded
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="prescriptions" className="space-y-4">
          {patientPrescriptions.length > 0 ? (
            patientPrescriptions.map((prescription) => (
              <Card key={prescription.id}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle>{prescription.medication}</CardTitle>
                      <p className="text-sm text-muted-foreground">
                        {prescription.dosage} • {prescription.frequency}
                      </p>
                    </div>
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
                  </div>
                </CardHeader>
                <CardContent className="space-y-2">
                  <div>
                    <span className="text-sm font-medium">Duration:</span>{' '}
                    <span className="text-sm text-muted-foreground">{prescription.duration}</span>
                  </div>
                  {prescription.instructions && (
                    <div>
                      <span className="text-sm font-medium">Instructions:</span>{' '}
                      <span className="text-sm text-muted-foreground">{prescription.instructions}</span>
                    </div>
                  )}
                  <div>
                    <span className="text-sm font-medium">Prescribed by:</span>{' '}
                    <span className="text-sm text-muted-foreground">{prescription.prescribedBy}</span>
                  </div>
                  <div>
                    <span className="text-sm font-medium">Date:</span>{' '}
                    <span className="text-sm text-muted-foreground">
                      {format(new Date(prescription.prescribedDate), 'PPP')}
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))
          ) : (
            <Card>
              <CardContent className="flex h-32 items-center justify-center text-muted-foreground">
                No prescriptions recorded
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="lab-results" className="space-y-4">
          {patientLabTests.length > 0 ? (
            patientLabTests.map((test) => (
              <Card key={test.id}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle>{test.testName}</CardTitle>
                      <p className="text-sm text-muted-foreground">{test.testType}</p>
                    </div>
                    <Badge
                      variant={
                        test.status === 'completed'
                          ? 'default'
                          : test.status === 'pending'
                          ? 'secondary'
                          : 'outline'
                      }
                    >
                      {test.status}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-2">
                  <div>
                    <span className="text-sm font-medium">Requested by:</span>{' '}
                    <span className="text-sm text-muted-foreground">{test.requestedBy}</span>
                  </div>
                  <div>
                    <span className="text-sm font-medium">Requested:</span>{' '}
                    <span className="text-sm text-muted-foreground">
                      {format(new Date(test.requestedDate), 'PPP')}
                    </span>
                  </div>
                  {test.completedDate && (
                    <div>
                      <span className="text-sm font-medium">Completed:</span>{' '}
                      <span className="text-sm text-muted-foreground">
                        {format(new Date(test.completedDate), 'PPP')}
                      </span>
                    </div>
                  )}
                  {test.results && (
                    <div>
                      <span className="text-sm font-medium">Results:</span>{' '}
                      <span className="text-sm text-muted-foreground">{test.results}</span>
                    </div>
                  )}
                  {test.normalRange && (
                    <div>
                      <span className="text-sm font-medium">Normal Range:</span>{' '}
                      <span className="text-sm text-muted-foreground">{test.normalRange}</span>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))
          ) : (
            <Card>
              <CardContent className="flex h-32 items-center justify-center text-muted-foreground">
                No lab tests recorded
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="immunizations">
          <Card>
            <CardContent className="flex h-32 items-center justify-center text-muted-foreground">
              No immunization records available
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
