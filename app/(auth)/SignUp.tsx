import CustomButton from "@/components/CustomButton";
import CustomInput from "@/components/CustomInput";
import { createUser } from "@/lib/appwrite";
import userAuthStore from "@/store/auth.store";
import { Link, router } from "expo-router";
import { useState } from "react";
import { Alert, Text, View } from "react-native";

const SignUp = () => {
  const { fetchAuthenticatedUser } = userAuthStore();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const { name, email, password } = form;

  const submit = async () => {
    if (!name || !email || !password)
      return Alert.alert("Error", "Please fill the detail in all fields!");

    setIsSubmitting(true);

    try {
      await createUser({ email: email.trim(), password, name: name.trim() });
      await fetchAuthenticatedUser();

      router.replace("/");
    } catch (error: any) {
      Alert.alert("Error", error.message);
    } finally {
      setIsSubmitting(false);
    }
  };
  return (
    <View className="gap-10 p-5 mt-5 bg-white rounded-lg">
      <CustomInput
        label="Full name"
        placeholder="Enter your full name"
        value={name}
        onChangeText={(value) => setForm((prev) => ({ ...prev, name: value }))}
      />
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

      <CustomButton title="Sign Up" isLoading={isSubmitting} onPress={submit} />

      <View className="flex flex-row justify-center gap-2 mt-5">
        <Text className="text-gray-100 base-regular">
          Already have an account?
        </Text>
        <Link href="/signin" className="text-primary base-bold">
          Sign In
        </Link>
      </View>
    </View>
  );
};

export default SignUp;
