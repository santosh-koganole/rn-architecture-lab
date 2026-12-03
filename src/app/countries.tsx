import { useQuery } from "@apollo/client/react";
import {
    ActivityIndicator,
    FlatList,
    StyleSheet,
    Text,
    View,
} from "react-native";

import { GET_COUNTRIES } from "@/features/inventory/api/queries/getCountries";

interface Country {
  code: string;
  name: string;
  capital: string;
  emoji: string;
}

interface GetCountriesData {
  countries: Country[];
}

export default function CountriesScreen() {
  const { data, loading, error } = useQuery<GetCountriesData>(GET_COUNTRIES);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
        <Text>Loading countries...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text>Error: {error.message}</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Countries</Text>

      <FlatList
        data={data?.countries ?? []}
        keyExtractor={(item) => item.code}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.name}>
              {item.emoji} {item.name}
            </Text>
            <Text style={styles.capital}>
              Capital: {item.capital || "Not available"}
            </Text>
            <Text style={styles.code}>Code: {item.code}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F7FA",
    padding: 20,
  },
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
  },
  heading: {
    fontSize: 26,
    fontWeight: "700",
    marginBottom: 20,
  },
  card: {
    backgroundColor: "#FFFFFF",
    padding: 16,
    borderRadius: 10,
    marginBottom: 12,
  },
  name: {
    fontSize: 17,
    fontWeight: "600",
  },
  capital: {
    marginTop: 6,
    color: "#475569",
  },
  code: {
    marginTop: 4,
    color: "#64748B",
  },
});
