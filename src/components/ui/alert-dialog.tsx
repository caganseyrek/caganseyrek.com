"use client";

import type { ReactElement } from "react";

import { AlertDialog as AlertDialogComponent } from "@base-ui/react/alert-dialog";
import { cn } from "cn";

import { Button } from "@/components/ui/button";
import { FlexBox } from "@/components/ui/flexbox";

export const createHandle = AlertDialogComponent.createHandle;

export function AlertDialog({ ...props }: AlertDialogComponent.Root.Props) {
  return <AlertDialogComponent.Root {...props} />;
}

export function AlertDialogTrigger({ ...props }: AlertDialogComponent.Trigger.Props) {
  return <AlertDialogComponent.Trigger {...props} />;
}

interface IAlertDialogContentProps extends AlertDialogComponent.Popup.Props {
  actionButton: ReactElement;
  expandButtons?: boolean;
}

export function AlertDialogContent({
  actionButton,
  expandButtons,
  className,
  children,
  ...props
}: IAlertDialogContentProps) {
  return (
    <AlertDialogComponent.Portal>
      <AlertDialogComponent.Backdrop
        className={cn(
          "fixed inset-0 isolate z-50 bg-black/10 duration-100",
          "data-open:animate-in data-open:fade-in-0",
          "data-closed:animate-out data-closed:fade-out-0",
          "supports-backdrop-filter:backdrop-blur-xs",
        )}
      />
      <AlertDialogComponent.Popup
        className={cn(
          "group/alert-dialog-content fixed top-1/2 left-1/2 z-50 -translate-x-1/2 -translate-y-1/2",
          "bg-container grid w-full max-w-xs rounded-xl border duration-100 outline-none",
          "data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95",
          "data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95",
          className,
        )}
        {...props}>
        <FlexBox className="p-3">{children}</FlexBox>

        <FlexBox
          className={cn(
            "gap-2 rounded-b-[11px] border-t p-3 [&_button]:rounded-md",
            expandButtons && "[&_button]:w-[calc((100%-8px)/2)]",
          )}>
          <AlertDialogComponent.Close render={<Button variant="destructive">Cancel</Button>} />
          {actionButton}
        </FlexBox>
      </AlertDialogComponent.Popup>
    </AlertDialogComponent.Portal>
  );
}

export function AlertDialogTitle({ className, ...props }: AlertDialogComponent.Title.Props) {
  return (
    <AlertDialogComponent.Title
      className={cn("text-foreground font-medium", className)}
      {...props}
    />
  );
}

export function AlertDialogDescription({
  className,
  ...props
}: AlertDialogComponent.Description.Props) {
  return <AlertDialogComponent.Description className={cn("text-sm", className)} {...props} />;
}
