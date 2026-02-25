import userAuthStore from "@/store/auth.store";
import { Redirect } from "expo-router";
import React from "react";
const index = () => {
  const { isAuthenticated } = userAuthStore();
  console.log("Is Authenticated -", isAuthenticated);

  return <Redirect href={isAuthenticated ? "/(tabs)" : "/SignIn"} />;
};

export default index;
