import 'dotenv/config';

export default {
  expo: {
    name: 'YourAppName',
    slug: 'your-app-slug',
    version: '1.0.0',
    extra: {
      BASE_URL: process.env.BASE_URL,
    },
  },
};