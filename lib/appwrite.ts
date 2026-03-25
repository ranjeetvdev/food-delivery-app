import { CreateUserParams, SignInParams } from "@/type";
import { Account, Client, Databases, ID, Query } from "react-native-appwrite";

export const appwriteConfig = {
  endpoint: process.env.EXPO_PUBLIC_APPWRITE_ENDPOINT,
  platform: process.env.EXPO_PUBLIC_APP_PLATFORM,
  projectId: process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID,
  databaseId: process.env.EXPO_PUBLIC_DATABASE_ID,
  userCollectionId: process.env.EXPO_PUBLIC_USER_COLLECTION_ID,
};

const { endpoint, platform, projectId, databaseId, userCollectionId } =
  appwriteConfig;

export const client = new Client();

client.setEndpoint(endpoint!).setProject(projectId!).setPlatform(platform!);

export const account = new Account(client);
export const databases = new Databases(client);

export const createUser = async ({
  email,
  password,
  name,
}: CreateUserParams) => {
  try {
    const newAccount = await account.create(ID.unique(), email, password, name);
    if (!newAccount) throw Error;

    await account.createEmailPasswordSession(email, password);

    const avatarUrl = `${process.env.EXPO_PUBLIC_APPWRITE_ENDPOINT}/avatars/initials?project=${process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID}&name=${encodeURIComponent(
      name.trim(),
    )}`;

    return await databases.createDocument(
      databaseId!,
      userCollectionId!,
      ID.unique(),
      {
        email,
        name,
        accountId: newAccount.$id,
        avatar: avatarUrl,
      },
    );
  } catch (error) {
    console.error("Error creating user:", error);
    throw new Error((error as any)?.message || "Something went wrong");
  }
};

export const signIn = async ({ email, password }: SignInParams) => {
  try {
    await account.deleteSession("current").catch(() => {});

    const loginUser = await account.createEmailPasswordSession(email, password);
    console.log("Current loggedIn user -", JSON.stringify(loginUser, null, 2));
    return loginUser;
  } catch (error: any) {
    console.error("Error signing in:", error);
    throw new Error(error?.message || "Login failed");
  }
};

export const getCurrentUser = async () => {
  try {
    const currentAccount = await account.get();

    const currentUser = await databases.listDocuments(
      databaseId!,
      userCollectionId!,
      [Query.equal("accountId", currentAccount.$id)],
    );

    return currentUser.documents[0] || null;
  } catch (error: any) {
    if (error?.code === 401) {
      // No active session
      return null;
    }

    console.error("getCurrentUser error:", error);
    throw error;
  }
};

export const logout = async () => {
  await account.deleteSession("current");
  console.log("User logged out successfully");
};
