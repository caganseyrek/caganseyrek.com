"use client";

import { Dialog as DialogComponent } from "@base-ui/react/dialog";
import { cn } from "cn";
import { XIcon } from "lucide-react";

import { Button } from "@/components/ui/button";

export function Dialog({ ...props }: DialogComponent.Root.Props) {
  return <DialogComponent.Root data-slot="dialog" {...props} />;
}

export function DialogTrigger({ ...props }: DialogComponent.Trigger.Props) {
  return <DialogComponent.Trigger data-slot="dialog-trigger" {...props} />;
}

interface IDialogContentProps extends DialogComponent.Popup.Props {
  asSheet?: "left" | "right";
}

export function DialogContent({ asSheet, className, children, ...props }: IDialogContentProps) {
  return (
    <DialogComponent.Portal>
      <DialogComponent.Backdrop
        className={cn(
          "fixed inset-0 isolate z-50 bg-black/10 duration-100",
          "supports-backdrop-filter:backdrop-blur-xs",
          "data-open:animate-in data-open:fade-in-0",
          "data-closed:animate-out data-closed:fade-out-0",
        )}
      />
      <DialogComponent.Popup
        data-slot="dialog-content"
        {...(asSheet && { "data-side": asSheet })}
        className={cn(
          "bg-container fixed z-50 gap-4 rounded-xl border p-4",
          asSheet
            ? cn(
                "m-3 h-[calc(100%-24px)] w-3/4 shadow-lg sm:max-w-sm",
                "inset-y-0 bg-clip-padding transition duration-200 ease-in-out",

                "data-ending-style:opacity-0",
                "data-starting-style:opacity-0",

                "data-[side=left]:left-0",
                "data-[side=left]:data-ending-style:-translate-x-10",
                "data-[side=left]:data-starting-style:-translate-x-10",

                "data-[side=right]:right-0",
                "data-[side=right]:data-ending-style:translate-x-10",
                "data-[side=right]:data-starting-style:translate-x-10",
                className,
              )
            : cn(
                "top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2",
                "grid w-full max-w-[calc(100%-2rem)] duration-100 outline-none sm:max-w-md",

                "data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95",
                "data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95",
                className,
              ),
        )}
        {...props}>
        <DialogComponent.Close
          className="absolute top-3 right-3"
          render={
            <Button variant="containerItem" rounded="small" size="icon" className="size-6">
              <XIcon /> <span className="sr-only">Close</span>
            </Button>
          }
        />

        {children}
      </DialogComponent.Popup>
    </DialogComponent.Portal>
  );
}

export function DialogTitle({ className, ...props }: DialogComponent.Title.Props) {
  return (
    <DialogComponent.Title className={cn("text-foreground font-medium", className)} {...props} />
  );
}

export function DialogDescription({ className, ...props }: DialogComponent.Description.Props) {
  return <DialogComponent.Description className={cn("text-sm", className)} {...props} />;
}
