import { View, Text } from "react-native";

export default function ProfileScreen() {
  return (
    <View className="flex-1 items-center justify-center bg-gray-100">
      <Text className="text-xl font-bold">Profile</Text>
      <Text className="text-gray-500">Track progress & settings.</Text>
    </View>
  );
}
