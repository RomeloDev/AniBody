import { View, Text, FlatList, TouchableOpacity } from "react-native";
import { useWorkoutStore } from "../store/useWorkoutStore";

export default function ProgramsScreen() {
  const { programs, removeProgram } = useWorkoutStore();

  return (
    <View className="flex-1 bg-white p-4">
      <Text className="text-2xl font-bold mt-9 mb-4">Your Programs</Text>

      {programs.length === 0 ? (
        <Text className="text-gray-500">No programs added yet. Go to Home 👈</Text>
      ) : (
        <FlatList
          data={programs}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View className="p-4 mb-3 rounded-2xl bg-green-100">
              <Text className="text-lg font-bold">{item.name}</Text>
              <Text className="text-gray-600">{item.desc}</Text>
              <TouchableOpacity
                onPress={() => removeProgram(item.id)}
                className="mt-2 bg-red-500 px-3 py-1 rounded-lg"
              >
                <Text className="text-white">Remove</Text>
              </TouchableOpacity>
            </View>
          )}
        />
      )}
    </View>
  );
}
