"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { calculateGPA } from "@/lib/calculations";
import { saveToLocalStorage, getFromLocalStorage, exportToPDF, shareToClipboard, generateId } from "@/lib/utils";
import { GRADES } from "@/lib/constants";
import type { Subject } from "@/lib/types";
import { Copy, Download, RotateCcw, Trash2, Plus } from "lucide-react";

export default function GPACalculatorPage() {
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [result, setResult] = useState<{ gpa: number; breakdown: Subject[] } | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const saved = getFromLocalStorage("gpa-calculator", null);
    if (saved && Array.isArray(saved)) {
      setSubjects(saved);
    }
  }, []);

  const handleAddSubject = () => {
    const newSubject: Subject = {
      id: generateId(),
      name: "",
      credits: 0,
      grade: "O",
    };
    setSubjects([...subjects, newSubject]);
  };

  const handleUpdateSubject = (id: string, field: keyof Subject, value: unknown) => {
    setSubjects(subjects.map((s) => (s.id === id ? { ...s, [field]: value } : s)));
  };

  const handleRemoveSubject = (id: string) => {
    setSubjects(subjects.filter((s) => s.id !== id));
    setResult(null);
  };

  const handleCalculate = () => {
    if (subjects.length === 0) {
      alert("Please add at least one subject");
      return;
    }

    if (subjects.some((s) => !s.name || s.credits <= 0)) {
      alert("Please fill in all subject details");
      return;
    }

    const calculationResult = calculateGPA(subjects);
    setResult(calculationResult);

    saveToLocalStorage("gpa-calculator", subjects);
  };

  const handleReset = () => {
    setSubjects([]);
    setResult(null);
  };

  const handleCopy = () => {
    if (result) {
      const text = `My Semester GPA: ${result.gpa}\n\nSubjects:\n${result.breakdown
        .map((s) => `${s.name}: ${s.gpa} (Grade: ${s.grade}, Credits: ${s.credits})`)
        .join("\n")}`;
      shareToClipboard(text);
    }
  };

  const handleExport = () => {
    exportToPDF("result-container", "gpa-calculation.pdf");
  };

  if (!mounted) return null;

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8 space-y-2">
          <h1 className="text-4xl font-bold gradient-text">Semester GPA Calculator</h1>
          <p className="text-muted-foreground">Add your subjects and calculate your semester GPA with detailed breakdown.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-3">
            <Card className="glass">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Add Your Subjects</CardTitle>
                    <CardDescription>Enter your subjects for this semester</CardDescription>
                  </div>
                  <Button onClick={handleAddSubject} size="icon" className="rounded-full">
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {subjects.length === 0 ? (
                    <div className="py-12 text-center">
                      <p className="text-muted-foreground mb-4">No subjects added yet</p>
                      <Button onClick={handleAddSubject} variant="outline">
                        <Plus className="w-4 h-4 mr-2" />
                        Add Subject
                      </Button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {subjects.map((subject) => (
                        <div key={subject.id} className="p-4 rounded-lg border border-border space-y-3">
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div>
                              <Label htmlFor={`name-${subject.id}`} className="text-xs">
                                Subject Name
                              </Label>
                              <Input
                                id={`name-${subject.id}`}
                                placeholder="e.g., Data Structures"
                                value={subject.name}
                                onChange={(e) => handleUpdateSubject(subject.id, "name", e.target.value)}
                              />
                            </div>

                            <div>
                              <Label htmlFor={`credits-${subject.id}`} className="text-xs">
                                Credits
                              </Label>
                              <Input
                                id={`credits-${subject.id}`}
                                type="number"
                                min="1"
                                placeholder="e.g., 4"
                                value={subject.credits}
                                onChange={(e) => handleUpdateSubject(subject.id, "credits", parseInt(e.target.value))}
                              />
                            </div>

                            <div>
                              <Label htmlFor={`grade-${subject.id}`} className="text-xs">
                                Grade
                              </Label>
                              <Select
                                value={subject.grade}
                                onChange={(e) => handleUpdateSubject(subject.id, "grade", e.target.value)}
                              >
                                {GRADES.map((grade) => (
                                  <option key={grade} value={grade}>
                                    {grade}
                                  </option>
                                ))}
                              </Select>
                            </div>

                            <div className="flex items-end">
                              <Button
                                onClick={() => handleRemoveSubject(subject.id)}
                                variant="destructive"
                                size="icon"
                                className="w-full"
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="flex gap-3 pt-4">
                    <Button onClick={handleCalculate} className="flex-1" disabled={subjects.length === 0}>
                      Calculate GPA
                    </Button>
                    <Button onClick={handleReset} variant="outline" size="icon">
                      <RotateCcw className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {result && (
            <div id="result-container" className="lg:col-span-1">
              <Card className="glass sticky top-24 border-primary/20">
                <CardHeader>
                  <CardTitle className="text-3xl gradient-text">{result.gpa}</CardTitle>
                  <CardDescription>Your Semester GPA</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <p className="text-xs font-semibold text-muted-foreground">Subject Breakdown</p>
                    <div className="max-h-48 overflow-y-auto space-y-1">
                      {result.breakdown.map((subject) => (
                        <div key={subject.id} className="text-xs p-2 rounded bg-primary/5 border border-primary/20">
                          <div className="flex justify-between">
                            <span className="font-medium">{subject.name}</span>
                            <span className="text-primary">{subject.gpa}</span>
                          </div>
                          <div className="text-muted-foreground text-xs">
                            {subject.grade} • {subject.credits} credits
                          </div>
                        </div>
                      ))}
                    </div>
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
