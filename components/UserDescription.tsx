import {View, Text} from "react-native";
import {Ionicons} from "@expo/vector-icons";
import {User} from "@/type";

const InfoRow = ({
                     icon,
                     label,
                     value,
                 }: {
    icon: keyof typeof Ionicons.glyphMap;
    label: string;
    value?: string;
}) => (
    <View className="flex-row items-start gap-4 py-4">
        <Ionicons name={icon} size={20} color="#D97706"/>

        <View className="flex-1">
            <Text className="text-gray-400 text-sm mb-1">{label}</Text>
            <Text className="text-dark-100 text-base font-semibold">
                {value || "—"}
            </Text>
        </View>
    </View>
);

const UserDescription = ({user}: { user: User }) => {
    return (
        <View className="w-full bg-white rounded-2xl p-6 mt-6 border border-gray-200">
            <InfoRow
                icon="person-outline"
                label="Full Name"
                value={user.name}
            />

            <InfoRow
                icon="mail-outline"
                label="Email"
                value={user.email}
            />

            <InfoRow
                icon="call-outline"
                label="Phone number"
                value="+91 1234567890"
            />

            <InfoRow
                icon="location-outline"
                label="Address 1 - (Home)"
                value="Zila Ghaziabad"
            />

            <InfoRow
                icon="location-outline"
                label="Address 2 - (Work)"
                value="Zila Ghaziabad"
            />
        </View>
    );
};

export default UserDescription;
