import {View, Text, Button, Alert} from 'react-native'
import React, {useState} from 'react'
import {Link, Redirect, useRouter} from "expo-router";
import CustomInput from "@/components/CustomInput";
import CustomButton from "@/components/CustomButton";
import {signIn} from "@/lib/appwrite";
import * as Sentry from '@sentry/react-native';
import {images} from "@/constants";
import useAuthStore from "@/store/auth.store";

const SignIn = () => {
    const router = useRouter()
    const [isSubmitting, setIsSubmitting] = useState(false)
    const {fetchAuthenticatedUser} = useAuthStore()
    const [form, setForm] = useState({
        email: "",
        password: "",
    })
    // const {signOut} = useAuthStore()
    const Submit = async () => {
        const {email, password} = form
        if (email === "" || password === "")
            Alert.alert('Error', "Please enter a valid email and Password");
        setIsSubmitting(true)
        try {
            //call appwrite sign in func
            await signIn({
                email,
                password
            })
            console.log("Signed In")
            await fetchAuthenticatedUser();
            // router.replace("/(tabs)")
        } catch (e: any) {
            Alert.alert('Error', e.message);
            Sentry.captureEvent(e)
        } finally {
            setIsSubmitting(false)
        }

    }
    // const router = useRouter()
    // const toHome = () => {
    //     router.push("/(tabs)");
    // }
    return (
        <View className={"gap-10 bg-white rounded-lg p-5 mt-5"}>
            <CustomInput
                placeholder="Enter your email"
                value={form.email}
                onChangeText={(text) => setForm((prev) => ({...prev, email: text}))}
                label="Email"
                keyboardType="email-address"
            />
            <CustomInput
                placeholder="Enter your password"
                value={form.password}
                onChangeText={(text) => setForm((prev) => ({...prev, password: text}))}
                label="Password"
                secureTextEntry={true}
            />
            <CustomButton
                title="Sign In"
                onPress={Submit}
            />
            {/*<CustomButton*/}
            {/*    title="To Home"*/}
            {/*    onPress={toHome}*/}
            {/*/>*/}
            {/*<CustomButton*/}
            {/*    title={"Sign out"}*/}
            {/*    onPress={signOut}*/}
            {/*/>*/}


            <View className={"flex flex-row flex-center mt-5 gap-2"}>
                <Text className={"base-regular text-gray-100"}>
                    Don't have an Account?{" "}
                </Text>
                <Link className={"base-bold text-primary"} href={"/sign-up"}>Sign Up</Link>
            </View>
        </View>
    )
}
export default SignIn
