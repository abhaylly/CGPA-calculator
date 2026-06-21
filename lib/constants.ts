import type { GradeType } from "./types";

export const GRADE_POINT_MAP: Record<GradeType, number> = {
  O: 10,
  "A+": 9.5,
  A: 9,
  "B+": 8.5,
  B: 8,
  C: 7,
  D: 6,
  F: 0,
};

export const GRADE_PERCENTAGE_MAP: Record<GradeType, { min: number; max: number }> = {
  O: { min: 90, max: 100 },
  "A+": { min: 85, max: 89 },
  A: { min: 80, max: 84 },
  "B+": { min: 75, max: 79 },
  B: { min: 70, max: 74 },
  C: { min: 60, max: 69 },
  D: { min: 50, max: 59 },
  F: { min: 0, max: 49 },
};

export const GRADES: GradeType[] = ["O", "A+", "A", "B+", "B", "C", "D", "F"];

export const NAV_ITEMS = [
  { href: "/", label: "Home" },
  { href: "/cgpa-calculator", label: "Current CGPA" },
  { href: "/gpa-calculator", label: "Semester GPA" },
  { href: "/target-cgpa", label: "Target CGPA" },
  { href: "/improvement-planner", label: "Improvement Planner" },
  { href: "/grade-converter", label: "Grade Converter" },
];

export const FOOTER_LINKS = {
  product: [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ],
  tools: [
    { href: "/cgpa-calculator", label: "CGPA Calculator" },
    { href: "/gpa-calculator", label: "GPA Calculator" },
    { href: "/target-cgpa", label: "Target CGPA" },
    { href: "/improvement-planner", label: "Improvement Planner" },
    { href: "/grade-converter", label: "Grade Converter" },
  ],
};

export const METADATA = {
  title: "CGPA Master - Smart College GPA Calculator",
  description:
    "Calculate your CGPA, GPA, target CGPA, and plan your academic improvement with CGPA Master. Modern, fast, and student-friendly.",
  keywords: [
    "CGPA Calculator",
    "GPA Calculator",
    "Student Grade Calculator",
    "Target CGPA Calculator",
    "Grade Converter",
  ],
  author: "CGPA Master",
  domain: "cgpa-master.vercel.app",
};
