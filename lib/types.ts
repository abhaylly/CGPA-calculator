export type GradeType = "O" | "A+" | "A" | "B+" | "B" | "C" | "D" | "F";

export interface Subject {
  id: string;
  name: string;
  credits: number;
  grade: GradeType;
  gpa?: number;
}

export interface CalculationHistory {
  id: string;
  type: "cgpa" | "semester" | "target" | "improvement";
  timestamp: number;
  data: Record<string, unknown>;
  result: Record<string, unknown>;
}

export interface CurrentCGPAInput {
  currentCGPA: number;
  completedSemesters: number;
  totalCreditsEarned: number;
}

export interface TargetCGPAInput {
  currentCGPA: number;
  currentCredits: number;
  targetCGPA: number;
  remainingSemesters: number;
  creditsPerSemester: number;
}

export interface ImprovementPlannerInput {
  currentCGPA: number;
  desiredCGPA: number;
}

export interface ImprovementScenario {
  level: "easy" | "moderate" | "aggressive";
  description: string;
  requiredGPA: number[];
  achievable: boolean;
}

export interface GradeConversion {
  percentage?: number;
  gpa?: number;
  cgpa?: number;
}
