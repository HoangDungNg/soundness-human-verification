import type { PropsWithChildren } from "react"
import clsx from "clsx"

type TContainerProps = PropsWithChildren & {
  className?: string
}

export const Container = ({ className, children }: TContainerProps) => {
  return (
    <div className={clsx("max-w-screen-xl mx-auto", className)}>{children}</div>
  )
}
