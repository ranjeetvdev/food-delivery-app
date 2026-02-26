import { CreateUserParams, SignInParams } from "@/type";
import {
  Account,
  Avatars,
  Client,
  Databases,
  ID,
  Query,
} from "react-native-appwrite";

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
const avatars = new Avatars(client);

export const createUser = async ({
  email,
  password,
  name,
}: CreateUserParams) => {
  try {
    const newAccount = await account.create(ID.unique(), email, password, name);
    if (!newAccount) throw Error;

    await signIn({ email, password });

    const avatarUrl = avatars.getInitials(name);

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
    throw new Error(error as string);
  }
};

export const signIn = async ({ email, password }: SignInParams) => {
  try {
    await account.createEmailPasswordSession(email, password);
  } catch (error) {
    console.error("Error signing in:", error);
    throw new Error(error as string);
  }
};

export const getCurrentUser = async () => {
  try {
    const currentAccount = await account.get();
    if (!currentAccount) throw Error("No authenticated user");

    const currentUser = await databases.listDocuments(
      databaseId!,
      userCollectionId!,
      [Query.equal("accountId", currentAccount.$id)],
    );

    const firstUser = currentUser.documents[0];

    if (!firstUser) throw Error("No user found");
    return firstUser;
  } catch (error) {
    console.log(error);
    throw new Error(error as string);
  }
};
