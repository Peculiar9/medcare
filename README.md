# MedRecord - Medical Record System

Modern, responsive medical record system built with React, TypeScript, and Vite. Designed for healthcare facilities to manage patient records, consultations, prescriptions, lab tests, appointments, and more.

## 🚀 Features

- **Patient Management**: Comprehensive patient records with demographics, allergies, and medical history
- **Clinical Workflows**: Consultations, prescriptions, lab orders, and referral management
- **Appointments & Queue**: Schedule and manage patient appointments with queue management
- **Lab Tests**: Request and track laboratory tests with results
- **Prescriptions**: Manage medications with pharmacy dispensing workflow
- **Analytics Dashboard**: Health trends, disease surveillance, and KPI tracking
- **Role-Based Access Control**: Admin, doctor, nurse, lab officer, pharmacist, receptionist roles
- **Responsive Design**: Mobile-first design that works on all devices
- **Offline Support**: Service worker and IndexedDB scaffolding for offline functionality

## 🛠️ Tech Stack

- **Frontend**: React 18 + TypeScript
- **Build Tool**: Vite
- **Styling**: TailwindCSS with custom design system
- **UI Components**: shadcn/ui components
- **State Management**: 
  - Zustand for UI state
  - React Query (TanStack Query) for server state
- **Routing**: React Router v6
- **Charts**: Recharts
- **Date Handling**: date-fns
- **Offline Storage**: IndexedDB (idb)
- **Font**: DM Sans (Google Fonts)

## 📦 Setup & Installation

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation Steps

```bash
# Clone the repository
git clone <repository-url>
cd medrecord

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

The app will be available at `http://localhost:8080`

## 🔐 Authentication

The app uses a mock authentication system for development. Use these credentials:

- **Email**: Any email from mock users (e.g., `doctor@medrecord.com`)
- **Password**: `password`

Available mock users:
- `doctor@medrecord.com` - Doctor role
- `nurse@medrecord.com` - Nurse role
- `lab@medrecord.com` - Lab Officer role
- `admin@medrecord.com` - Admin role

## 📁 Project Structure

```
src/
├── components/          # Reusable components
│   ├── layout/         # Layout components (TopNav, SideNav, MainLayout)
│   ├── ui/             # shadcn/ui components
│   ├── NavLink.tsx     # Custom NavLink component
│   ├── PatientCard.tsx # Patient card component
│   └── SearchBar.tsx   # Search bar component
├── hooks/              # Custom React hooks
├── lib/                # Utilities and API client
│   ├── api-client.ts   # Centralized API client with auth
│   ├── mock-data.ts    # Mock data for development
│   └── utils.ts        # Helper functions
├── pages/              # Page components
│   ├── Index.tsx       # Landing page
│   ├── SignIn.tsx      # Sign in page
│   ├── SignUp.tsx      # Sign up page
│   ├── Dashboard.tsx   # Main dashboard
│   ├── Patients.tsx    # Patient list
│   ├── PatientProfile.tsx # Patient details
│   ├── Consultations.tsx  # Consultations list
│   ├── Prescriptions.tsx  # Prescriptions management
│   ├── Lab.tsx         # Lab tests management
│   ├── Appointments.tsx   # Appointments & queue
│   ├── Referrals.tsx   # Referrals management
│   ├── Analytics.tsx   # Analytics dashboard
│   └── Admin.tsx       # Admin panel
├── store/              # Zustand stores
│   ├── auth-store.ts   # Authentication state
│   └── ui-store.ts     # UI state (sidebar, etc.)
├── types/              # TypeScript type definitions
│   └── models.ts       # Data models
├── App.tsx             # Main app component with routing
├── main.tsx            # App entry point
└── index.css           # Global styles and design system
```

## 🎨 Design System

The app uses a comprehensive design system defined in `src/index.css` and `tailwind.config.ts`:

