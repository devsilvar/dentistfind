/**
 * Displays strategic recommendations based on practice performance.
 * Currently displays static suggestions, but designed to be dynamic in the future.
 */
export function Recommendations() {
  return (
    <div className='pt-4 border-t border-gray-100'>
      <h4 className='text-sm font-medium text-gray-900 mb-2'>
        Recommendations
      </h4>

      <ul className='list-disc list-inside text-sm text-gray-600 space-y-1'>
        <li>Consider increasing ad budget on top-performing channels</li>
        <li>Optimize mobile landing page layout</li>
      </ul>
    </div>
  );
}
