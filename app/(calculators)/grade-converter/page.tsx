"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select } from "@/components/ui/select";
import {
  percentageToGPA,
  gpaToPercentage,
  cgpaToPercentage,
  percentageToCGPA,
  getGradeFromPercentage,
  getGradeFromGPA,
} from "@/lib/calculations";
import { GRADES, GRADE_PERCENTAGE_MAP } from "@/lib/constants";
import { Copy, RotateCcw } from "lucide-react";
import { shareToClipboard } from "@/lib/utils";

type ConversionType = "percentage-to-gpa" | "gpa-to-percentage" | "percentage-to-cgpa" | "cgpa-to-percentage";

export default function GradeConverterPage() {
  const [conversionType, setConversionType] = useState<ConversionType>("percentage-to-gpa");
  const [inputValue, setInputValue] = useState<string>("");
  const [results, setResults] = useState<Record<string, string | number> | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleConvert = () => {
    if (!inputValue) {
      alert("Please enter a value");
      return;
    }

    const value = parseFloat(inputValue);

    let conversionResults: Record<string, string | number> = {};

    switch (conversionType) {
      case "percentage-to-gpa": {
        if (value < 0 || value > 100) {
          alert("Percentage must be between 0 and 100");
          return;
        }
        const gpa = percentageToGPA(value);
        const grade = getGradeFromPercentage(value);
        conversionResults = {
          percentage: value,
          gpa,
          grade,
          description: `${value}% = ${gpa} GPA (Grade: ${grade})`,
        };
        break;
      }

      case "gpa-to-percentage": {
        if (value < 0 || value > 10) {
          alert("GPA must be between 0 and 10");
          return;
        }
        const percentage = gpaToPercentage(value);
        const grade = getGradeFromGPA(value);
        conversionResults = {
          gpa: value,
          percentage,
          grade,
          description: `${value} GPA = ${percentage}% (Grade: ${grade})`,
        };
        break;
      }

      case "percentage-to-cgpa": {
        if (value < 0 || value > 100) {
          alert("Percentage must be between 0 and 100");
          return;
        }
        const cgpa = percentageToCGPA(value);
        const grade = getGradeFromPercentage(value);
        conversionResults = {
          percentage: value,
          cgpa,
          grade,
          description: `${value}% = ${cgpa} CGPA (Grade: ${grade})`,
        };
        break;
      }

      case "cgpa-to-percentage": {
        if (value < 0 || value > 10) {
          alert("CGPA must be between 0 and 10");
          return;
        }
        const percentage = cgpaToPercentage(value);
        const grade = getGradeFromGPA(value);
        conversionResults = {
          cgpa: value,
          percentage,
          grade,
          description: `${value} CGPA = ${percentage}% (Grade: ${grade})`,
        };
        break;
      }
    }

    setResults(conversionResults);
  };

  const handleReset = () => {
    setInputValue("");
    setResults(null);
  };

  const handleCopy = () => {
    if (results) {
      shareToClipboard(results.description as string);
    }
  };

  if (!mounted) return null;

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8 space-y-2">
          <h1 className="text-4xl font-bold gradient-text">Grade Converter</h1>
          <p className="text-muted-foreground">Convert between percentages, GPA, and CGPA instantly.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <Card className="glass">
              <CardHeader>
                <CardTitle>Convert Grades</CardTitle>
                <CardDescription>Choose a conversion type and enter your value</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="conversion-type">Conversion Type</Label>
                  <Select
                    value={conversionType}
                    onChange={(e) => {
                      setConversionType(e.target.value as ConversionType);
                      setInputValue("");
                      setResults(null);
                    }}
                  >
                    <option value="percentage-to-gpa">Percentage → GPA</option>
                    <option value="gpa-to-percentage">GPA → Percentage</option>
                    <option value="percentage-to-cgpa">Percentage → CGPA</option>
                    <option value="cgpa-to-percentage">CGPA → Percentage</option>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="input-value">
                    {conversionType === "gpa-to-percentage" || conversionType === "cgpa-to-percentage"
                      ? "Enter GPA/CGPA (0-10)"
                      : "Enter Percentage (0-100)"}
                  </Label>
                  <Input
                    id="input-value"
                    type="number"
                    step="0.01"
                    min="0"
                    max={conversionType === "gpa-to-percentage" || conversionType === "cgpa-to-percentage" ? "10" : "100"}
                    placeholder={
                      conversionType === "gpa-to-percentage" || conversionType === "cgpa-to-percentage"
                        ? "e.g., 8.5"
                        : "e.g., 85"
                    }
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                  />
                </div>

                <div className="flex gap-3 pt-4">
                  <Button onClick={handleConvert} className="flex-1">
                    Convert
                  </Button>
                  <Button onClick={handleReset} variant="outline" size="icon">
                    <RotateCcw className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {results && (
            <div className="lg:col-span-1">
              <Card className="glass sticky top-24 border-primary/20">
                <CardHeader>
                  <CardTitle>Conversion Result</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    {Object.entries(results).map(([key, value]) => {
                      if (key === "description") return null;
                      return (
                        <div key={key} className="p-3 rounded-lg bg-primary/5 border border-primary/20">
                          <p className="text-xs text-muted-foreground capitalize">{key}</p>
                          <p className="text-xl font-bold text-primary">{value}</p>
                        </div>
                      );
                    })}
                  </div>

                  <Button onClick={handleCopy} variant="outline" size="sm" className="w-full">
                    <Copy className="w-4 h-4 mr-2" />
                    Copy Result
                  </Button>
                </CardContent>
              </Card>
            </div>
          )}
        </div>

        <Card className="glass mt-6">
          <CardHeader>
            <CardTitle className="text-lg">Grading Scale Reference</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {GRADES.map((grade) => {
                const range = GRADE_PERCENTAGE_MAP[grade];
                return (
                  <div key={grade} className="p-3 rounded-lg border border-border">
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="font-semibold">{grade}</p>
                        <p className="text-xs text-muted-foreground">{range.min}% - {range.max}%</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-semibold">{((range.min + range.max) / 2 / 10).toFixed(2)} GPA</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