### Colors
- **Primary**: Medical blue (`hsl(210, 95%, 45%)`) - Trust and professionalism
- **Secondary**: Teal (`hsl(180, 60%, 50%)`) - Health and vitality
- **Success**: Green for positive health indicators
- **Warning**: Amber for cautions
- **Destructive**: Red for alerts and allergies
- **Muted**: Light gray for secondary information

### Typography
- **Font**: DM Sans (Google Fonts)
- **Weights**: 400 (regular), 500 (medium), 600 (semibold), 700 (bold)

All colors use HSL values and support both light and dark modes.

## 🔌 API Integration

The app currently uses mock data but is structured for easy API integration:

1. **API Client** (`src/lib/api-client.ts`):
   - Centralized HTTP client
   - Automatic auth token injection
   - Centralized error handling

2. **Connecting to Real API**:
   ```typescript
   // Update the baseUrl in api-client.ts
   const apiClient = new ApiClient('https://your-api.com/api');
   
   // Use in components with React Query
   const { data } = useQuery({
     queryKey: ['patients'],
     queryFn: () => apiClient.get<Patient[]>('/patients')
   });
   ```

## 🔒 Role-Based Access Control (RBAC)

To implement RBAC:

1. **Check user role in components**:
   ```typescript
   const { user } = useAuthStore();
   
   if (user?.role === 'admin') {
     // Show admin features
   }
   ```

2. **Protect routes**:
   ```typescript
   // Add role checks to ProtectedRoute in App.tsx
   function ProtectedRoute({ children, allowedRoles }: Props) {
     const { user } = useAuthStore();
     
     if (!allowedRoles.includes(user?.role)) {
       return <Navigate to="/unauthorized" />;
     }
     
     return <>{children}</>;
   }
   ```

## 📱 Offline Support

Scaffold for offline functionality is in place:

1. **Service Worker**: Register in `main.tsx` for caching
2. **IndexedDB**: Use `idb` library to cache critical data
3. **Sync Queue**: Queue mutations when offline and sync when online

Example implementation:
```typescript
import { openDB } from 'idb';

// Open database
const db = await openDB('medrecord', 1, {
  upgrade(db) {
    db.createObjectStore('patients');
    db.createObjectStore('syncQueue');
  },
});

// Cache data
await db.put('patients', patientData, patientId);

// Queue mutations
await db.add('syncQueue', { 
  action: 'CREATE_PATIENT', 
  data: newPatient 
});
```

## 🧪 Testing

The project is set up for testing with Jest and React Testing Library:

```bash
# Run tests
npm test

# Run tests with coverage
npm test -- --coverage

# Run tests in watch mode
npm test -- --watch
```

Example test structure:
```typescript
import { render, screen } from '@testing-library/react';
import { TopNav } from '@/components/layout/TopNav';

test('renders navigation', () => {
  render(<TopNav />);
  expect(screen.getByText('MedRecord')).toBeInTheDocument();
});
```

## 🚢 Deployment

### Build for Production

```bash
npm run build
```

The build output will be in the `dist/` directory.


### Custom Domain

To connect a custom domain:
1. Navigate to Project > Settings > Domains
2. Click "Connect Domain"
3. Follow the DNS configuration steps

## 📝 Development Guidelines

### Adding New Pages

1. Create page component in `src/pages/`
2. Add route in `src/App.tsx`
3. Add navigation link in `src/components/layout/SideNav.tsx`

### Adding New Features

1. **Patient-related features**: Extend `Patient` interface in `types/models.ts`
2. **New data types**: Add interfaces to `types/models.ts`
3. **UI components**: Add to `src/components/`
4. **API endpoints**: Add methods to `api-client.ts`

### Styling Guidelines

- Use design system tokens from `index.css`
- Avoid hardcoded colors - use semantic tokens
- All colors must be HSL format
- Use Tailwind utility classes
- Create variants in shadcn components when needed

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support, please contact the development team or open an issue in the repository.

---

Built with ❤️ for healthcare professionals
