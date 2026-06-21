import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, Users, Zap } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-12 space-y-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold gradient-text">About CGPA Master</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Empowering students to take control of their academic journey
          </p>
        </div>

        <div className="space-y-12">
          <Card className="glass">
            <CardHeader>
              <CardTitle className="text-2xl">Our Mission</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-muted-foreground">
              <p>
                CGPA Master was created with a single mission: to help college students understand, calculate, and improve their academic
                performance. We believe that with the right tools and insights, every student can achieve their academic goals.
              </p>
              <p>
                Our platform provides comprehensive, easy-to-use calculators that simplify complex GPA calculations and help students make
                informed decisions about their academic path.
              </p>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="glass">
              <CardHeader>
                <Zap className="w-8 h-8 text-primary mb-2" />
                <CardTitle>Lightning Fast</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                Get instant results with our optimized calculations. No waiting, no complexity.
              </CardContent>
            </Card>

            <Card className="glass">
              <CardHeader>
                <CheckCircle className="w-8 h-8 text-primary mb-2" />
                <CardTitle>100% Accurate</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                Our calculations follow standard academic grading systems. Trust our results completely.
              </CardContent>
            </Card>

            <Card className="glass">
              <CardHeader>
                <Users className="w-8 h-8 text-primary mb-2" />
                <CardTitle>Student Focused</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                Designed by students, for students. We understand your needs and challenges.
              </CardContent>
            </Card>
          </div>

          <Card className="glass">
            <CardHeader>
              <CardTitle className="text-2xl">Why Choose CGPA Master?</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                {[
                  "Multiple calculators for different academic needs",
                  "Beautiful, modern interface with dark mode support",
                  "Completely free - no hidden costs or subscriptions",
                  "Works offline with local storage",
                  "Export your results as PDF",
                  "Mobile-friendly design for on-the-go calculations",
                  "Privacy-first approach - your data stays on your device",
                  "Fast, optimized performance",
                ].map((item) => (
                  <div key={item} className="flex gap-3 items-start">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-sm">{item}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="glass bg-gradient-to-br from-primary/5 via-transparent to-transparent">
            <CardHeader>
              <CardTitle>Features Overview</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div>
                  <h3 className="font-semibold mb-1">Current CGPA Calculator</h3>
                  <p className="text-sm text-muted-foreground">Calculate your overall CGPA based on your completed semesters and credits.</p>
                </div>

                <div>
                  <h3 className="font-semibold mb-1">Semester GPA Calculator</h3>
                  <p className="text-sm text-muted-foreground">Add unlimited subjects and get detailed GPA calculations with breakdown.</p>
                </div>

                <div>
                  <h3 className="font-semibold mb-1">Target CGPA Calculator</h3>
                  <p className="text-sm text-muted-foreground">Find out what GPA you need in remaining semesters to achieve your target.</p>
                </div>

                <div>
                  <h3 className="font-semibold mb-1">Improvement Planner</h3>
                  <p className="text-sm text-muted-foreground">Get personalized plans with easy, moderate, and aggressive improvement strategies.</p>
                </div>

                <div>
                  <h3 className="font-semibold mb-1">Grade Converter</h3>
                  <p className="text-sm text-muted-foreground">Convert between percentages, GPA, and CGPA instantly.</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="glass">
            <CardHeader>
              <CardTitle>Ready to Master Your CGPA?</CardTitle>
              <CardDescription>Start using our tools today to take control of your academic performance</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link href="/cgpa-calculator" className="flex-1">
                  <Button className="w-full">Get Started</Button>
                </Link>
                <Link href="/contact" className="flex-1">
                  <Button variant="outline" className="w-full">
                    Contact Us
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
