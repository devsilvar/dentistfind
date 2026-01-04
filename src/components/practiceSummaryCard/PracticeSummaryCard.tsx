import type { PracticeSummaryCardProps } from '../../types/practice';
import { StatusBadge } from './StatusBadge';
import { MetricsGrid } from './MetricsGrid';
import { TrendBarChart } from './TrendBarChart';
import { Recommendations } from './Recommendations';

/**
 - A card component that displays a high-level summary of a dental practice's performance.
 
 * Features:
 * - Header with practice details and dynamic status badge
 * - Key performance metrics grid
 * - 6-month trend visualization
 * - Actionable recommendations
 
 
 */
export function PracticeSummaryCard({ practice }: PracticeSummaryCardProps) {
  return (
    <div
      className='bg-white rounded-xl border border-gray-200 p-6 transition-all duration-200 hover:shadow-lg hover:-translate-y-1 '
      tabIndex={0}
    >
      {/* Header */}
      <div className='flex items-start justify-between mb-4'>
        <div>
          <h3 className='text-lg font-semibold text-gray-900'>
            {practice.name}
          </h3>
          <p className='text-sm text-gray-500 mt-1'>
            {practice.city}, {practice.country}
          </p>
        </div>

        <StatusBadge conversionRate={practice.conversionRate} />
      </div>

      {/* Metrics */}
      <MetricsGrid
        newPatients={practice.newPatientsThisMonth}
        appointmentRequests={practice.appointmentRequests}
        conversionRate={practice.conversionRate}
        showRate={practice.showRate}
      />

{/* Trends Bar Chart */}
      <div className='my-6'>
        <TrendBarChart data={practice.monthlyTrend} />
      </div>

      <Recommendations />
    </div>
  );
}
