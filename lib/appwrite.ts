import {Client, Account, Databases, Avatars, ID, Query, Storage} from "react-native-appwrite";
import {CreateUserPrams, GetMenuParams, SignInParams} from "@/type";
import {setUser} from "@sentry/core";

export const appwriteConfig = {
    endpoint: process.env.EXPO_PUBLIC_APPWRITE_ENDPOINT,
    platform: "com.shubh.minipahadganj",
    projectId: process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID,
    databaseId: "69429702002bc6058dc1",
    bucketId: "69468dcb002a503739cb",
    userCollectionId: "user",
    categoriesCollectionId: "categories",
    menuCollectionId: "menu",
    customizationsCollectionId: "customizations",
    menuCustomizationsCollectionId: "menu_customizations",
}
export const client = new Client();

client
    .setEndpoint(appwriteConfig.endpoint!)
    .setProject(appwriteConfig.projectId!)
    .setPlatform(appwriteConfig.platform)

export const account = new Account(client);
export const databases = new Databases(client);
export const storage = new Storage(client);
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
export const getCurrentUser = async () => {
    try {
        const currentAccount = await account.get();
        if (!currentAccount) {
            throw new Error("Account does not exist");
        }
        const currentUser = await databases.listDocuments(
            appwriteConfig.databaseId,
            appwriteConfig.userCollectionId,
            [Query.equal("accountId", currentAccount.$id)]
        );
        if (!currentUser) throw Error;

        return currentUser.documents[0];
    } catch (error) {
        console.log(error);
        throw new Error(error as string);
    }
}


export const getMenu = async ({category, query}: GetMenuParams) => {
    try {
        const queries: string[] = [];
        if (category) {
            queries.push(Query.equal("categories", category));
        }
        if (query) queries.push(Query.search('name', query));

        const menus = await databases.listDocuments(
            appwriteConfig.databaseId,
            appwriteConfig.menuCollectionId,
            queries,
        )
        return menus.documents;
    } catch (error) {
        throw new Error(error as string);
    }
}

export const getCategory = async () => {
    try {
        const categories = await databases.listDocuments(
            appwriteConfig.databaseId,
            appwriteConfig.categoriesCollectionId,
        )
        return categories.documents;
    } catch (error) {
        throw new Error(error as string);
    }
}

export const appwriteSignOut = async () => {
    try {
        await account.deleteSession("current" );
    }
    catch (error) {
        throw new Error(error as string);
    }
}