/* any turns checking off for that value, and values read from it can lose
   their checks too. One escape can therefore hide errors in later code.

   Button props come from our own code, so TypeScript can check both sides
   of the call. A typed server response is still an assumption about outside
   data, so that component is not protected equally. It needs runtime
   validation before trusting what the server actually sent. */

/* Actual TypeScript diagnostics from temporary examples, then fixed.

Badge: Invalid variant:
import Badge from './components/Badge'
export const example = <Badge variant="purple">Nope</Badge>
src/__typecheck_probe.tsx(2,31): error TS2322: Type '"purple"' is not assignable to type 'BadgeVariant'.

Badge: Misspelled prop:
import Badge from './components/Badge'
export const example = <Badge variant="info" varient="success">Nope</Badge>
src/__typecheck_probe.tsx(2,46): error TS2322: Type '{ children: string; variant: "info"; varient: string; }' is not assignable to type 'IntrinsicAttributes & BadgeProps'.
  Property 'varient' does not exist on type 'IntrinsicAttributes & BadgeProps'. Did you mean 'variant'?

Badge: Missing children:
import Badge from './components/Badge'
export const example = <Badge variant="info" />
src/__typecheck_probe.tsx(2,25): error TS2322: Type '{ variant: "info"; }' is not assignable to type 'IntrinsicAttributes & BadgeProps'.
  Property 'children' is missing in type '{ variant: "info"; }' but required in type 'BadgeBaseProps'.

Badge: String click handler:
import Badge from './components/Badge'
export const example = <Badge variant="info" onClick="handleBadge">Nope</Badge>
src/__typecheck_probe.tsx(2,46): error TS2322: Type 'string' is not assignable to type 'MouseEventHandler<HTMLSpanElement>'.

Badge: Icon without label:
import Badge from './components/Badge'
export const example = <Badge variant="info" icon={<span>!</span>}>Nope</Badge>
src/__typecheck_probe.tsx(2,25): error TS2322: Type '{ children: string; variant: "info"; icon: Element; }' is not assignable to type 'IntrinsicAttributes & BadgeProps'.
  Property 'iconLabel' is missing in type '{ children: string; variant: "info"; icon: Element; }' but required in type '{ icon: ReactElement<unknown, string | JSXElementConstructor<any>>; iconLabel: string; }'.
*/

import type {ComponentPropsWithoutRef, ReactElement, ReactNode} from 'react'
import cx from 'classnames'
import {twMerge} from 'tailwind-merge'

type BadgeVariant = 'info' | 'success' | 'warning'
type BadgeSize = 'sm' | 'md' | 'lg'

interface BadgeBaseProps extends ComponentPropsWithoutRef<'span'> {
  children: ReactNode
  variant: BadgeVariant
  size?: BadgeSize
}

// Two optional props would also allow an icon without its label. This union
// permits an icon and label together, or neither. The never properties reject
// props that belong to the other branch.
type BadgeIconProps =
  | {icon: ReactElement; iconLabel: string}
  | {icon?: never; iconLabel?: never}

type BadgeProps = BadgeBaseProps & BadgeIconProps

const Badge = (props: BadgeProps) => {
  const {children, variant, size = 'md', icon, iconLabel, className, ...otherProps} = props
  const classes = twMerge(cx('inline-flex items-center gap-1.5 rounded-full font-medium', {
    'bg-blue-100 text-blue-900': variant === 'info',
    'bg-green-100 text-green-900': variant === 'success',
    'bg-orange-100 text-orange-900': variant === 'warning',
    'px-2 py-0.5 text-xs': size === 'sm',
    'px-3 py-1 text-sm': size === 'md',
    'px-4 py-1.5 text-base': size === 'lg',
  }), className)

  return (
    <span {...otherProps} className={classes}>
      {icon && <span role="img" aria-label={iconLabel} className="inline-flex">{icon}</span>}
      {children}
    </span>
  )
}

export default Badge

// The any in the copied diagnostic is from React's library type, not a type
// annotation in this project; I kept it to preserve the actual error text.
