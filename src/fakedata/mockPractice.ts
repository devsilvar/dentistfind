import type { PracticeSummary } from "@/types/practice";

export const mockPractices: PracticeSummary[] = [
  {
    id: "1",
    name: "BrightSmile Dental",
    city: "Toronto",
    country: "Canada",
    newPatientsThisMonth: 48,
    appointmentRequests: 120,
    conversionRate: 24,
    showRate: 91,
    monthlyTrend: [18, 20, 22, 23, 24, 24],
  },
  {
    id: "2",
    name: "CarePlus Dental Clinic",
    city: "Austin",
    country: "USA",
    newPatientsThisMonth: 22,
    appointmentRequests: 80,
    conversionRate: 14,
    showRate: 85,
    monthlyTrend: [10, 11, 13, 14, 14, 14],
  },
  {
    id: "3",
    name: "GentleTouch Dentistry",
    city: "Manchester",
    country: "UK",
    newPatientsThisMonth: 9,
    appointmentRequests: 60,
    conversionRate: 8,
    showRate: 72,
    monthlyTrend: [12, 11, 10, 9, 9, 8],
  },
];
