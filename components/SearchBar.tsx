import {View, Text, TextInput, TouchableOpacity, Image} from 'react-native'
import React, {useState} from 'react'
import {useLocalSearchParams, useRouter} from "expo-router";
import {images} from "@/constants";
import {useDebouncedCallback} from "use-debounce";

const SearchBar = () => {
    const params = useLocalSearchParams<{ query?: string }>()
    const [query, setQuery] = useState(params.query)
    const router = useRouter()
    const debouncedSearch = useDebouncedCallback(
        (text: string) => router.setParams({query: text}),
        300
    )
    const handleSearch = (text: string) => {
        setQuery(text)
        debouncedSearch(text)
    }

    return (
        <View className={"searchbar border border-amber-50"}>
            <TextInput
                className={"flex-1 p-5"}
                placeholder={"Search"}
                onChangeText={handleSearch}
                placeholderTextColor={"a0a0a0"}
                textAlignVertical="center"

            />
            <TouchableOpacity className={"pr-5"} onPress={() => router.setParams({query})}>
                <Image
                    source={images.search}
                    resizeMode={"contain"}
                    className={"size-6"}
                    tintColor={"5d5f6d"}
                />
            </TouchableOpacity>
        </View>
    )
}
export default SearchBar
