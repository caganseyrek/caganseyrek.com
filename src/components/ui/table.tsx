import type { ComponentProps } from "react";

import { cn } from "cn";

export function Table({ className, ...props }: ComponentProps<"table">) {
  return (
    <div className="w-full min-w-0 overflow-x-auto">
      <table
        className={cn(
          "w-full border-separate border-spacing-0 rounded-lg border",
          "max-[800px]:w-max max-[800px]:max-w-200 max-[800px]:min-w-full",

          "[&_thead_tr_th]:p-2",
          "[&_thead_tr_th]:border-b",
          "[&_thead_tr_th]:box-border",
          "[&_thead_tr_th]:bg-container",
          "[&_thead_tr_th]:text-left",
          "[&_thead_tr_th]:text-foreground",
          "[&_thead_tr_th]:text-nowrap",

          "[&_tbody_tr_td]:p-2",
          "[&_tbody_tr_td]:box-border",
          "[&_tbody_tr_td_code]:text-nowrap",
          "[&_tbody_tr:nth-child(even)]:bg-container/65",
          "dark:[&_tbody_tr:nth-child(even)]:bg-container/40",

          "[&_tfoot_tr_th]:p-2",
          "[&_tfoot_tr_th]:border-t",
          "[&_tfoot_tr_th]:box-border",
          "[&_tfoot_tr_th]:bg-container",
          "[&_tfoot_tr_th]:text-left",
          "[&_tfoot_tr_th]:text-foreground",

          "[&_th:not(:last-child)]:border-r",
          "[&_td:not(:last-child)]:border-r",
          "[&_tr:not(:last-child)_td]:border-b",

          "[&:has(thead)_thead_th:first-child]:rounded-tl-[9px]",
          "[&:has(thead)_thead_th:last-child]:rounded-tr-[9px]",

          "[&:has(tfoot)_tfoot_th:first-child]:rounded-bl-[9px]",
          "[&:has(tfoot)_tfoot_th:last-child]:rounded-br-[9px]",

          "[&:not(:has(thead))_tbody_tr:first-child_td:first-child]:rounded-tl-[9px]",
          "[&:not(:has(thead))_tbody_tr:first-child_td:last-child]:rounded-tr-[9px]",

          "[&:not(:has(tfoot))_tbody_tr:last-child_td:first-child]:rounded-bl-[9px]",
          "[&:not(:has(tfoot))_tbody_tr:last-child_td:last-child]:rounded-br-[9px]",
          className,
        )}
        {...props}
      />
    </div>
  );
}

export function TableHeader({ ...props }: ComponentProps<"thead">) {
  return <thead {...props} />;
}

export function TableBody({ ...props }: ComponentProps<"tbody">) {
  return <tbody {...props} />;
}

export function TableFooter({ ...props }: ComponentProps<"tfoot">) {
  return <tfoot {...props} />;
}

export function TableRow({ ...props }: ComponentProps<"tr">) {
  return <tr {...props} />;
}

export function TableHeadCell({ ...props }: ComponentProps<"th">) {
  return <th {...props} />;
}

export function TableCell({ ...props }: ComponentProps<"td">) {
  return <td {...props} />;
}
