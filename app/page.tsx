import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  TrendingUp,
  Calculator,
  Target,
  Zap,
  BarChart3,
  Palette,
  Shield,
  Smartphone,
} from "lucide-react";
import { motion } from "framer-motion";

const features = [
  {
    icon: Calculator,
    title: "Current CGPA Calculator",
    description: "Calculate your overall CGPA based on completed semesters and credits earned.",
  },
  {
    icon: Zap,
    title: "Semester GPA Calculator",
    description: "Add unlimited subjects and calculate your semester GPA with detailed breakdown.",
  },
  {
    icon: Target,
    title: "Target CGPA Calculator",
    description: "Find out what GPA you need to achieve your target CGPA in remaining semesters.",
  },
  {
    icon: TrendingUp,
    title: "Improvement Planner",
    description: "Get personalized improvement strategies with easy, moderate, and aggressive plans.",
  },
  {
    icon: BarChart3,
    title: "Grade Converter",
    description: "Convert between percentages, GPA, and CGPA with instant results.",
  },
  {
    icon: BarChart3,
    title: "Analytics Dashboard",
    description: "Visualize your academic progress with charts and comprehensive analytics.",
  },
];

const stats = [
  { number: "10000+", label: "Students Helped" },
  { number: "50000+", label: "Calculations Done" },
  { number: "100%", label: "Accurate Results" },
];

export default function Home() {
  return (
    <>
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <div className="space-y-6">
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
              <span className="gradient-text">Master Your CGPA</span>
              <br />
              <span className="text-foreground">Achieve Your Academic Goals</span>
            </h1>

            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Calculate your CGPA, plan your improvement, and track your academic progress with precision.
              All tools you need for academic success in one place.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/cgpa-calculator">
                <Button size="lg" className="text-base">
                  <Calculator className="mr-2 w-5 h-5" />
                  Get Started
                </Button>
              </Link>
              <Link href="/about">
                <Button size="lg" variant="outline" className="text-base">
                  Learn More
                </Button>
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-12">
              {stats.map((stat, idx) => (
                <div key={idx} className="glass p-4 rounded-lg">
                  <p className="text-2xl md:text-3xl font-bold text-primary">{stat.number}</p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
            <span className="gradient-text">Powerful Features</span>
          </h2>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            Everything you need to calculate, analyze, and improve your academic performance
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <Card key={idx} className="glass hover:shadow-lg transition-shadow duration-300">
                  <CardHeader>
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <CardTitle className="text-lg">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription>{feature.description}</CardDescription>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-card">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
            <span className="gradient-text">Why Choose CGPA Master?</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
            <div className="space-y-4">
              <div className="flex gap-3">
                <Zap className="w-6 h-6 text-primary flex-shrink-0" />
                <div>
                  <h3 className="font-semibold">Lightning Fast</h3>
                  <p className="text-sm text-muted-foreground">Instant calculations and results</p>
                </div>
              </div>

              <div className="flex gap-3">
                <Palette className="w-6 h-6 text-primary flex-shrink-0" />
                <div>
                  <h3 className="font-semibold">Beautiful Design</h3>
                  <p className="text-sm text-muted-foreground">Modern UI with dark mode support</p>
                </div>
              </div>

              <div className="flex gap-3">
                <Smartphone className="w-6 h-6 text-primary flex-shrink-0" />
                <div>
                  <h3 className="font-semibold">Mobile Friendly</h3>
                  <p className="text-sm text-muted-foreground">Works perfectly on all devices</p>
                </div>
              </div>

              <div className="flex gap-3">
                <Shield className="w-6 h-6 text-primary flex-shrink-0" />
                <div>
                  <h3 className="font-semibold">100% Private</h3>
                  <p className="text-sm text-muted-foreground">All data stored locally on your device</p>
                </div>
              </div>
            </div>

            <div className="glass p-8 rounded-lg space-y-4">
              <h3 className="text-xl font-bold">Try Our Tools Today</h3>
              <p className="text-muted-foreground">
                Start calculating your CGPA in seconds. No registration required, completely free.
              </p>

              <div className="space-y-2">
                <Link href="/cgpa-calculator">
                  <Button variant="outline" className="w-full justify-start">
                    Current CGPA Calculator
                  </Button>
                </Link>
                <Link href="/gpa-calculator">
                  <Button variant="outline" className="w-full justify-start">
                    Semester GPA Calculator
                  </Button>
                </Link>
                <Link href="/target-cgpa">
                  <Button variant="outline" className="w-full justify-start">
                    Target CGPA Calculator
                  </Button>
                </Link>
                <Link href="/improvement-planner">
                  <Button variant="outline" className="w-full justify-start">
                    Improvement Planner
                  </Button>
                </Link>
                <Link href="/grade-converter">
                  <Button variant="outline" className="w-full justify-start">
                    Grade Converter
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
