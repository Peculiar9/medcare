import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { mockReferrals } from '@/lib/mock-data';
import { Plus, ArrowRightLeft } from 'lucide-react';
import { format } from 'date-fns';
import { AddReferralModal } from '@/components/modals/AddReferralModal';

export default function Referrals() {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Referrals</h1>
          <p className="text-muted-foreground">Manage patient referrals between facilities</p>
        </div>
        <Button onClick={() => setIsAddModalOpen(true)}>
          <Plus className="mr-2 h-4 w-4" />
          New Referral
        </Button>
      </div>

      <div className="space-y-4">
        {mockReferrals.map((referral) => (
          <Card key={referral.id}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary/10 text-secondary">
                    <ArrowRightLeft className="h-5 w-5" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">Patient Transfer</CardTitle>
                    <p className="text-sm text-muted-foreground">
                      {format(new Date(referral.createdDate), 'PPP')}
                    </p>
                  </div>
                </div>
                <Badge
                  variant={
                    referral.status === 'accepted'
                      ? 'default'
                      : referral.status === 'pending'
                      ? 'secondary'
                      : referral.status === 'rejected'
                      ? 'destructive'
                      : 'outline'
                  }
                >
                  {referral.status}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <p className="text-sm font-medium">From</p>
                  <p className="text-sm text-muted-foreground">{referral.fromFacility}</p>
                </div>
                <div>
                  <p className="text-sm font-medium">To</p>
                  <p className="text-sm text-muted-foreground">{referral.toFacility}</p>
                </div>
                <div className="md:col-span-2">
                  <p className="text-sm font-medium">Reason</p>
                  <p className="text-sm text-muted-foreground">{referral.reason}</p>
                </div>
                <div>
                  <p className="text-sm font-medium">Created by</p>
                  <p className="text-sm text-muted-foreground">{referral.createdBy}</p>
                </div>
                {referral.notes && (
                  <div className="md:col-span-2">
                    <p className="text-sm font-medium">Notes</p>
                    <p className="text-sm text-muted-foreground">{referral.notes}</p>
                  </div>
                )}
              </div>
              {referral.status === 'pending' && (
                <div className="mt-4 flex gap-2">
                  <Button size="sm">Accept Referral</Button>
                  <Button size="sm" variant="outline">
                    Reject
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      <AddReferralModal open={isAddModalOpen} onOpenChange={setIsAddModalOpen} />
    </div>
  );
}
