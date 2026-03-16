interface SvgIconProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string
  alt: string
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'custom'
  className?: string
}

export function SvgIcon({ 
  src, 
  alt, 
  size = 'md', 
  className = '', 
  ...props 
}: SvgIconProps) {
  
  // Pre-defined Tailwind sizing classes
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-6 h-6',
    lg: 'w-8 h-8',
    xl: 'w-12 h-12',
    custom: '' // Use className for custom sizing
  }

  return (
    <img 
      src={src} 
      alt={alt} 
      className={`object-contain ${sizeClasses[size]} ${className}`}
      {...props}
    />
  )
}
