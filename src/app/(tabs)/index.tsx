import type { Product } from "@/features/inventory/data/products";
import { useProductStore } from "@/features/inventory/store/productStore";
import { useRouter } from "expo-router";
import { useMemo, useState } from "react";
import {
  FlatList,
  Pressable,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HomeScreen() {
  const [searchText, setSearchText] = useState("");
  const [showPrices, setShowPrices] = useState(true);

  const router = useRouter();
  const products = useProductStore((state) => state.products);
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      return product.name.toLowerCase().includes(searchText.toLowerCase());
    });
  }, [products, searchText]);

  const renderProduct = ({ item }: { item: Product }) => {
    const stockStatus =
      item.stock === 0
        ? "Out of stock"
        : item.stock < 5
          ? "Low stock"
          : "In stock";

    return (
      <Pressable
        style={({ pressed }) => [
          styles.productCard,
          pressed && styles.productCardPressed,
        ]}
        onPress={() => {
          router.push({
            pathname: "/products/[id]",
            params: { id: item.id },
          });
        }}
      >
        <View style={styles.productInfo}>
          <Text style={styles.productName}>{item.name}</Text>
          <Text style={styles.category}>{item.category}</Text>
          {showPrices && (
            <Text style={styles.price}>
              ₹{item.price.toLocaleString("en-IN")}
            </Text>
          )}
        </View>

        <View style={styles.stockInfo}>
          <Text style={styles.stockQuantity}>{item.stock} units</Text>
          <Text
            style={[
              styles.stockStatus,
              item.stock === 0
                ? styles.outOfStock
                : item.stock < 5
                  ? styles.lowStock
                  : styles.inStock,
            ]}
          >
            {stockStatus}
          </Text>
        </View>
      </Pressable>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.heading}>Inventory</Text>
        <Text style={styles.subtitle}>Manage your store products</Text>
      </View>

      <View style={styles.summaryCard}>
        <Text style={styles.summaryLabel}>Total Products</Text>
        <Text style={styles.summaryValue}>{products.length}</Text>
      </View>

      <TextInput
        style={styles.searchInput}
        placeholder="Search products..."
        value={searchText}
        onChangeText={setSearchText}
      />

      <View style={styles.switchRow}>
        <Text style={styles.switchLabel}>Show prices</Text>
        <Switch value={showPrices} onValueChange={setShowPrices} />
      </View>

      <FlatList
        data={filteredProducts}
        keyExtractor={(item) => item.id}
        renderItem={renderProduct}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No products found.</Text>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F7FA",
    paddingHorizontal: 20,
  },
  header: {
    marginTop: 24,
    marginBottom: 20,
  },
  heading: {
    fontSize: 28,
    fontWeight: "700",
    color: "#172033",
  },
  subtitle: {
    fontSize: 14,
    color: "#667085",
    marginTop: 5,
  },
  summaryCard: {
    backgroundColor: "#FFFFFF",
    padding: 20,
    borderRadius: 12,
    marginBottom: 20,
  },
  summaryLabel: {
    fontSize: 14,
    color: "#667085",
  },
  summaryValue: {
    fontSize: 30,
    fontWeight: "700",
    color: "#2563EB",
    marginTop: 8,
  },
  searchInput: {
    backgroundColor: "#FFFFFF",
    borderRadius: 10,
    padding: 15,
    fontSize: 15,
    marginBottom: 15,
  },
  switchRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
  },
  switchLabel: {
    fontSize: 15,
    color: "#172033",
  },
  listContent: {
    paddingBottom: 30,
  },
  productCard: {
    backgroundColor: "#FFFFFF",
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    cursor: "pointer",
  },
  productCardPressed: {
    opacity: 0.6,
  },
  productInfo: {
    flex: 1,
  },
  productName: {
    fontSize: 16,
    fontWeight: "600",
    color: "#172033",
  },
  category: {
    fontSize: 13,
    color: "#667085",
    marginTop: 5,
  },
  price: {
    fontSize: 15,
    fontWeight: "600",
    marginTop: 8,
    color: "#172033",
  },
  stockInfo: {
    alignItems: "flex-end",
  },
  stockQuantity: {
    fontSize: 14,
    fontWeight: "600",
  },
  stockStatus: {
    fontSize: 12,
    marginTop: 6,
    fontWeight: "600",
  },
  inStock: {
    color: "#16A34A",
  },
  lowStock: {
    color: "#D97706",
  },
  outOfStock: {
    color: "#DC2626",
  },
  emptyText: {
    textAlign: "center",
    marginTop: 30,
    color: "#667085",
  },
});
