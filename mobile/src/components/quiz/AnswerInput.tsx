import { TextInput } from "react-native";
import { colors } from "@/theme/colors";

type Props = {
  value: string;
  onChangeText: (text: string) => void;
  onSubmit: () => void;
  placeholder: string;
  /** Après correction, le champ est bloqué et coloré. */
  result?: "correct" | "wrong";
};

/** Champ de réponse libre, dans le style des options d'interro. */
export function AnswerInput({ value, onChangeText, onSubmit, placeholder, result }: Props) {
  const border = result === "correct" ? "border-success bg-success-soft" : result === "wrong" ? "border-danger bg-danger-soft" : "border-line bg-white";
  return (
    <TextInput
      value={value}
      onChangeText={onChangeText}
      onSubmitEditing={onSubmit}
      editable={result === undefined}
      placeholder={placeholder}
      placeholderTextColor={colors.muted}
      autoCapitalize="none"
      autoCorrect={false}
      returnKeyType="done"
      className={`h-14 min-w-0 rounded-2xl border-2 px-4 text-lg text-ink ${border}`}
    />
  );
}
