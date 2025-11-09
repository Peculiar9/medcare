/**
 * Component Showcase Page
 * 
 * Demonstrates all design system components with various states and variants.
 * Useful for development, testing, and as a living style guide.
 */

import { Container } from '@/components/primitives/Container';
import { Grid } from '@/components/primitives/Grid';
import { Stack } from '@/components/primitives/Stack';
import { Button } from '@/components/ui/button';
import { FormInput } from '@/components/FormInput';
import { FormSelect } from '@/components/FormSelect';
import { Avatar } from '@/components/Avatar';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Timeline } from '@/components/Timeline';
import { DataTable, Column } from '@/components/DataTable';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useState } from 'react';
import { Activity, FileText, TestTube } from 'lucide-react';

export default function ComponentShowcase() {
  const [inputValue, setInputValue] = useState('');
  const [selectValue, setSelectValue] = useState('');
  const [inputError, setInputError] = useState('');

  const sampleData = [
    { id: '1', name: 'John Doe', date: '2024-11-09', status: 'Active' },
    { id: '2', name: 'Jane Smith', date: '2024-11-08', status: 'Completed' },
    { id: '3', name: 'Bob Johnson', date: '2024-11-07', status: 'Pending' },
  ];

  const columns: Column[] = [
    { key: 'name', label: 'Name', sortable: true },
    { key: 'date', label: 'Date', sortable: true },
    { 
      key: 'status', 
      label: 'Status',
      render: (value) => <Badge>{value}</Badge>
    },
  ];

  return (
    <Container size="xl" className="py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Component Showcase</h1>
        <p className="text-muted-foreground">
          Design system components with accessibility features
        </p>
      </div>

      <Tabs defaultValue="buttons" className="space-y-6">
        <TabsList>
          <TabsTrigger value="buttons">Buttons</TabsTrigger>
          <TabsTrigger value="forms">Forms</TabsTrigger>
          <TabsTrigger value="data">Data Display</TabsTrigger>
          <TabsTrigger value="layout">Layout</TabsTrigger>
        </TabsList>

        {/* Buttons Tab */}
        <TabsContent value="buttons" className="space-y-8">
          <Card>
            <CardHeader>
              <CardTitle>Button Variants</CardTitle>
            </CardHeader>
            <CardContent>
              <Stack direction="horizontal" spacing={2} className="flex-wrap">
                <Button variant="default">Primary Button</Button>
                <Button variant="secondary">Secondary Button</Button>
                <Button variant="outline">Outline Button</Button>
                <Button variant="ghost">Ghost Button</Button>
                <Button variant="destructive">Destructive Button</Button>
              </Stack>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Button Sizes</CardTitle>
            </CardHeader>
            <CardContent>
              <Stack direction="horizontal" spacing={2} align="center">
                <Button size="sm">Small</Button>
                <Button size="default">Default</Button>
                <Button size="lg">Large</Button>
              </Stack>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Button States</CardTitle>
            </CardHeader>
            <CardContent>
              <Stack direction="horizontal" spacing={2}>
                <Button>Normal</Button>
                <Button disabled>Disabled</Button>
              </Stack>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Icon Buttons</CardTitle>
            </CardHeader>
            <CardContent>
              <Stack direction="horizontal" spacing={2}>
                <Button size="icon" aria-label="Activity">
                  <Activity className="h-4 w-4" />
                </Button>
                <Button size="icon" variant="outline" aria-label="File">
                  <FileText className="h-4 w-4" />
                </Button>
                <Button size="icon" variant="ghost" aria-label="Test">
                  <TestTube className="h-4 w-4" />
                </Button>
              </Stack>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Forms Tab */}
        <TabsContent value="forms" className="space-y-8">
          <Card>
            <CardHeader>
              <CardTitle>Form Inputs</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <FormInput
                id="normal-input"
                label="Normal Input"
                placeholder="Enter text..."
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                helperText="This is helper text"
              />

              <FormInput
                id="required-input"
                label="Required Input"
                placeholder="Required field"
                required
              />

              <FormInput
                id="error-input"
                label="Input with Error"
                placeholder="Invalid input"
                value={inputError}
                onChange={(e) => setInputError(e.target.value)}
                error="This field has an error"
              />

              <FormInput
                id="disabled-input"
                label="Disabled Input"
                placeholder="Cannot edit"
                disabled
              />

              <FormSelect
                id="select-demo"
                label="Select Dropdown"
                value={selectValue}
                onChange={(e) => setSelectValue(e.target.value)}
                options={[
                  { value: 'option1', label: 'Option 1' },
                  { value: 'option2', label: 'Option 2' },
                  { value: 'option3', label: 'Option 3' },
                ]}
                helperText="Choose an option from the dropdown"
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Badges</CardTitle>
            </CardHeader>
            <CardContent>
              <Stack direction="horizontal" spacing={2} className="flex-wrap">
                <Badge variant="default">Default</Badge>
                <Badge variant="secondary">Secondary</Badge>
                <Badge variant="outline">Outline</Badge>
                <Badge variant="destructive">Destructive</Badge>
              </Stack>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Avatars</CardTitle>
            </CardHeader>
            <CardContent>
              <Stack direction="horizontal" spacing={4} align="center">
                <Avatar name="Dr. Sarah Williams" size="xs" variant="primary" />
                <Avatar name="Dr. Sarah Williams" size="sm" variant="secondary" />
                <Avatar name="Dr. Sarah Williams" size="md" variant="success" />
                <Avatar name="Dr. Sarah Williams" size="lg" variant="neutral" />
                <Avatar name="Dr. Sarah Williams" size="xl" variant="primary" />
              </Stack>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Data Display Tab */}
        <TabsContent value="data" className="space-y-8">
          <Card>
            <CardHeader>
              <CardTitle>Timeline Component</CardTitle>
            </CardHeader>
            <CardContent>
              <Timeline>
                <Timeline.Item
                  title="Consultation completed"
                  description="Annual checkup with comprehensive examination"
                  actor="Dr. Sarah Williams"
                  timestamp="2024-11-09T10:30:00Z"
                  variant="success"
                  icon={<Activity className="h-4 w-4" />}
                />
                <Timeline.Item
                  title="Lab test requested"
                  description="Complete Blood Count (CBC)"
                  actor="Dr. Sarah Williams"
                  timestamp="2024-11-09T10:15:00Z"
                  variant="primary"
                  expandable
                >
                  <div className="space-y-2 text-sm">
                    <p><strong>Test Type:</strong> Hematology</p>
                    <p><strong>Priority:</strong> Normal</p>
                    <p><strong>Notes:</strong> Routine annual screening</p>
                  </div>
                </Timeline.Item>
                <Timeline.Item
                  title="Prescription issued"
                  description="Amoxicillin 500mg"
                  actor="Dr. Sarah Williams"
                  timestamp="2024-11-09T10:00:00Z"
                  variant="default"
                />
              </Timeline>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Data Table Component</CardTitle>
            </CardHeader>
            <CardContent>
              <DataTable
                columns={columns}
                data={sampleData}
                sortBy="name"
                sortDirection="asc"
                onSort={(key, direction) => console.log(`Sort by ${key} ${direction}`)}
              />
            </CardContent>
          </Card>
        </TabsContent>

        {/* Layout Tab */}
        <TabsContent value="layout" className="space-y-8">
          <Card>
            <CardHeader>
              <CardTitle>Grid Layout</CardTitle>
            </CardHeader>
            <CardContent>
              <Grid cols={{ sm: 1, md: 2, lg: 3 }} gap={4}>
                <div className="rounded-lg border bg-muted p-4 text-center">
                  Item 1
                </div>
                <div className="rounded-lg border bg-muted p-4 text-center">
                  Item 2
                </div>
                <div className="rounded-lg border bg-muted p-4 text-center">
                  Item 3
                </div>
                <div className="rounded-lg border bg-muted p-4 text-center">
                  Item 4
                </div>
                <div className="rounded-lg border bg-muted p-4 text-center">
                  Item 5
                </div>
                <div className="rounded-lg border bg-muted p-4 text-center">
                  Item 6
                </div>
              </Grid>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Stack Layout (Vertical)</CardTitle>
            </CardHeader>
            <CardContent>
              <Stack direction="vertical" spacing={3}>
                <div className="rounded-lg border bg-muted p-4">Item 1</div>
                <div className="rounded-lg border bg-muted p-4">Item 2</div>
                <div className="rounded-lg border bg-muted p-4">Item 3</div>
              </Stack>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Stack Layout (Horizontal)</CardTitle>
            </CardHeader>
            <CardContent>
              <Stack direction="horizontal" spacing={3}>
                <div className="rounded-lg border bg-muted p-4 flex-1">Item 1</div>
                <div className="rounded-lg border bg-muted p-4 flex-1">Item 2</div>
                <div className="rounded-lg border bg-muted p-4 flex-1">Item 3</div>
              </Stack>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </Container>
  );
}
