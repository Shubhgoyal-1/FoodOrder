import {View, Text, TouchableOpacity, Image} from 'react-native'
import React, {useEffect} from 'react'
import {images} from "@/constants";
import {useCartStore} from "@/store/cart.store";
import {useRouter} from "expo-router";

const CartButton = () => {
    const {items, getTotalItems} = useCartStore()
    let quantitiesOfItems = getTotalItems()
    useEffect(() => {
        quantitiesOfItems = getTotalItems()
    }, [items])
    const totalItems = quantitiesOfItems;
    const router = useRouter()
    return (
        <TouchableOpacity className={"cart-btn"} onPress={() => router.push("/cart")}>
            <Image source={images.bag} className={"size-5"} resizeMode={"contain"}/>
            {totalItems > 0 &&
                <View className={"cart-badge"}>
                    <Text className={"small-bold text-white"}>{totalItems}</Text>
                </View>
            }
        </TouchableOpacity>
    )
}
export default CartButton
