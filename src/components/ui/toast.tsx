"use client";

import { Toast as ToastComponent } from "@base-ui/react/toast";
import { cn } from "cn";
import { XIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { FlexBox } from "@/components/ui/flexbox";

export const toaster = ToastComponent.createToastManager();
export const createToastManager = ToastComponent.createToastManager;
export const useToastManager = ToastComponent.useToastManager;

export function ToastProvider({
  children,
  toastManager = toaster,
  ...props
}: ToastComponent.Provider.Props) {
  return (
    <ToastComponent.Provider toastManager={toastManager} {...props}>
      {children}

      <ToastComponent.Portal>
        <ToastComponent.Viewport
          data-slot="toast-viewport"
          className={cn(
            "pointer-events-none fixed inset-x-4 bottom-4 z-50 mx-auto w-auto max-w-sm outline-none",
            "sm:right-4 sm:left-auto sm:mx-0 sm:w-full",
          )}>
          <ToastList />
        </ToastComponent.Viewport>
      </ToastComponent.Portal>
    </ToastComponent.Provider>
  );
}

function ToastList() {
  const { toasts } = ToastComponent.useToastManager();
  return (
    <>
      {toasts.map((toast) => (
        <ToastComponent.Root
          key={toast.id}
          toast={toast}
          className={cn(
            "group/toast bg-container h-(--height) w-full rounded-2xl border shadow-lg",
            "focus-visible:border-ring! focus-visible:ring-ring/50 outline-none select-none focus-visible:ring-[3px]",
            "pointer-events-auto absolute right-0 bottom-0 z-[calc(1000-var(--toast-index))] origin-bottom will-change-transform",

            "[--gap:0.75rem]",
            "[--height:var(--toast-frontmost-height,var(--toast-height))]",
            "[--offset-y:calc(var(--toast-offset-y)*-1+calc(var(--toast-index)*var(--gap)*-1)+var(--toast-swipe-movement-y))]",
            "[--peek:0.75rem]",
            "[--scale:calc(max(0,1-(var(--toast-index)*0.1)))]",
            "[--shrink:calc(1-var(--scale))]",
            "after:absolute",
            "after:top-full",
            "after:left-0",
            "after:h-[calc(var(--gap)+1px)]",
            "after:w-full",
            "after:content-['']",
            "transform-[translateX(var(--toast-swipe-movement-x))_translateY(calc(var(--toast-swipe-movement-y)-(var(--toast-index)*var(--peek))-(var(--shrink)*var(--height))))_scale(var(--scale))]",
            "[transition:transform_500ms_cubic-bezier(0.22,1,0.36,1),opacity_500ms,height_150ms]",
            "data-limited:opacity-0",
            "data-expanded:h-(--toast-height)",
            "data-expanded:transform-[translateX(var(--toast-swipe-movement-x))_translateY(var(--offset-y))]",
            "data-starting-style:transform-[translateY(150%)]",
            "[&[data-ending-style]:not([data-limited]):not([data-swipe-direction])]:transform-[translateY(150%)]",
            "data-ending-style:data-[swipe-direction=down]:transform-[translateY(calc(var(--toast-swipe-movement-y)+150%))]",
            "data-ending-style:data-[swipe-direction=left]:transform-[translateX(calc(var(--toast-swipe-movement-x)-150%))_translateY(var(--offset-y))]",
            "data-ending-style:data-[swipe-direction=right]:transform-[translateX(calc(var(--toast-swipe-movement-x)+150%))_translateY(var(--offset-y))]",
            "data-ending-style:data-[swipe-direction=up]:transform-[translateY(calc(var(--toast-swipe-movement-y)-150%))]",
            "data-expanded:data-ending-style:data-[swipe-direction=down]:transform-[translateY(calc(var(--toast-swipe-movement-y)+150%))]",
            "data-expanded:data-ending-style:data-[swipe-direction=left]:transform-[translateX(calc(var(--toast-swipe-movement-x)-150%))_translateY(var(--offset-y))]",
            "data-expanded:data-ending-style:data-[swipe-direction=right]:transform-[translateX(calc(var(--toast-swipe-movement-x)+150%))_translateY(var(--offset-y))]",
            "data-expanded:data-ending-style:data-[swipe-direction=up]:transform-[translateY(calc(var(--toast-swipe-movement-y)-150%))]",
          )}>
          <ToastComponent.Content
            data-slot="toast-content"
            className={cn(
              "flex h-full items-center gap-3 overflow-hidden p-4 transition-opacity duration-250",
              "ease-[cubic-bezier(0.22,1,0.36,1)]",
              "data-behind:opacity-0",
              "data-expanded:opacity-100",
            )}>
            <FlexBox direction="column" className="min-w-0 gap-1">
              <ToastComponent.Title className="text-foreground font-medium" />
              <ToastComponent.Description className="text-sm" />
            </FlexBox>

            <FlexBox className="w-fit gap-1">
              <ToastComponent.Action
                data-slot="toast-action"
                render={<Button variant="containerItemOutline" />}
                className="shrink-0"
              />

              <ToastComponent.Close
                aria-label="Close toast"
                render={<Button variant="containerItem" size="icon" />}
                className={cn(
                  "text-muted-foreground hover:text-foreground relative shrink-0",
                  "after:absolute after:-inset-2 after:content-['']",
                )}>
                <XIcon aria-hidden="true" />
              </ToastComponent.Close>
            </FlexBox>
          </ToastComponent.Content>
        </ToastComponent.Root>
      ))}
    </>
  );
}
