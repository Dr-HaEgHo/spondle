// constants/navigationService.ts
import { router } from 'expo-router';

const navigationService = {
  replace: (path: string) => {
    router.replace(path);
  },
  navigate: (path: string) => {
    router.push(path);
  },
  back: () => {
    router.back();
  },
};

export default navigationService;
