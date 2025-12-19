import {Client, Account, Databases, Avatars, ID, Query} from "react-native-appwrite";
import {CreateUserPrams, SignInParams} from "@/type";

export const appwriteConfig = {
    endpoint: process.env.EXPO_PUBLIC_APPWRITE_ENDPOINT,
    platform: "com.shubh.minipahadganj",
    projectId: process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID,
    databaseId: "69429702002bc6058dc1",
    userCollectionId: "user"
}
export const client = new Client();

client
    .setEndpoint(appwriteConfig.endpoint!)
    .setProject(appwriteConfig.projectId!)
    .setPlatform(appwriteConfig.platform)

export const account = new Account(client);
export const databases = new Databases(client);
const avatars = new Avatars(client);

export const createUser = async ({email, password, name}: CreateUserPrams) => {
    try {
        console.log(email, name, password);
        const newAccount = await account.create(ID.unique(), email, password, name);
        if (!newAccount) {
            throw new Error("Account already exists");
        }
        await signIn({email, password});
        const avatarUrl = avatars.getInitialsURL(name);
        const newUser = databases.createDocument(appwriteConfig.databaseId, appwriteConfig.userCollectionId, ID.unique(), {
            accountId: newAccount.$id,
            email: email,
            name: name,
            avatar: avatarUrl
        });

        return newUser;
    } catch (error) {
        throw new Error(error as string)
    }

}
export const signIn = async ({email, password}: SignInParams) => {
    try {
        const session = await account.createEmailPasswordSession(email, password);
    } catch (error) {
        throw new Error(error as string);
    }
}
export const getCurrentUser = async()=>{
    try {
        const currentAccount = await account.get();
        if(!currentAccount){
            throw new Error("Account does not exist");
        }
        const currentUser = await databases.listDocuments(
            appwriteConfig.databaseId,
            appwriteConfig.userCollectionId,
            [Query.equal("accountId",currentAccount.$id)]
        );
        if(!currentUser) throw Error;

        return currentUser.documents[0];
    }
    catch (error) {
        console.log(error);
        throw new Error(error as string);
    }
}