
interface AvatarProps {
  src: string
  alt: string
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

export function Avatar({ src, alt, size = 'md', className = '' }: AvatarProps) {
  let sizeClasses = 'w-8 h-8'
  
  if (size === 'sm') {
    sizeClasses = 'w-6 h-6'
  } else if (size === 'md') {
    sizeClasses = 'w-8 h-8'
  } else if (size === 'lg') {
    sizeClasses = 'w-12 h-12'
  }

  return (
    <img 
      src={src}
      alt={alt}
      className={`${sizeClasses} rounded-full object-cover border border-gray-200 ${className}`}
      onError={(e) => {
        e.currentTarget.src = `https://sleepercdn.com/avatars/thumbs/${src.split('/').pop() || 'default'}`
      }}
    />
  )
}