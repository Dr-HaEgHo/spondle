// hooks/useGoBack.ts
import { StackActions, useNavigation } from "@react-navigation/native";

export const useGoBack = () => {
  const navigation = useNavigation();

  const goBack = (count: number = 1) => {
    navigation.dispatch(StackActions.pop(count));
  };

  return { goBack };
};
