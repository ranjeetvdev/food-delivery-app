import { Redirect } from "expo-router";
import React from "react";
const index = () => {
  const isAuthenticated = false;
  return <Redirect href={isAuthenticated ? "/(tabs)" : "/SignIn"} />;
};

export default index;
