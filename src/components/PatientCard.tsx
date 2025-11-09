import { Patient } from '@/types/models';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { User, Phone, Mail, Calendar } from 'lucide-react';
import { format } from 'date-fns';

interface PatientCardProps {
  patient: Patient;
  onClick?: () => void;
}

export function PatientCard({ patient, onClick }: PatientCardProps) {
  const age = Math.floor(
    (new Date().getTime() - new Date(patient.dob).getTime()) / (365.25 * 24 * 60 * 60 * 1000)
  );

  return (
    <Card
      className="cursor-pointer transition-all hover:shadow-md"
      onClick={onClick}
    >
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
              <User className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-semibold">
                {patient.firstName} {patient.lastName}
              </h3>
              <p className="text-sm text-muted-foreground">
                {age} years • {patient.gender}
              </p>
            </div>
          </div>
          <Badge variant="secondary" className="capitalize">
            ID: {patient.id}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-2">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Calendar className="h-4 w-4" />
          <span>DOB: {format(new Date(patient.dob), 'MMM d, yyyy')}</span>
        </div>
        {patient.phone && (
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Phone className="h-4 w-4" />
            <span>{patient.phone}</span>
          </div>
        )}
        {patient.email && (
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Mail className="h-4 w-4" />
            <span>{patient.email}</span>
          </div>
        )}
        {patient.allergies && patient.allergies.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1">
            {patient.allergies.map((allergy) => (
              <Badge key={allergy} variant="destructive" className="text-xs">
                {allergy}
              </Badge>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
