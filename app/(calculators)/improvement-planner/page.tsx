"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { generateImprovementPlan } from "@/lib/calculations";
import { saveToLocalStorage, getFromLocalStorage, exportToPDF } from "@/lib/utils";
import { Download, RotateCcw, TrendingUp } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

interface PlanData {
  easy: { requiredGPA: number[]; achievable: boolean };
  moderate: { requiredGPA: number[]; achievable: boolean };
  aggressive: { requiredGPA: number[]; achievable: boolean };
}

export default function ImprovementPlannerPage() {
  const [currentCGPA, setCurrentCGPA] = useState<string>("");
  const [desiredCGPA, setDesiredCGPA] = useState<string>("");
  const [plan, setPlan] = useState<PlanData | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const saved = getFromLocalStorage("improvement-planner", null);
    if (saved) {
      setCurrentCGPA(saved.currentCGPA || "");
      setDesiredCGPA(saved.desiredCGPA || "");
    }
  }, []);

  const handleCalculate = () => {
    if (!currentCGPA || !desiredCGPA) {
      alert("Please fill in all fields");
      return;
    }

    const current = parseFloat(currentCGPA);
    const desired = parseFloat(desiredCGPA);

    if (current < 0 || current > 10 || desired < 0 || desired > 10) {
      alert("Please enter valid values between 0 and 10");
      return;
    }

    if (desired < current) {
      alert("Desired CGPA should be greater than or equal to current CGPA");
      return;
    }

    const improvementPlan = generateImprovementPlan(current, desired);
    setPlan(improvementPlan);

    saveToLocalStorage("improvement-planner", {
      currentCGPA,
      desiredCGPA,
    });
  };

  const handleReset = () => {
    setCurrentCGPA("");
    setDesiredCGPA("");
    setPlan(null);
  };

  const handleExport = () => {
    exportToPDF("result-container", "improvement-plan.pdf");
  };

  if (!mounted) return null;

  const chartData = plan
    ? [
        {
          semester: "S1",
          Easy: plan.easy.requiredGPA[0],
          Moderate: plan.moderate.requiredGPA[0],
          Aggressive: plan.aggressive.requiredGPA[0],
        },
        {
          semester: "S2",
          Easy: plan.easy.requiredGPA[1],
          Moderate: plan.moderate.requiredGPA[1],
          Aggressive: plan.aggressive.requiredGPA[1],
        },
        {
          semester: "S3",
          Easy: plan.easy.requiredGPA[2],
          Moderate: plan.moderate.requiredGPA[2],
          Aggressive: plan.aggressive.requiredGPA[2],
        },
        {
          semester: "S4",
          Easy: plan.easy.requiredGPA[3],
          Moderate: plan.moderate.requiredGPA[3],
          Aggressive: plan.aggressive.requiredGPA[3],
        },
      ]
    : [];

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8 space-y-2">
          <h1 className="text-4xl font-bold gradient-text">CGPA Improvement Planner</h1>
          <p className="text-muted-foreground">
            Get personalized improvement strategies to reach your desired CGPA with multiple scenarios.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-6">
          <div className="lg:col-span-1">
            <Card className="glass">
              <CardHeader>
                <CardTitle>Your Goal</CardTitle>
                <CardDescription>Enter your academic targets</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="current-cgpa">Current CGPA (0-10)</Label>
                  <Input
                    id="current-cgpa"
                    type="number"
                    step="0.01"
                    min="0"
                    max="10"
                    placeholder="e.g., 7.5"
                    value={currentCGPA}
                    onChange={(e) => setCurrentCGPA(e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="desired-cgpa">Desired CGPA (0-10)</Label>
                  <Input
                    id="desired-cgpa"
                    type="number"
                    step="0.01"
                    min="0"
                    max="10"
                    placeholder="e.g., 8.5"
                    value={desiredCGPA}
                    onChange={(e) => setDesiredCGPA(e.target.value)}
                  />
                </div>

                <div className="flex gap-2 pt-4">
                  <Button onClick={handleCalculate} className="flex-1">
                    <TrendingUp className="w-4 h-4 mr-2" />
                    Plan
                  </Button>
                  <Button onClick={handleReset} variant="outline" size="icon">
                    <RotateCcw className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {plan && (
            <div id="result-container" className="lg:col-span-3">
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <Card className={`glass ${plan.easy.achievable ? "" : "opacity-50"}`}>
                    <CardHeader>
                      <CardTitle className="text-lg flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-green-500"></div>
                        Easy Path
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">Semester-wise GPA targets:</p>
                        <div className="space-y-1">
                          {plan.easy.requiredGPA.map((gpa, idx) => (
                            <div key={idx} className="flex justify-between text-sm">
                              <span>Sem {idx + 1}:</span>
                              <span className="font-semibold">{gpa}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                      <p className="text-xs text-muted-foreground mt-3">
                        {plan.easy.achievable ? "Easily achievable!" : "Requires extra effort"}
                      </p>
                    </CardContent>
                  </Card>

                  <Card className={`glass border-primary/50 ${plan.moderate.achievable ? "" : "opacity-50"}`}>
                    <CardHeader>
                      <CardTitle className="text-lg flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                        Moderate Path
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">Semester-wise GPA targets:</p>
                        <div className="space-y-1">
                          {plan.moderate.requiredGPA.map((gpa, idx) => (
                            <div key={idx} className="flex justify-between text-sm">
                              <span>Sem {idx + 1}:</span>
                              <span className="font-semibold">{gpa}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                      <p className="text-xs text-muted-foreground mt-3">
                        {plan.moderate.achievable ? "Recommended path" : "Requires extra effort"}
                      </p>
                    </CardContent>
                  </Card>

                  <Card className={`glass ${plan.aggressive.achievable ? "" : "opacity-50"}`}>
                    <CardHeader>
                      <CardTitle className="text-lg flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-orange-500"></div>
                        Aggressive Path
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">Semester-wise GPA targets:</p>
                        <div className="space-y-1">
                          {plan.aggressive.requiredGPA.map((gpa, idx) => (
                            <div key={idx} className="flex justify-between text-sm">
                              <span>Sem {idx + 1}:</span>
                              <span className="font-semibold">{gpa}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                      <p className="text-xs text-muted-foreground mt-3">
                        {plan.aggressive.achievable ? "Highly ambitious" : "Nearly impossible"}
                      </p>
                    </CardContent>
                  </Card>
                </div>

                {chartData.length > 0 && (
                  <Card className="glass">
                    <CardHeader>
                      <CardTitle>GPA Progress Comparison</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={chartData}>
                          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                          <XAxis dataKey="semester" stroke="hsl(var(--muted-foreground))" />
                          <YAxis stroke="hsl(var(--muted-foreground))" domain={[0, 10]} />
                          <Tooltip
                            contentStyle={{
                              backgroundColor: "hsl(var(--card))",
                              border: "1px solid hsl(var(--border))",
                            }}
                            labelStyle={{ color: "hsl(var(--foreground))" }}
                          />
                          <Legend />
                          <Bar dataKey="Easy" fill="#10b981" />
                          <Bar dataKey="Moderate" fill="#3b82f6" />
                          <Bar dataKey="Aggressive" fill="#f97316" />
                        </BarChart>
                      </ResponsiveContainer>
                    </CardContent>
                  </Card>
                )}

                <Button onClick={handleExport} className="w-full">
                  <Download className="w-4 h-4 mr-2" />
                  Export Plan as PDF
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
