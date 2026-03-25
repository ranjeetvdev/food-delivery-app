import CustomButton from "@/components/CustomButton";
import CustomInput from "@/components/CustomInput";
import { signIn } from "@/lib/appwrite";
import userAuthStore from "@/store/auth.store";
import * as Sentry from "@sentry/react-native";
import { Link, router } from "expo-router";
import { useState } from "react";
import { Alert, Text, View } from "react-native";

const SignIn = () => {
  const { fetchAuthenticatedUser } = userAuthStore();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [form, setForm] = useState({ email: "", password: "" });
  const { email, password } = form;

  const submit = async () => {
    if (!email || !password)
      return Alert.alert(
        "Error",
        "Please enter valid email address & password!",
      );

    setIsSubmitting(true);

    try {
      await signIn({ email: email.trim(), password });
      await fetchAuthenticatedUser();

      router.replace("/");
    } catch (error: any) {
      Alert.alert("Error", error.message);

      Sentry.captureException(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <View className="gap-10 p-5 mt-5 bg-white rounded-lg">
      <CustomInput
        label="Email"
        placeholder="Enter your email"
        value={email}
        onChangeText={(value) => setForm((prev) => ({ ...prev, email: value }))}
        keyboardType="email-address"
      />
      <CustomInput
        label="Password"
        placeholder="Enter your password"
        value={password}
        onChangeText={(value) =>
          setForm((prev) => ({ ...prev, password: value }))
        }
        secureTextEntry
      />
      <CustomButton title="Sign In" isLoading={isSubmitting} onPress={submit} />

      <View className="flex flex-row justify-center gap-2 mt-5">
        <Text className="text-gray-100 base-regular">
          Don&apos;t have an account?
        </Text>
        <Link href="/signup" className="text-primary base-bold">
          Sign Up
        </Link>
      </View>
    </View>
  );
};

export default SignIn;
