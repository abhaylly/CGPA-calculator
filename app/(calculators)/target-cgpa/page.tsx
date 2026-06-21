"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { calculateTargetGPA } from "@/lib/calculations";
import { saveToLocalStorage, getFromLocalStorage, exportToPDF, shareToClipboard } from "@/lib/utils";
import { Copy, Download, RotateCcw, AlertCircle, CheckCircle } from "lucide-react";

interface TargetResult {
  requiredGPA: number;
  totalRemainingCredits: number;
  totalCreditsAfterCompletion: number;
  achievable: boolean;
  message: string;
}

export default function TargetCGPAPage() {
  const [currentCGPA, setCurrentCGPA] = useState<string>("");
  const [currentCredits, setCurrentCredits] = useState<string>("");
  const [targetCGPA, setTargetCGPA] = useState<string>("");
  const [remainingSemesters, setRemainingSemesters] = useState<string>("");
  const [creditsPerSemester, setCreditsPerSemester] = useState<string>("");
  const [result, setResult] = useState<TargetResult | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const saved = getFromLocalStorage("target-cgpa-calculator", null);
    if (saved) {
      setCurrentCGPA(saved.currentCGPA || "");
      setCurrentCredits(saved.currentCredits || "");
      setTargetCGPA(saved.targetCGPA || "");
      setRemainingSemesters(saved.remainingSemesters || "");
      setCreditsPerSemester(saved.creditsPerSemester || "");
    }
  }, []);

  const handleCalculate = () => {
    if (!currentCGPA || !currentCredits || !targetCGPA || !remainingSemesters || !creditsPerSemester) {
      alert("Please fill in all fields");
      return;
    }

    const cgpa = parseFloat(currentCGPA);
    const credits = parseInt(currentCredits);
    const target = parseFloat(targetCGPA);
    const semesters = parseInt(remainingSemesters);
    const creditsPerSem = parseInt(creditsPerSemester);

    if (cgpa < 0 || cgpa > 10 || credits <= 0 || target < 0 || target > 10 || semesters <= 0 || creditsPerSem <= 0) {
      alert("Please enter valid values");
      return;
    }

    const calculationResult = calculateTargetGPA(cgpa, credits, target, semesters, creditsPerSem);
    setResult(calculationResult);

    saveToLocalStorage("target-cgpa-calculator", {
      currentCGPA,
      currentCredits,
      targetCGPA,
      remainingSemesters,
      creditsPerSemester,
    });
  };

  const handleReset = () => {
    setCurrentCGPA("");
    setCurrentCredits("");
    setTargetCGPA("");
    setRemainingSemesters("");
    setCreditsPerSemester("");
    setResult(null);
  };

  const handleCopy = () => {
    if (result) {
      shareToClipboard(result.message);
    }
  };

  const handleExport = () => {
    exportToPDF("result-container", "target-cgpa-calculation.pdf");
  };

  if (!mounted) return null;

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8 space-y-2">
          <h1 className="text-4xl font-bold gradient-text">Target CGPA Calculator</h1>
          <p className="text-muted-foreground">
            Find out what GPA you need in remaining semesters to achieve your target CGPA.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <Card className="glass">
              <CardHeader>
                <CardTitle>Calculate Required GPA</CardTitle>
                <CardDescription>Enter your current status and target</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
                    <Label htmlFor="current-credits">Current Credits Earned</Label>
                    <Input
                      id="current-credits"
                      type="number"
                      min="1"
                      placeholder="e.g., 80"
                      value={currentCredits}
                      onChange={(e) => setCurrentCredits(e.target.value)}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="target-cgpa">Target CGPA (0-10)</Label>
                    <Input
                      id="target-cgpa"
                      type="number"
                      step="0.01"
                      min="0"
                      max="10"
                      placeholder="e.g., 8.5"
                      value={targetCGPA}
                      onChange={(e) => setTargetCGPA(e.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="remaining-semesters">Remaining Semesters</Label>
                    <Input
                      id="remaining-semesters"
                      type="number"
                      min="1"
                      placeholder="e.g., 4"
                      value={remainingSemesters}
                      onChange={(e) => setRemainingSemesters(e.target.value)}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="credits-per-semester">Average Credits Per Semester</Label>
                  <Input
                    id="credits-per-semester"
                    type="number"
                    min="1"
                    placeholder="e.g., 20"
                    value={creditsPerSemester}
                    onChange={(e) => setCreditsPerSemester(e.target.value)}
                  />
                </div>

                <div className="flex gap-3 pt-4">
                  <Button onClick={handleCalculate} className="flex-1">
                    Calculate Required GPA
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
              <Card className={`glass sticky top-24 border-primary/20 ${result.achievable ? "" : "border-destructive/20"}`}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-2xl gradient-text">{result.requiredGPA}</CardTitle>
                      <CardDescription>Required GPA</CardDescription>
                    </div>
                    {result.achievable ? (
                      <CheckCircle className="w-5 h-5 text-green-500" />
                    ) : (
                      <AlertCircle className="w-5 h-5 text-destructive" />
                    )}
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>Total Remaining Credits:</span>
                      <span className="font-semibold">{result.totalRemainingCredits}</span>
                    </div>
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>Total Credits After:</span>
                      <span className="font-semibold">{result.totalCreditsAfterCompletion}</span>
                    </div>
                  </div>

                  <div className={`p-3 rounded-lg border ${result.achievable ? "bg-green-500/5 border-green-500/20" : "bg-destructive/5 border-destructive/20"}`}>
                    <p className="text-xs leading-relaxed">{result.message}</p>
                  </div>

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
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
