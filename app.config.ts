import "dotenv/config";

export default {
  expo: {
    name: "spondle",
    slug: "spondle",
    version: "1.0.0",
    extra: {
      BASE_URL: process.env.BASE_URL,
      eas: {
        projectId: "242b0eaa-189d-4ad5-aca4-62105fee7c2d",
      },
    },
    android: {
      package: "com.parentco.spondle",
    },
    ios: {
      bundleIdentifier: "com.parentco.spondle",
    },
  },
};
