import {
  Bot,
  Cloud,
  Code2,
  type LucideProps,
  Palette,
  ShoppingBag,
  Smartphone,
} from "lucide-react";

type ServiceIconProps = LucideProps & {
  icon: string;
};

export function ServiceIcon({
  icon,
  ...props
}: ServiceIconProps) {
  switch (icon) {
    case "Bot":
      return <Bot {...props} />;
    case "Cloud":
      return <Cloud {...props} />;
    case "Palette":
      return <Palette {...props} />;
    case "ShoppingBag":
      return <ShoppingBag {...props} />;
    case "Smartphone":
      return <Smartphone {...props} />;
    case "Code2":
    default:
      return <Code2 {...props} />;
  }
}
