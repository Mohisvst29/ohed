"use client";

import * as React from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const Select = React.forwardRef(
  ({ children, value, onValueChange, ...props }, ref) => {
    return (
      <div className="relative" ref={ref} {...props}>
        {React.Children.map(children, (child) => {
          if (child.type === SelectTrigger) {
            return React.cloneElement(child, { value, onValueChange });
          }
          if (child.type === SelectContent) {
            return React.cloneElement(child, { value, onValueChange });
          }
          return child;
        })}
      </div>
    );
  }
);
Select.displayName = "Select";

const SelectTrigger = React.forwardRef(
  ({ className, children, value, onValueChange, ...props }, ref) => {
    const [isOpen, setIsOpen] = React.useState(false);

    return (
      <>
        <button
          ref={ref}
          type="button"
          className={cn(
            "flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
            className
          )}
          onClick={() => setIsOpen(!isOpen)}
          {...props}
        >
          <span className="block truncate">{value || "اختر..."}</span>
          <ChevronDown className="h-4 w-4 opacity-50" />
        </button>
        {isOpen && (
          <div className="absolute z-50 w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg">
            {React.Children.map(children, (child) => {
              if (child.type === SelectContent) {
                return React.cloneElement(child, {
                  value,
                  onValueChange: (newValue) => {
                    onValueChange(newValue);
                    setIsOpen(false);
                  },
                });
              }
              return child;
            })}
          </div>
        )}
      </>
    );
  }
);
SelectTrigger.displayName = "SelectTrigger";

const SelectContent = React.forwardRef(
  ({ className, children, value, onValueChange, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "relative z-50 max-h-96 min-w-[8rem] overflow-hidden rounded-md border bg-popover text-popover-foreground shadow-md",
          className
        )}
        {...props}
      >
        <div className="p-1">
          {React.Children.map(children, (child) => {
            if (child.type === SelectItem) {
              return React.cloneElement(child, { value, onValueChange });
            }
            return child;
          })}
        </div>
      </div>
    );
  }
);
SelectContent.displayName = "SelectContent";

const SelectItem = React.forwardRef(
  (
    {
      className,
      children,
      value: itemValue,
      value: currentValue,
      onValueChange,
      ...props
    },
    ref
  ) => {
    return (
      <button
        ref={ref}
        type="button"
        className={cn(
          "relative flex w-full cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
          currentValue === itemValue && "bg-accent text-accent-foreground",
          className
        )}
        onClick={() => onValueChange && onValueChange(itemValue)}
        {...props}
      >
        {children}
      </button>
    );
  }
);
SelectItem.displayName = "SelectItem";

const SelectValue = React.forwardRef(
  ({ className, placeholder, ...props }, ref) => {
    return (
      <span ref={ref} className={cn("block truncate", className)} {...props}>
        {placeholder}
      </span>
    );
  }
);
SelectValue.displayName = "SelectValue";

export { Select, SelectTrigger, SelectContent, SelectItem, SelectValue };
