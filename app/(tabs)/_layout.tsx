import { Redirect, Slot } from "expo-router";

const Layout = () => {
  const isAuthenticated = false;

  if (!isAuthenticated) {
    return <Redirect href="/SignIn" />;
  }

  return <Slot />;
};

export default Layout;
