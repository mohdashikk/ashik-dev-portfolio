type IconProps = { size?: number; stroke?: string; strokeWidth?: number }

const base = (size: number, stroke: string, strokeWidth: number) => ({
  width: size,
  height: size,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke,
  strokeWidth,
  'aria-hidden': true,
})

export const FolderIcon = ({ size = 16, stroke = 'currentColor', strokeWidth = 2 }: IconProps) => (
  <svg {...base(size, stroke, strokeWidth)}><path d="M3 7h6l2 2h10v10H3z" /></svg>
)

export const TerminalIcon = ({ size = 24, stroke = 'currentColor', strokeWidth = 2 }: IconProps) => (
  <svg {...base(size, stroke, strokeWidth)}><path d="M4 7l5 5-5 5M12 18h8" /></svg>
)

export const UserIcon = ({ size = 24, stroke = 'currentColor', strokeWidth = 2 }: IconProps) => (
  <svg {...base(size, stroke, strokeWidth)}><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4 4-6 8-6s8 2 8 6" /></svg>
)

export const MailIcon = ({ size = 24, stroke = 'currentColor', strokeWidth = 2 }: IconProps) => (
  <svg {...base(size, stroke, strokeWidth)}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></svg>
)

export const SparkIcon = ({ size = 18, stroke = 'currentColor', strokeWidth = 2 }: IconProps) => (
  <svg {...base(size, stroke, strokeWidth)}><path d="M12 3l2.2 5.8L20 11l-5.8 2.2L12 19l-2.2-5.8L4 11l5.8-2.2z" /></svg>
)

export const ArrowIcon = ({ size = 18, stroke = 'currentColor', strokeWidth = 2.2 }: IconProps) => (
  <svg {...base(size, stroke, strokeWidth)}><path d="M5 12h14M13 6l6 6-6 6" /></svg>
)
