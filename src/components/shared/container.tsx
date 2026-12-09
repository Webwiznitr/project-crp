import { cn } from "@/lib/utils";

// Page-width wrapper shared by the navbar and full-width sections so their edges line up.
export function Container({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "mx-auto w-full max-w-384 px-4 sm:px-6 lg:px-10",
        className
      )}
      {...props}
    />
  );
}
