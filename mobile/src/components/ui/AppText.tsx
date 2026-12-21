import { Text, type TextProps } from "react-native";

type Variant = "hero" | "title" | "korean-xl" | "body" | "caption";
type Weight = "regular" | "medium" | "semibold" | "bold";

const variantClass: Record<Variant, string> = {
  hero: "text-[34px] leading-[40px]",
  title: "text-xl",
  "korean-xl": "text-[40px] leading-[48px]",
  body: "text-base leading-6",
  caption: "text-[13px] leading-[18px]",
};

const weightClass: Record<Weight, string> = {
  regular: "font-inter",
  medium: "font-inter-medium",
  semibold: "font-inter-semibold",
  bold: "font-inter-bold",
};

/** Le coréen utilise la police système (Inter n'a pas de hangeul). */
const koreanWeightClass: Record<Weight, string> = {
  regular: "font-normal",
  medium: "font-medium",
  semibold: "font-semibold",
  bold: "font-bold",
};

type Props = TextProps & {
  variant?: Variant;
  weight?: Weight;
  /** true pour un texte en coréen. */
  korean?: boolean;
  className?: string;
};

/** Seul composant texte de l'app : il applique la typo de agent/design.md. */
export function AppText({ variant = "body", weight = "regular", korean = false, className = "", ...rest }: Props) {
  const font = korean ? koreanWeightClass[weight] : weightClass[weight];
  return <Text className={`text-ink ${variantClass[variant]} ${font} ${className}`} {...rest} />;
}
