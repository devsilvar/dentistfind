import type { StatusBadgeProps } from '../../types/practice';

/**
 - Displays a color-coded badge indicating the practice's performance status.
 
 - How i did it:
 - High Performer (Green): Conversion rate >= 20%
 - At Risk (Red): Conversion rate < 10%
 - Stable (Gray): All other values
*/
export function StatusBadge({ conversionRate }: StatusBadgeProps) {

  let label = "Stable";
  let badgeClass = "px-3 py-1 text-xs font-medium rounded-full whitespace-nowrap bg-gray-100 text-gray-700";

  if (conversionRate >= 20) {
    label = "High Performer";
    badgeClass = "px-3 py-1 text-xs font-medium rounded-full whitespace-nowrap bg-green-100 text-green-700";
  } else if (conversionRate < 10) {
    label = "At Risk";
    badgeClass = "px-3 py-1 text-xs font-medium rounded-full whitespace-nowrap bg-red-100 text-red-700";
  }

  return (
    <span className={badgeClass}>
      {label}
    </span>
  );
}
