import Ionicons from "@expo/vector-icons/Ionicons";
import { View } from "react-native";
import { colors } from "@/theme/colors";

/** Avatar de Claude. Remplaçable par une image dans assets/images. */
export function Avatar({ size = 36 }: { size?: number }) {
  return (
    <View style={{ width: size, height: size }} className="items-center justify-center rounded-full bg-primary-soft">
      <Ionicons name="sparkles" size={size * 0.5} color={colors.primary} />
    </View>
  );
}
