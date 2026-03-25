import CustomHeader from "@/components/CustomHeader";
import { images } from "@/constants";
import { logout } from "@/lib/appwrite";
import userAuthStore from "@/store/auth.store";
import { router } from "expo-router";
import {
  ActivityIndicator,
  FlatList,
  Image,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const Profile = () => {
  const { user, setLoading, setUser, isLoading, setIsAuthenticated } =
    userAuthStore();

  const handleLogout = async () => {
    setLoading(true);

    try {
      await logout();
      setUser(null);
      setIsAuthenticated(false);
      router.replace("/(auth)/signin");
    } catch (error: any) {
      console.error("Logout failed:", error.message);
    } finally {
      setLoading(false);
    }
  };

  const profileData = [
    {
      id: "1",
      label: "Full Name",
      value: user?.name,
      icon: images.user,
    },
    {
      id: "2",
      label: "Email",
      value: user?.email,
      icon: images.envelope,
    },
    {
      id: "3",
      label: "Phone number",
      value: "+91 7387496235",
      icon: images.phone,
    },
    {
      id: "4",
      label: "Address 1 - (Home)",
      value: "Mundhwa, Pune, Maharashtra - 411036",
      icon: images.location,
    },
    {
      id: "5",
      label: "Address 2 - (Work)",
      value: "Ravet, Pune, Maharashtra - 412101",
      icon: images.location,
    },
  ];

  return (
    <SafeAreaView className="h-full bg-white">
      <FlatList
        data={profileData}
        keyExtractor={(item) => item.id}
        contentContainerClassName="px-5 pb-32 pt-5"
        ListHeaderComponent={() => (
          <>
            <CustomHeader title="Profile" />

            {/* Avatar Section */}
            <View className="items-center mt-6 mb-28">
              <View className="relative">
                <Image
                  source={
                    user?.avatar
                      ? {
                          uri: user.avatar,
                        }
                      : images.avatar
                  }
                  className="rounded-full size-28"
                />

                <TouchableOpacity className="absolute bottom-0 right-0 p-2 rounded-full bg-primary">
                  <Image
                    source={images.pencil}
                    className="size-4"
                    resizeMode="contain"
                    tintColor="#fff"
                  />
                </TouchableOpacity>
              </View>
            </View>
          </>
        )}
        renderItem={({ item }) => (
          <View className="flex-row gap-5 pb-5 pl-3">
            <View className="flex items-center justify-center">
              <Image
                source={item.icon}
                className="mt-1 size-6"
                resizeMode="contain"
                tintColor="#FF9C01"
              />
            </View>

            <View className="flex-1">
              <Text className="text-sm text-gray-400">{item.label}</Text>
              <Text className="mt-1 base-semibold text-dark-100">
                {item.value}
              </Text>
            </View>
          </View>
        )}
        ListFooterComponent={() => (
          <>
            <View>
              <View className="gap-4 mt-8">
                <TouchableOpacity className="items-center py-3 border rounded-full border-primary">
                  <Text className="text-primary base-semibold">
                    Edit Profile
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  className="flex-row items-center justify-center gap-2 py-3 border border-red-300 rounded-full"
                  onPress={handleLogout}
                >
                  {isLoading ? (
                    <ActivityIndicator size="small" color="white" />
                  ) : (
                    <>
                      <Image
                        source={images.logout}
                        className="size-6"
                        resizeMode="contain"
                      />
                      <Text className="text-red-400 base-semibold">Logout</Text>
                    </>
                  )}
                </TouchableOpacity>
              </View>
            </View>
          </>
        )}
      />
    </SafeAreaView>
  );
};

export default Profile;
