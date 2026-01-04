/**
 * Utility function to merge CSS class names conditionally
 * Useful for combining base classes with conditional modifier classes
 * 
 * @example
 * cn('base-class', isActive && 'active', 'another-class')
 * // Returns: 'base-class active another-class'
 */
export function cn(...classes: (string | boolean | undefined | null)[]): string {
    return classes
        .filter(Boolean)
        .join(' ')
        .trim();
}
