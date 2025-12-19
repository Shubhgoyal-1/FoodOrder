import {View, Text, Button, Alert} from 'react-native'
import React, {useState} from 'react'
import {Link, Redirect, useRouter} from "expo-router";
import CustomInput from "@/components/CustomInput";
import CustomButton from "@/components/CustomButton";
import {createUser} from "@/lib/appwrite";

const SignUp = () => {
    const router = useRouter()
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [form, setForm] = useState({
        name: "",
        email: "",
        password: "",
    })
    const Submit = async () => {

        const {name, email, password} = form

        if (email === "" || password === "" || name === "")
            Alert.alert('Error', "Please enter a valid Email and Password and Name");
        setIsSubmitting(true)
        try {
            //call appwrite sign up func
            await createUser({
                email,
                name,
                password,
            })

            // Alert.alert('Success', "You have Signed-Up Successfully");
            router.push("/")
        } catch (e: any) {
            Alert.alert('Error', e.message);
        } finally {
            setIsSubmitting(false)
        }

    }
    return (
        <View className={"gap-10 bg-white rounded-lg p-5 mt-5"}>
            <CustomInput
                placeholder="Enter your Name"
                value={form.name}
                onChangeText={(text) => setForm((prev) => ({...prev, name: text}))}
                label="Name"
            />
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
                title="Sign Up"
                onPress={Submit}
            />

            <View className={"flex flex-row flex-center mt-5 gap-2"}>
                <Text className={"base-regular text-gray-100"}>
                    Already have an Account?{" "}
                </Text>
                <Link className={"base-bold text-primary"} href={"/sign-in"}>Sign In</Link>
            </View>
        </View>
    )
}
export default SignUp
