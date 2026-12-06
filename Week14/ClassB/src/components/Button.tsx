import type {ComponentPropsWithoutRef, ReactNode} from 'react'
import cx from 'classnames'
import {twMerge} from 'tailwind-merge'

// One variant replaces five independent booleans. Two colours can no longer
// be selected at once, so the runtime count and warning are unnecessary.
type Variant = 'primary' | 'secondary' | 'success' | 'warning' | 'danger'

interface ButtonProps extends ComponentPropsWithoutRef<'button'> {
  children: ReactNode
  variant?: Variant
  rounded?: boolean
  outline?: boolean
}

const Button = (props: ButtonProps) => {
  const {children, variant = 'primary', rounded, outline, className, ...otherProps} = props
  const classes = twMerge(cx('flex items-center gap-2 border px-8 py-3 disabled:cursor-not-allowed disabled:opacity-50', {
    'bg-blue-500 border-blue-500 text-white': variant === 'primary',
    'bg-gray-900 border-gray-900 text-white': variant === 'secondary',
    'bg-green-500 border-green-500 text-white': variant === 'success',
    'bg-orange-400 border-orange-500 text-white': variant === 'warning',
    'bg-red-600 border-red-600 text-white': variant === 'danger',
    'rounded-full': rounded,
    'bg-white': outline,
    'text-blue-500': outline && variant === 'primary',
    'text-gray-900': outline && variant === 'secondary',
    'text-green-500': outline && variant === 'success',
    'text-orange-500': outline && variant === 'warning',
    'text-red-600': outline && variant === 'danger',
  }), className)

  return <button {...otherProps} className={classes}>{children}</button>
}

export default Button

/* Actual TypeScript diagnostics from temporary examples, then fixed.

Button: Invalid variant:
import Button from './components/Button'
export const example = <Button variant="purple">Nope</Button>
src/__typecheck_probe.tsx(2,32): error TS2322: Type '"purple"' is not assignable to type 'Variant | undefined'.

Button: Misspelled prop:
import Button from './components/Button'
export const example = <Button varient="danger">Nope</Button>
src/__typecheck_probe.tsx(2,32): error TS2322: Type '{ children: string; varient: string; }' is not assignable to type 'IntrinsicAttributes & ButtonProps'.
  Property 'varient' does not exist on type 'IntrinsicAttributes & ButtonProps'. Did you mean 'variant'?

Button: Missing children:
import Button from './components/Button'
export const example = <Button variant="success" />
src/__typecheck_probe.tsx(2,25): error TS2741: Property 'children' is missing in type '{ variant: "success"; }' but required in type 'ButtonProps'.

Button: String click handler:
import Button from './components/Button'
export const example = <Button onClick="handleBuy">Nope</Button>
src/__typecheck_probe.tsx(2,32): error TS2322: Type 'string' is not assignable to type 'MouseEventHandler<HTMLButtonElement>'.

Number inference:
export const example = (7).toUpperCase()
src/__typecheck_probe.tsx(1,28): error TS2339: Property 'toUpperCase' does not exist on type '7'.
*/
