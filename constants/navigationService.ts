import { RelativePathString, Router } from 'expo-router';

class NavigationService {
  private router: Router | null = null;

  setRouter(router: Router) {
    this.router = router;
  }

  navigate(name: string, params?: Record<string, any>) {
    if (this.router) {
      this.router.push({ pathname: name as RelativePathString, params });
    } else {
      console.warn('Router is not set');
    }
  }

  replace(name: string, params?: Record<string, any>) {
    if (this.router) {
      this.router.replace({ pathname: name as RelativePathString, params });
    } else {
      console.warn('Router is not set');
    }
  }

  // Add other navigation methods as needed (e.g., goBack, pop, etc.)
}

export default new NavigationService();