"use client"

import { useState, type ReactNode } from "react"
import { Button, type ButtonProps } from "@/components/ui/button"
import { OrderDialog } from "@/components/ui/order-dialog"

interface OrderButtonProps extends Omit<ButtonProps, "as" | "href" | "onClick" | "type"> {
  dialogTitle?: string
  dialogDescription?: string
}

export function OrderButton({
  dialogTitle,
  dialogDescription,
  children,
  ...props
}: OrderButtonProps) {
  const [open, setOpen] = useState(false)

  return (
    <>
      <Button
        {...props}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => setOpen(true)}
      >
        {children}
      </Button>

      {open && (
        <OrderDialog
          onClose={() => setOpen(false)}
          title={dialogTitle}
          description={dialogDescription}
        />
      )}
    </>
  )
}

interface OrderTriggerProps {
  children: ReactNode
  className?: string
  dialogTitle?: string
  dialogDescription?: string
}

export function OrderTrigger({
  children,
  className,
  dialogTitle,
  dialogDescription,
}: OrderTriggerProps) {
  const [open, setOpen] = useState(false)

  return (
    <>
      <button
        type="button"
        className={className}
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => setOpen(true)}
      >
        {children}
      </button>

      {open && (
        <OrderDialog
          onClose={() => setOpen(false)}
          title={dialogTitle}
          description={dialogDescription}
        />
      )}
    </>
  )
}
