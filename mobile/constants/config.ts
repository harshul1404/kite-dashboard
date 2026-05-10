import Constants from "expo-constants";

const isAndroid = Constants.platform?.android != null;

export const BASE_URL = __DEV__
  ? `http://${isAndroid ? "10.0.2.2" : "localhost"}:3001/api`
  : "https://your-production-url/api";
