import { ApolloProvider } from "@apollo/client/react";
import { Stack } from "expo-router";

import { apolloClient } from "@/lib/apollo/client";

export default function RootLayout() {
  return (
    <ApolloProvider client={apolloClient}>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="products/[id]" options={{ headerShown: false }} />
      </Stack>
    </ApolloProvider>
  );
}
