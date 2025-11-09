import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { mockLabTests } from '@/lib/mock-data';
import { Upload, TestTube } from 'lucide-react';
import { format } from 'date-fns';

export default function Lab() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Lab Tests</h1>
          <p className="text-muted-foreground">Manage laboratory tests and results</p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="secondary" className="text-base">
            <TestTube className="mr-2 h-4 w-4" />
            {mockLabTests.filter((t) => t.status === 'pending').length} Pending
          </Badge>
        </div>
      </div>

      <div className="space-y-4">
        {mockLabTests.map((test) => (
          <Card key={test.id}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle>{test.testName}</CardTitle>
                  <p className="text-sm text-muted-foreground">{test.testType}</p>
                </div>
                <div className="flex items-center gap-2">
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
                  {test.status === 'pending' && (
                    <Button size="sm" variant="outline">
                      <Upload className="mr-2 h-4 w-4" />
                      Upload Results
                    </Button>
                  )}
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                <div>
                  <p className="text-sm font-medium">Requested by</p>
                  <p className="text-sm text-muted-foreground">{test.requestedBy}</p>
                </div>
                <div>
                  <p className="text-sm font-medium">Requested</p>
                  <p className="text-sm text-muted-foreground">
                    {format(new Date(test.requestedDate), 'PPP')}
                  </p>
                </div>
                {test.completedDate && (
                  <div>
                    <p className="text-sm font-medium">Completed</p>
                    <p className="text-sm text-muted-foreground">
                      {format(new Date(test.completedDate), 'PPP')}
                    </p>
                  </div>
                )}
                {test.results && (
                  <div className="md:col-span-2">
                    <p className="text-sm font-medium">Results</p>
                    <p className="text-sm text-muted-foreground">{test.results}</p>
                  </div>
                )}
                {test.normalRange && (
                  <div>
                    <p className="text-sm font-medium">Normal Range</p>
                    <p className="text-sm text-muted-foreground">{test.normalRange}</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
