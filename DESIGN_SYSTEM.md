# Design System - MedRecord

Complete design system documentation including tokens, components, and usage guidelines.

## Design Tokens

All design tokens are defined in `src/lib/design-tokens.ts` and can be imported for programmatic use:

```typescript
import { colors, spacing, typography } from '@/lib/design-tokens';
```

### Color Palette

#### Primary Colors
```css
Primary Blue: hsl(210, 95%, 45%) /* #0A73D0 */
- Used for: Primary buttons, links, key actions
- Represents: Trust, professionalism, medical authority

Secondary Teal: hsl(180, 60%, 50%) /* #33CCCC */
- Used for: Secondary actions, accents
- Represents: Health, vitality, healing
```

#### Semantic Colors
```css
Success: hsl(142, 71%, 45%) /* #2ECC71 */
- Used for: Success messages, completed states

Warning: hsl(38, 92%, 50%) /* #F39C12 */
- Used for: Warning messages, caution states

Error: hsl(0, 72%, 51%) /* #E74C3C */
- Used for: Error messages, destructive actions, allergies
```

#### Neutral Colors
```css
Neutral Scale: hsl(210, 20%, X%)
- 50-900: From lightest to darkest
- Used for: Backgrounds, borders, text hierarchy
```

### Typography

**Font Family**: DM Sans
- Fallback: `-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`
- Weights: 400 (regular), 500 (medium), 600 (semibold), 700 (bold)

**Type Scale**:
```
xs:   12px / 16px line-height
sm:   14px / 20px line-height
base: 16px / 24px line-height
lg:   18px / 28px line-height
xl:   20px / 28px line-height
2xl:  24px / 32px line-height
3xl:  30px / 36px line-height
4xl:  36px / 40px line-height
5xl:  48px / 48px line-height
```

### Spacing Scale

Base unit: 4px

```
0:    0px
1:    4px
2:    8px
3:    12px
4:    16px
5:    20px
6:    24px
8:    32px
10:   40px
12:   48px
16:   64px
20:   80px
24:   96px
32:   128px
```

### Border Radius

```
sm:      2px   - Small elements, badges
default: 8px   - Buttons, inputs, cards
md:      6px   - Medium elements
lg:      12px  - Large cards
xl:      16px  - Modals
2xl:     24px  - Hero sections
full:    9999px - Pills, avatars
```

### Shadows (Elevation)

```
xs:      Subtle shadow for hover states
sm:      Light shadow for cards
default: Standard shadow for elevated elements
md:      Medium shadow for dropdowns
lg:      Large shadow for modals
xl:      Extra large shadow for major overlays
```

### Z-Index Scale

```
base:         0    - Default layer
dropdown:     1000 - Dropdown menus
sticky:       1020 - Sticky headers
fixed:        1030 - Fixed elements
modalBackdrop:1040 - Modal backgrounds
modal:        1050 - Modal content
popover:      1060 - Popovers, tooltips
tooltip:      1070 - Tooltips (highest)
```

---

## Component Library

### Layout Primitives

#### Container
Provides consistent max-width and padding.

```tsx
import { Container } from '@/components/primitives/Container';

<Container size="lg">
  <h1>Page Content</h1>
</Container>
```

**Sizes**: `sm` (768px), `md` (1024px), `lg` (1280px), `xl` (1536px), `full`

#### Grid
Responsive grid layout.

```tsx
import { Grid } from '@/components/primitives/Grid';

<Grid cols={{ sm: 1, md: 2, lg: 3 }} gap={6}>
  <Card>Item 1</Card>
  <Card>Item 2</Card>
  <Card>Item 3</Card>
</Grid>
```

#### Stack
Vertical or horizontal stacking with spacing.

```tsx
import { Stack } from '@/components/primitives/Stack';

<Stack direction="vertical" spacing={4}>
  <Button>Action 1</Button>
  <Button>Action 2</Button>
</Stack>
```

### Core Components

#### Button

**Variants**:
- `default`: Primary blue button
- `secondary`: Secondary teal button
- `outline`: Outlined button
- `ghost`: Transparent button
- `destructive`: Red button for dangerous actions

**Sizes**: `sm`, `default`, `lg`

```tsx
import { Button } from '@/components/ui/button';

<Button variant="default" size="lg">
  Save Changes
</Button>

<Button variant="destructive">
  Delete Record
</Button>
```

#### FormInput

Accessible input with label, error, and helper text.

```tsx
import { FormInput } from '@/components/FormInput';

<FormInput
  id="email"
  label="Email Address"
  type="email"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
  helperText="We'll never share your email"
  error={errors.email}
  required
/>
```

#### FormSelect

Accessible select dropdown.

```tsx
import { FormSelect } from '@/components/FormSelect';

<FormSelect
  id="role"
  label="User Role"
  value={role}
  onChange={(e) => setRole(e.target.value)}
  options={[
    { value: 'doctor', label: 'Doctor' },
    { value: 'nurse', label: 'Nurse' }
  ]}
  required
/>
```

#### Avatar

User avatar with fallback to initials.

```tsx
import { Avatar } from '@/components/Avatar';

<Avatar 
  name="Dr. Sarah Williams"
  src="/avatar.jpg"
  size="md"
  variant="primary"
/>
```

**Sizes**: `xs`, `sm`, `md`, `lg`, `xl`
**Variants**: `primary`, `secondary`, `success`, `neutral`

#### Badge

Status indicators and role pills.

```tsx
import { Badge } from '@/components/ui/badge';

<Badge variant="default">Active</Badge>
<Badge variant="destructive">Allergy: Penicillin</Badge>
<Badge variant="secondary">Doctor</Badge>
```

