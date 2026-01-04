/*
 - Represents the core data model for a dental practice.
 - Contains all the high-level metrics and identifiers needed for the summary card.
*/


/* 
- Number of new patients acquired in the current month 
- Total number of appointment requests received 
-  Percentage of leads that converted to patients (0-100) 
- Percentage of scheduled patients who showed up (0-100) 
- Array of integers representing performance over the last 6 months 
*/

export type PracticeSummary = {
  id: string;
  name: string;
  city: string;
  country: string;
  newPatientsThisMonth: number;
  appointmentRequests: number;
  conversionRate: number;
  showRate: number;
  monthlyTrend: number[];
};

/*
- Manages the loading and error state for individual practice cards.
- To Use when fetching practice data asynchronously.
*/
export interface PracticeCardState {
  practice: PracticeSummary | null;
  isLoading: boolean;
  error: Error | null;
}

/*
 - Props for the main Practice Summary Card component. so that i wont need to add the type inline in the component
*/

export type PracticeSummaryCardProps = {
  practice: PracticeSummary;
};


/* This type is for the conversion rate percentage (0-100) used to determine status */
export type StatusBadgeProps = {
  conversionRate: number;
};

/* 
 - Number of new patients acquired in the current period 
 - Total appointment requests received 
 - Percentage of leads converted to patients (0-100)
  -Percentage of appointments attended (0-100) 
*/
export type MetricsGridProps = {
  newPatients: number;
  appointmentRequests: number;
  conversionRate: number;
  showRate: number;
};


/* Shows the Array of numbers representing the last 6 months of data */
export type TrendChartProps = {
  data: number[];
};
