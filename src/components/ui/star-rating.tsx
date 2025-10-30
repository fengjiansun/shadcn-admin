import * as React from 'react'
import { cn } from '@/lib/utils'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from './tooltip'

interface StarRatingProps {
  /**
   * Number of stars to display
   * @default 5
   */
  count?: number
  /**
   * Current rating value
   * @default 0
   */
  value?: number
  /**
   * Granularity of the rating
   * @default 0.5
   * @min 0.1
   * @max 1
   */
  step?: number
  /**
   * Callback function when rating changes
   */
  onChange?: (value: number) => void
  /**
   * Whether the rating is read-only
   * @default false
   */
  readOnly?: boolean
  /**
   * Whether to show the rating value
   * @default false
   */
  showValue?: boolean
  /**
   * Class name for the container
   */
  className?: string
}

const StarRating = React.forwardRef<HTMLDivElement, StarRatingProps>(
  ({
    count = 5,
    value = 0,
    step = 0.5,
    onChange,
    readOnly = false,
    showValue = false,
    className,
    ...props
  }, ref) => {
    // Ensure step is within valid range
    const validStep = Math.max(0.1, Math.min(1, step))
    
    // State for hover value
    const [hoverValue, setHoverValue] = React.useState<number | null>(null)
    
    // Current display value (hover value takes precedence if not null)
    const currentValue = hoverValue ?? value
    
    // Calculate the width of each star based on current value
    const getStarWidth = (index: number) => {
      const starValue = (index + 1) * validStep
      if (currentValue >= starValue) return 100
      if (currentValue >= index * validStep) return ((currentValue - index * validStep) / validStep) * 100
      return 0
    }
    
    // Handle mouse move event
    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
      if (readOnly) return
      
      const starElement = e.currentTarget
      const rect = starElement.getBoundingClientRect()
      const x = e.clientX - rect.left
      const width = rect.width
      const hoverValue = Math.max(0, Math.min(count, (x / width) * count))
      
      // Round to nearest step
      const roundedValue = Math.round(hoverValue / validStep) * validStep
      setHoverValue(roundedValue)
    }
    
    // Handle click event
    const handleClick = () => {
      if (readOnly || hoverValue === null) return
      onChange?.(hoverValue)
    }
    
    // Reset hover value when mouse leaves
    const handleMouseLeave = () => {
      if (readOnly) return
      setHoverValue(null)
    }
    
    return (
      <TooltipProvider>
        <div
          ref={ref}
          className={cn('inline-flex items-center gap-1', className)}
          onMouseLeave={handleMouseLeave}
          {...props}
        >
          {Array.from({ length: count }).map((_, index) => (
            <Tooltip key={index}>
              <TooltipTrigger asChild>
                <div
                  className={cn(
                    'relative w-8 h-8 cursor-pointer transition-transform hover:scale-110',
                    readOnly && 'cursor-default'
                  )}
                  onMouseMove={handleMouseMove}
                  onClick={handleClick}
                >
                  {/* Empty star */}
                  <svg
                    className='w-full h-full fill-none stroke-current stroke-2 text-muted-foreground'
                    viewBox='0 0 24 24'
                    xmlns='http://www.w3.org/2000/svg'
                  >
                    <path
                      d='M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm5 13.59L15.59 17 12 13.41 8.41 17 7 15.59 10.59 12 7 8.41 8.41 7 12 10.59 15.59 7 17 8.41 13.41 12 17 15.59z'
                    />
                  </svg>
                  
                  {/* Filled star (animated) */}
                  <div
                    className='absolute top-0 left-0 overflow-hidden h-full transition-all duration-300 ease-out'
                    style={{ width: `${getStarWidth(index)}%` }}
                  >
                    <svg
                      className='w-full h-full fill-current text-amber-400 stroke-current stroke-2'
                      viewBox='0 0 24 24'
                      xmlns='http://www.w3.org/2000/svg'
                    >
                      <path
                        d='M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm5 13.59L15.59 17 12 13.41 8.41 17 7 15.59 10.59 12 7 8.41 8.41 7 12 10.59 15.59 7 17 8.41 13.41 12 17 15.59z'
                      />
                    </svg>
                  </div>
                </div>
              </TooltipTrigger>
              <TooltipContent>
                <p>{hoverValue ?? value}</p>
              </TooltipContent>
            </Tooltip>
          ))}
          
          {showValue && (
            <span className='ml-2 text-sm font-medium text-foreground'>
              {currentValue.toFixed(1)}
            </span>
          )}
        </div>
      </TooltipProvider>
    )
  }
)

StarRating.displayName = 'StarRating'

export { StarRating }