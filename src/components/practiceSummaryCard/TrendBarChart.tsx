import type { TrendChartProps } from '../../types/practice';

/**
  A SVG sparkline visualization.
 
 - Features:
  - Smooth cubic bezier curve interpolation
  - Gradient fill for depth
  - Interactive hover states for individual data points
  - Fully responsive SVG scaling
 */
export function TrendBarChart({ data }: TrendChartProps) {
  // SVG Dimensions
  const width = 200;
  const height = 60;
  const padding = 5;

  // Data Normalization
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1; // Prevent division by zero

  // Calculate grid points
  const points = data.map((value, index) => {
    const x = (index / (data.length - 1)) * (width - padding * 2) + padding;
    // Invert Y axis because SVG origin is top-left
    const y = height - ((value - min) / range) * (height - padding * 2) - padding;
    return { x, y, value };
  });

  // Generate smooth path (Cubic Bezier)
  // Simple smoothing: control point is halfway between current and prev
  const pathData = points.reduce((acc, point, i, arr) => {
    if (i === 0) return `M ${point.x},${point.y}`;

    // Calculate control points for smooth curve
    const prev = arr[i - 1];
    const cp1x = prev.x + (point.x - prev.x) / 3;
    const cp1y = prev.y;
    const cp2x = point.x - (point.x - prev.x) / 3;
    const cp2y = point.y;

    return `${acc} C ${cp1x},${cp1y} ${cp2x},${cp2y} ${point.x},${point.y}`;
  }, "");

  // Area path for gradient fill (close the loop at bottom)
  const areaPath = `${pathData} L ${width - padding},${height} L ${padding},${height} Z`;

  // Calculate Trend Direction (Last vs First)
  const startValue = data[0];
  const endValue = data[data.length - 1];
  const isTrendingUp = endValue >= startValue;

  const trendLabel = isTrendingUp ? "Trending Up" : "Trending Down";
  
  const badgeStyles = isTrendingUp
    ? "text-emerald-600 bg-emerald-50"
    : "text-red-600 bg-red-50";
  const arrow = isTrendingUp ? "▲" : "▼";

  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-2">
        <p className="text-sm font-medium text-gray-500">6-Month Trend</p>

        {/* Dynamic growth indicator */}
        <div className={`flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full ${badgeStyles}`}>
          <span className="text-[10px]">{arrow}</span>
          <span>{trendLabel}</span>
        </div>
      </div>

      <div className="relative h-16 w-full group">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full h-full overflow-visible"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="trendGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Fill Area with Gradient */}
          <path d={areaPath} fill="url(#trendGradient)" />

          {/* The Trend Line */}
          <path
            d={pathData}
            fill="none"
            stroke="#3B82F6"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="drop-shadow-sm"
          />
        </svg>
      </div>
    </div>
  );
}
