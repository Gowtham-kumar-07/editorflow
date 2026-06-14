import { cn } from "@/utils/cn";
import { getInitials } from "@/utils/formatters";

interface AvatarProps {
  name: string | null | undefined;
  src?: string | null;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const sizeMap = {
  sm: "h-7 w-7 text-xs",
  md: "h-9 w-9 text-sm",
  lg: "h-11 w-11 text-base",
};

function Avatar({ name, src, size = "md", className }: AvatarProps) {
  if (src) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={src}
        alt={name ?? "User avatar"}
        className={cn(
          "rounded-full object-cover ring-1 ring-border",
          sizeMap[size],
          className,
        )}
      />
    );
  }

  return (
    <span
      className={cn(
        "inline-flex items-center justify-center rounded-full bg-primary/20 font-semibold text-primary ring-1 ring-primary/30",
        sizeMap[size],
        className,
      )}
      aria-label={name ?? "User"}
    >
      {getInitials(name)}
    </span>
  );
}

export { Avatar };
export type { AvatarProps };