#### Card

Container for grouped content.

```tsx
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';

<Card>
  <CardHeader>
    <CardTitle>Patient Information</CardTitle>
  </CardHeader>
  <CardContent>
    <p>Details here...</p>
  </CardContent>
</Card>
```

#### Timeline

Display chronological events.

```tsx
import { Timeline } from '@/components/Timeline';

<Timeline>
  <Timeline.Item
    title="Consultation completed"
    description="Annual checkup with vital signs"
    actor="Dr. Sarah Williams"
    timestamp="2024-11-09T10:30:00Z"
    variant="success"
  />
  <Timeline.Item
    title="Lab test requested"
    actor="Dr. Sarah Williams"
    timestamp="2024-11-09T10:15:00Z"
    expandable
  >
    <p>Additional details...</p>
  </Timeline.Item>
</Timeline>
```

**Variants**: `default`, `primary`, `secondary`, `success`, `warning`, `error`

#### DataTable

Sortable, paginated data table.

```tsx
import { DataTable } from '@/components/DataTable';

<DataTable
  columns={[
    { key: 'name', label: 'Name', sortable: true },
    { key: 'date', label: 'Date', sortable: true },
    { 
      key: 'status', 
      label: 'Status',
      render: (value) => <Badge>{value}</Badge>
    }
  ]}
  data={patients}
  onSort={(key, direction) => handleSort(key, direction)}
  pagination={{
    currentPage: 1,
    totalPages: 10,
    pageSize: 20,
    totalItems: 200,
    onPageChange: (page) => setPage(page)
  }}
/>
```

---

## Usage Guidelines

### Color Usage

**Primary Blue**: Use for main actions, navigation, and key information
- Primary buttons
- Active navigation items
- Important links
- Focus indicators

**Secondary Teal**: Use for secondary actions and accents
- Secondary buttons
- Decorative elements
- Supporting information

**Success Green**: Indicate successful operations
- Success messages
- Completed tasks
- Positive health indicators

**Warning Amber**: Draw attention to important information
- Warning messages
- Pending actions
- Caution states

**Error Red**: Alert users to problems
- Error messages
- Destructive actions
- Allergies and critical alerts

**Neutral Grays**: Structure and hierarchy
- Text (primary, secondary, disabled)
- Backgrounds
- Borders and dividers

### Typography Hierarchy

```
Display:  text-5xl font-bold     - Hero headings
H1:       text-4xl font-bold     - Page titles
H2:       text-3xl font-semibold - Section headings
H3:       text-2xl font-semibold - Subsection headings
H4:       text-xl font-semibold  - Card headings
Body:     text-base font-normal  - Body text
Small:    text-sm font-normal    - Secondary text
Tiny:     text-xs font-normal    - Helper text, labels
```

### Spacing

Use consistent spacing from the spacing scale:

```tsx
// Gap between elements in a stack
<div className="space-y-4">

// Padding inside a card
<div className="p-6">

// Margin around sections
<section className="my-12">
```

### Responsive Design

Use Tailwind's responsive prefixes:

```tsx
// Mobile first approach
<div className="text-sm md:text-base lg:text-lg">
  Responsive text
</div>

// Hide on mobile, show on desktop
<div className="hidden lg:block">
  Desktop only content
</div>
```

### Accessibility

Always follow accessibility best practices:

1. **Use semantic HTML**: `<button>`, `<nav>`, `<main>`, etc.
2. **Provide labels**: Link labels to inputs via `htmlFor`
3. **Include alt text**: For all meaningful images
4. **Ensure keyboard navigation**: All interactive elements must be keyboard accessible
5. **Maintain color contrast**: Follow WCAG AA standards
6. **Add ARIA when needed**: For complex interactions

---

## Figma/Sketch Design Spec

### Design File Structure

```
📁 MedRecord Design System
  📁 Foundations
    - Colors
    - Typography
    - Spacing
    - Shadows
    - Border Radius
  📁 Components
    - Buttons
    - Forms
    - Cards
    - Navigation
    - Data Display
    - Feedback
  📁 Patterns
    - Patient Profile
    - Encounter Timeline
    - Dashboard Widgets
    - Data Tables
  📁 Templates
    - Dashboard
    - Patient List
    - Patient Detail
    - Forms
```

### Export Settings

**Colors**: Export as HSL values
**Spacing**: Use 4px base grid
**Typography**: Include line-height and letter-spacing
**Components**: Export with all variants and states
**Icons**: Export as SVG, 24x24px base size

### Design Tokens Export

For Figma users, create design tokens:

```json
{
  "color": {
    "primary": {
      "value": "hsl(210, 95%, 45%)",
      "type": "color"
    }
  },
  "spacing": {
    "4": {
      "value": "16px",
      "type": "dimension"
    }
  }
}
```

---

## Component Checklist

When creating new components:

- [ ] Follows design token system
- [ ] Includes all necessary variants
- [ ] Has proper TypeScript types
- [ ] Implements accessibility features
- [ ] Includes keyboard interactions
- [ ] Has clear focus indicators
- [ ] Works on all screen sizes
- [ ] Includes documentation/stories
- [ ] Has proper ARIA attributes
- [ ] Meets color contrast requirements

---

## Resources

- **Design Tokens**: `src/lib/design-tokens.ts`
- **Component Library**: `src/components/`
- **Accessibility Guide**: `ACCESSIBILITY.md`
- **Figma File**: [Link to design file]

---

**Maintained by**: Design Team
**Last Updated**: November 2024
