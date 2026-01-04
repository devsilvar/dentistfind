import type { MetricsGridProps } from '../../types/practice';

/**
  - Displays key performance metrics in a 2-column grid layout.
  - Designed for readability with clear labels and large values.
 */
export function MetricsGrid({
  newPatients,
  appointmentRequests,
  conversionRate,
  showRate,
}: MetricsGridProps) {
  return (
    <div className='grid grid-cols-2 gap-y-4 gap-x-8 py-2'>
      <Metric label='New Patients' value={newPatients} />
      <Metric label='Appointments' value={appointmentRequests} />
      <Metric label='Conversion Rate' value={`${conversionRate}%`} />
      <Metric label='Show Rate' value={`${showRate}%`} />
    </div>
  );
}

function Metric({ label, value }: { label: string; value: string | number }) {
  return (
    <div>
      <p className='text-xl font-semibold text-gray-900'>{value}</p>
      <p className='text-sm text-gray-500'>{label}</p>
    </div>
  );
}
