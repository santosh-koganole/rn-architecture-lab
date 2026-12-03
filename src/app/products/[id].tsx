import { useLocalSearchParams, useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useProductStore } from "@/features/inventory/store/productStore";

export default function ProductDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();

  const product = useProductStore((state) =>
    state.products.find((item) => item.id === id),
  );

  if (!product) {
    return (
      <SafeAreaView style={styles.container}>
        <Text>Product not found</Text>
        <Pressable onPress={() => router.back()}>
          <Text style={styles.backText}>Go back</Text>
        </Pressable>
      </SafeAreaView>
    );
  }

  const stockStatus =
    product.stock === 0
      ? "Out of stock"
      : product.stock < 5
        ? "Low stock"
        : "In stock";

  return (
    <SafeAreaView style={styles.container}>
      <Pressable onPress={() => router.back()}>
        <Text style={styles.backText}>← Back to Inventory</Text>
      </Pressable>

      <View style={styles.card}>
        <Text style={styles.category}>{product.category}</Text>

        <Text style={styles.name}>{product.name}</Text>

        <Text style={styles.price}>
          ₹{product.price.toLocaleString("en-IN")}
        </Text>

        <View style={styles.divider} />

        <Text style={styles.label}>Available quantity</Text>
        <Text style={styles.stock}>{product.stock} units</Text>

        <Text style={styles.label}>Stock status</Text>
        <Text style={styles.status}>{stockStatus}</Text>

        <Pressable
          style={styles.editButton}
          onPress={() =>
            router.push({
              pathname: "/products/edit/[id]",
              params: { id: product.id },
            })
          }
        >
          <Text style={styles.editButtonText}>Edit Product</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F7FA",
    padding: 20,
  },
  backText: {
    fontSize: 16,
    color: "#2563EB",
    marginVertical: 20,
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 22,
  },
  category: {
    color: "#667085",
    fontSize: 14,
  },
  name: {
    fontSize: 25,
    fontWeight: "700",
    color: "#172033",
    marginTop: 10,
  },
  price: {
    fontSize: 22,
    fontWeight: "700",
    marginTop: 15,
  },
  divider: {
    height: 1,
    backgroundColor: "#E5E7EB",
    marginVertical: 22,
  },
  label: {
    color: "#667085",
    fontSize: 14,
    marginTop: 16,
  },
  stock: {
    fontSize: 22,
    fontWeight: "700",
    marginTop: 5,
  },
  status: {
    fontSize: 16,
    fontWeight: "600",
    marginTop: 5,
    color: "#D97706",
  },
  editButton: {
    backgroundColor: "#2563EB",
    padding: 16,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 28,
  },
  editButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },
});
