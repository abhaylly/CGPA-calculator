import { GRADE_POINT_MAP, GRADE_PERCENTAGE_MAP } from "./constants";
import type { GradeType, Subject } from "./types";

export function getGradePoint(grade: GradeType): number {
  return GRADE_POINT_MAP[grade];
}

export function calculateSemesterGPA(subjects: Subject[]): number {
  if (subjects.length === 0) return 0;

  let totalGradePoints = 0;
  let totalCredits = 0;

  subjects.forEach((subject) => {
    const gradePoint = getGradePoint(subject.grade);
    totalGradePoints += gradePoint * subject.credits;
    totalCredits += subject.credits;
  });

  return totalCredits === 0 ? 0 : parseFloat((totalGradePoints / totalCredits).toFixed(2));
}

export function calculateGPA(subjects: Subject[]): { gpa: number; breakdown: Subject[] } {
  const breakdown = subjects.map((subject) => ({
    ...subject,
    gpa: getGradePoint(subject.grade),
  }));

  const gpa = calculateSemesterGPA(subjects);
  return { gpa, breakdown };
}

export function calculateTargetGPA(
  currentCGPA: number,
  currentCredits: number,
  targetCGPA: number,
  remainingSemesters: number,
  creditsPerSemester: number
): {
  requiredGPA: number;
  totalRemainingCredits: number;
  totalCreditsAfterCompletion: number;
  achievable: boolean;
  message: string;
} {
  const totalRemainingCredits = remainingSemesters * creditsPerSemester;
  const totalCreditsAfterCompletion = currentCredits + totalRemainingCredits;

  const currentTotalPoints = currentCGPA * currentCredits;
  const requiredTotalPoints = targetCGPA * totalCreditsAfterCompletion;
  const requiredPointsFromRemaining = requiredTotalPoints - currentTotalPoints;
  const requiredGPA = parseFloat(
    (requiredPointsFromRemaining / totalRemainingCredits).toFixed(2)
  );

  const achievable = requiredGPA <= 10;

  let message = "";
  if (achievable && requiredGPA >= 0) {
    if (requiredGPA <= currentCGPA) {
      message = `Great news! You can achieve ${targetCGPA} CGPA with an average GPA of just ${requiredGPA} in your remaining semesters.`;
    } else if (requiredGPA <= 9.5) {
      message = `You need an average GPA of ${requiredGPA} in the remaining ${remainingSemesters} semesters to achieve ${targetCGPA} CGPA. This is achievable with dedication!`;
    } else if (requiredGPA <= 10) {
      message = `You need an average GPA of ${requiredGPA} (close to perfect) in the remaining ${remainingSemesters} semesters to achieve ${targetCGPA} CGPA. This is very challenging but possible.`;
    }
  } else {
    message = `It's not possible to achieve ${targetCGPA} CGPA with the given parameters (would need ${requiredGPA.toFixed(
      2
    )} GPA, which exceeds the maximum of 10).`;
  }

  return {
    requiredGPA,
    totalRemainingCredits,
    totalCreditsAfterCompletion,
    achievable,
    message,
  };
}

export function calculateOverallCGPA(
  currentCGPA: number,
  completedSemesters: number,
  totalCreditsEarned: number
): { cgpa: number; message: string } {
  const cgpa = parseFloat(currentCGPA.toFixed(2));
  const message = `Your current CGPA is ${cgpa} based on ${completedSemesters} completed semester(s) and ${totalCreditsEarned} total credits earned.`;

  return { cgpa, message };
}

export function generateImprovementPlan(
  currentCGPA: number,
  desiredCGPA: number
): {
  easy: { requiredGPA: number[]; achievable: boolean };
  moderate: { requiredGPA: number[]; achievable: boolean };
  aggressive: { requiredGPA: number[]; achievable: boolean };
} {
  const difference = desiredCGPA - currentCGPA;
  const semestersToImprove = 4;

  const easyRequiredPerSemester = currentCGPA + difference / (semestersToImprove * 1.5);
  const moderateRequiredPerSemester = currentCGPA + difference / semestersToImprove;
  const aggressiveRequiredPerSemester = currentCGPA + difference / (semestersToImprove * 0.75);

  const plan = {
    easy: {
      requiredGPA: Array(semestersToImprove)
        .fill(0)
        .map((_, index) => {
          const targetGPA = currentCGPA + (difference / (semestersToImprove * 1.5)) * (index + 1);
          return parseFloat(Math.min(targetGPA, 10).toFixed(2));
        }),
      achievable: easyRequiredPerSemester <= 10,
    },
    moderate: {
      requiredGPA: Array(semestersToImprove)
        .fill(0)
        .map((_, index) => {
          const targetGPA = currentCGPA + (difference / semestersToImprove) * (index + 1);
          return parseFloat(Math.min(targetGPA, 10).toFixed(2));
        }),
      achievable: moderateRequiredPerSemester <= 10,
    },
    aggressive: {
      requiredGPA: Array(semestersToImprove)
        .fill(0)
        .map((_, index) => {
          const targetGPA = currentCGPA + (difference / (semestersToImprove * 0.75)) * (index + 1);
          return parseFloat(Math.min(targetGPA, 10).toFixed(2));
        }),
      achievable: aggressiveRequiredPerSemester <= 10,
    },
  };

  return plan;
}

export function percentageToGPA(percentage: number): number {
  const gpa = (percentage / 10).toFixed(2);
  return parseFloat(gpa);
}

export function gpaToPercentage(gpa: number): number {
  return Math.round(gpa * 10);
}

export function cgpaToPercentage(cgpa: number): number {
  return Math.round(cgpa * 10);
}

export function percentageToCGPA(percentage: number): number {
  return parseFloat((percentage / 10).toFixed(2));
}

export function getGradeFromPercentage(percentage: number): GradeType {
  for (const [grade, range] of Object.entries(GRADE_PERCENTAGE_MAP)) {
    if (percentage >= range.min && percentage <= range.max) {
      return grade as GradeType;
    }
  }
  return "F";
}

export function getGradeFromGPA(gpa: number): GradeType {
  if (gpa >= 9.5) return "O";
  if (gpa >= 9) return "A+";
  if (gpa >= 8.5) return "A";
  if (gpa >= 8) return "B+";
  if (gpa >= 7.5) return "B";
  if (gpa >= 7) return "C";
  if (gpa >= 6) return "D";
  return "F";
}
