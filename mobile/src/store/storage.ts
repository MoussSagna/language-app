import AsyncStorage from "@react-native-async-storage/async-storage";
import { createJSONStorage } from "zustand/middleware";

/** Sauvegarde des stores sur le téléphone : la progression survit au redémarrage de l'app. */
export const persistStorage = createJSONStorage(() => AsyncStorage);
