"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { calculateOverallCGPA } from "@/lib/calculations";
import { saveToLocalStorage, getFromLocalStorage, exportToPDF, shareToClipboard } from "@/lib/utils";
import { Copy, Download, RotateCcw } from "lucide-react";

export default function CGPACalculatorPage() {
  const [currentCGPA, setCurrentCGPA] = useState<string>("");
  const [completedSemesters, setCompletedSemesters] = useState<string>("");
  const [totalCredits, setTotalCredits] = useState<string>("");
  const [result, setResult] = useState<{ cgpa: number; message: string } | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const saved = getFromLocalStorage("cgpa-calculator", null);
    if (saved) {
      setCurrentCGPA(saved.currentCGPA || "");
      setCompletedSemesters(saved.completedSemesters || "");
      setTotalCredits(saved.totalCredits || "");
    }
  }, []);

  const handleCalculate = () => {
    if (!currentCGPA || !completedSemesters || !totalCredits) {
      alert("Please fill in all fields");
      return;
    }

    const cgpa = parseFloat(currentCGPA);
    const semesters = parseInt(completedSemesters);
    const credits = parseInt(totalCredits);

    if (cgpa < 0 || cgpa > 10 || semesters <= 0 || credits <= 0) {
      alert("Please enter valid values");
      return;
    }

    const calculationResult = calculateOverallCGPA(cgpa, semesters, credits);
    setResult(calculationResult);

    saveToLocalStorage("cgpa-calculator", {
      currentCGPA,
      completedSemesters,
      totalCredits,
    });
  };

  const handleReset = () => {
    setCurrentCGPA("");
    setCompletedSemesters("");
    setTotalCredits("");
    setResult(null);
  };

  const handleCopy = () => {
    if (result) {
      shareToClipboard(result.message);
    }
  };

  const handleExport = () => {
    exportToPDF("result-container", "cgpa-calculation.pdf");
  };

  if (!mounted) return null;

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8 space-y-2">
          <h1 className="text-4xl font-bold gradient-text">Current CGPA Calculator</h1>
          <p className="text-muted-foreground">
            Calculate your overall CGPA based on your completed semesters and total credits earned.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <Card className="glass">
              <CardHeader>
                <CardTitle>Calculate Your CGPA</CardTitle>
                <CardDescription>Enter your current CGPA details</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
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
                  <Label htmlFor="completed-semesters">Completed Semesters</Label>
                  <Input
                    id="completed-semesters"
                    type="number"
                    min="1"
                    placeholder="e.g., 4"
                    value={completedSemesters}
                    onChange={(e) => setCompletedSemesters(e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="total-credits">Total Credits Earned</Label>
                  <Input
                    id="total-credits"
                    type="number"
                    min="1"
                    placeholder="e.g., 80"
                    value={totalCredits}
                    onChange={(e) => setTotalCredits(e.target.value)}
                  />
                </div>

                <div className="flex gap-3 pt-4">
                  <Button onClick={handleCalculate} className="flex-1">
                    Calculate
                  </Button>
                  <Button onClick={handleReset} variant="outline" size="icon">
                    <RotateCcw className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {result && (
            <div id="result-container" className="lg:col-span-1">
              <Card className="glass sticky top-24 border-primary/20">
                <CardHeader>
                  <CardTitle className="text-2xl gradient-text">{result.cgpa}</CardTitle>
                  <CardDescription>Your Current CGPA</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground">{result.message}</p>

                  <div className="space-y-2">
                    <Button onClick={handleCopy} variant="outline" size="sm" className="w-full">
                      <Copy className="w-4 h-4 mr-2" />
                      Copy
                    </Button>
                    <Button onClick={handleExport} variant="outline" size="sm" className="w-full">
                      <Download className="w-4 h-4 mr-2" />
                      Export PDF
                    </Button>
                  </div>

                  <div className="p-3 rounded-lg bg-primary/5 border border-primary/20">
                    <p className="text-xs text-muted-foreground">
                      <strong>Note:</strong> On a scale of 0-10, your CGPA indicates your academic performance.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
