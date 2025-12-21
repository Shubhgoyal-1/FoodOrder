import {View, Text, Image, ScrollView, TouchableOpacity} from 'react-native'
import React from 'react'
import useAuthStore from "@/store/auth.store";
import {SafeAreaView} from "react-native-safe-area-context";
import CustomHeader from "@/components/CustomHeader";
import UserDescription from "@/components/UserDescription";
import CustomButton from "@/components/CustomButton";
import {images} from "@/constants";
import {useRouter} from "expo-router";

const Profile = () => {
    const {user, signOut} = useAuthStore()
    // console.log(user?.avatar)
    const handleEditProfile = () => {

    }
    const router = useRouter()

    function handleSignOut() {
        signOut()
        router.push("/sign-in")
    }

    return (
        <SafeAreaView className={"bg-white p-8"}>
            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerClassName="px-8 pb-32"
            >
                <CustomHeader title={"Profile"}/>
                <View className={"flex flex-col w-full"}>
                    <View className={"self-center relative"}>
                        <Image
                            source={{uri: user?.avatar}}
                            className={"size-32 rounded-full"}
                            resizeMode="contain"
                        />
                        <TouchableOpacity
                            className={"size-10 bottom-1 right-1 rounded-full bg-amber-500 justify-center items-center absolute "}>
                            <Image
                                source={images.pencil}
                                className={"size-6"}
                                resizeMode="contain"/>
                        </TouchableOpacity>
                    </View>
                    <UserDescription user={user!}/>
                    <CustomButton
                        title={"Edit Profile"}
                        style={"my-5 border border-amber-500 border-2 opacity-30"}
                        textStyle={"text-orange-500"}
                        onPress={handleEditProfile}
                    />
                    <CustomButton
                        title={"Sign out"}
                        style={"my-5 border border-red-500 border-2 bg-red-500 opacity-30"}
                        textStyle={"text-red-900"}
                        leftIcon={images.logout}
                        onPress={handleSignOut}
                    />

                </View>
            </ScrollView>
        </SafeAreaView>
    )
}
export default Profile
