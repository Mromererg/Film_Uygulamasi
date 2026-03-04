import { useLocalSearchParams } from "expo-router";
import { Text, View } from "react-native";

export default function MovieDetail() {
  const { id } = useLocalSearchParams();

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#fff" }}>
      <Text style={{ fontSize: 24 }}>MOVIE DETAIL</Text>
      <Text>ID: {id}</Text>
    </View>
  );
}
