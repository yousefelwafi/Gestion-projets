import * as Icons from "lucide-react";

export default function Icon({
  name,
  size = 24,
  color = "currentColor",
  strokeWidth = 2,
  className = ""
}) {
  const LucideIcon = Icons[name];

  if (!LucideIcon) {
    console.error(`Icon "${name}" does not exist`);
    return null;
  }

  return (
    <LucideIcon
      size={size}
      color={color}
      strokeWidth={strokeWidth}
      className={className}
    />
  );
}