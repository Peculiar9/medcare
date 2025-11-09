import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useAuthStore } from '@/store/auth-store';
import { Activity, Shield, BarChart3, Users, CheckCircle, ArrowRight, Sparkles } from 'lucide-react';

export default function Index() {
  const navigate = useNavigate();
  const { user } = useAuthStore();

  useEffect(() => {
    if (user) {
      navigate('/dashboard');
    }
  }, [user, navigate]);

  const features = [
    {
      icon: Users,
      title: 'Patient Management',
      description: 'Comprehensive patient records with demographics, medical history, and care continuity',
    },
    {
      icon: Activity,
      title: 'Clinical Workflows',
      description: 'Streamlined consultations, prescriptions, lab orders, and referral management',
    },
    {
      icon: Shield,
      title: 'Secure & Compliant',
      description: 'HIPAA-compliant data security with role-based access control',
    },
    {
      icon: BarChart3,
      title: 'Analytics & Insights',
      description: 'Real-time health trends, disease surveillance, and performance metrics',
    },
  ];

  const benefits = [
    'Reduce administrative overhead by 40%',
    'Improve patient care coordination',
    'Real-time access to medical records',
    'Automated compliance reporting',
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-muted/20">
      {/* Hero Section */}
      <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-primary/80 text-primary-foreground shadow-lg">
              <span className="text-xl font-bold">M</span>
            </div>
            <span className="text-xl font-semibold bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text">
              MedRecord
            </span>
          </div>
          <div className="flex gap-2">
            <Button variant="ghost" onClick={() => navigate('/signin')} className="hidden sm:inline-flex">
              Sign In
            </Button>
            <Button onClick={() => navigate('/signup')} className="shadow-lg">
              Get Started
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4">
        {/* Hero */}
        <section className="flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center py-20 text-center">
          <div className="max-w-4xl space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">
            <div className="inline-flex items-center gap-2 rounded-full border bg-muted/50 px-4 py-1.5 text-sm backdrop-blur">
              <span className="font-medium">Trusted by 500+ healthcare facilities</span>
            </div>
            
            <h1 className="text-5xl font-bold leading-tight tracking-tight md:text-7xl bg-gradient-to-br from-foreground via-foreground to-foreground/70 bg-clip-text text-transparent">
              Modern Medical Record System
            </h1>
            
            <p className="text-xl text-muted-foreground md:text-2xl max-w-2xl mx-auto leading-relaxed">
              Streamline healthcare delivery with our comprehensive electronic medical record
              platform. Designed for clinics and healthcare facilities.
            </p>
            
            <div className="flex flex-col gap-4 sm:flex-row sm:justify-center pt-4">
              <Button size="lg" onClick={() => navigate('/signup')} className="text-base shadow-lg hover:shadow-xl transition-all">
                Start Free Trial
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button size="lg" variant="outline" onClick={() => navigate('/signin')} className="text-base">
                View Demo
              </Button>
            </div>

            {/* Trust indicators */}
            <div className="pt-8 flex flex-wrap justify-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-primary" />
                <span>No credit card required</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-primary" />
                <span>14-day free trial</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-primary" />
                <span>Cancel anytime</span>
              </div>
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-20 border-t">
          <div className="grid gap-12 md:grid-cols-2 items-center">
            <div className="space-y-6">
              <h2 className="text-4xl font-bold tracking-tight">
                Why Healthcare Professionals Choose MedRecord
              </h2>
              <p className="text-lg text-muted-foreground">
                Built by healthcare professionals, for healthcare professionals. Our platform
                combines ease of use with powerful features.
              </p>
              <ul className="space-y-4">
                {benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-3">
                    <CheckCircle className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-lg">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-2xl blur-5xl" />
              <Card className="relative border-2 shadow-4xl">
                <CardContent className="p-8">
                  <div className="space-y-6">
                    <div className="flex items-center gap-4">
                      <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                        <Activity className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <div className="font-semibold">Active Patients</div>
                        <div className="text-2xl font-bold">2,847</div>
                      </div>
                    </div>
                    <div className="h-px bg-border" />
                    <div className="flex items-center gap-4">
                      <div className="h-12 w-12 rounded-full bg-secondary/10 flex items-center justify-center">
                        <BarChart3 className="h-6 w-6 text-secondary" />
                      </div>
                      <div>
                        <div className="font-semibold">Consultations Today</div>
                        <div className="text-2xl font-bold">156</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="py-20">
          <div className="mb-16 text-center space-y-4">
            <h2 className="text-4xl font-bold tracking-tight">Everything You Need</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Comprehensive tools for modern healthcare management, all in one integrated platform
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, index) => (
              <Card 
                key={feature.title} 
                className="group relative overflow-hidden border-2 transition-all hover:shadow-xl hover:border-primary/50 hover:-translate-y-1"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <CardContent className="relative p-6 space-y-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-primary/10 to-primary/5 text-primary group-hover:scale-110 transition-transform">
                    <feature.icon className="h-7 w-7" />
                  </div>
                  <h3 className="text-lg font-semibold">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20">
          <Card className="relative overflow-hidden border-2 border-primary/20 bg-gradient-to-br from-primary/10 via-primary/5 to-secondary/10 shadow-2xl">
            <div className="absolute inset-0 bg-grid-white/10 [mask-image:radial-gradient(white,transparent_85%)]" />
            <CardContent className="relative p-12 md:p-16 text-center space-y-6">
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
                Ready to Transform Your Practice?
              </h2>
              <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
                Join healthcare facilities using MedRecord to improve patient care and streamline operations
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                <Button size="lg" onClick={() => navigate('/signup')} className="text-base shadow-lg">
                  Start Free Trial
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
                <Button size="lg" variant="outline" onClick={() => navigate('/signin')} className="text-base">
                  Schedule a Demo
                </Button>
              </div>
            </CardContent>
          </Card>
        </section>
      </main>

      <footer className="border-t bg-muted/30 py-12 mt-20">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-primary/80 text-primary-foreground">
                <span className="text-sm font-bold">M</span>
              </div>
              <span className="font-semibold">MedRecord</span>
            </div>
            <p className="text-sm text-muted-foreground">
              &copy; 2025 MedRecord. Modern Medical Record System. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
