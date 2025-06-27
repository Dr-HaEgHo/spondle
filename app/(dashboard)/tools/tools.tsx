import { router, Stack } from "expo-router";
import {
  FlatList,
  StyleSheet,
  useColorScheme,
  View,
} from "react-native";
// import { View } from "react-native-safe-area-context";
import { tools } from "@/constants/data";
import { Colors } from "@/constants/Colors";
import ToolsCard from "@/components/tools/chores/ToolsCard";

const Tools = () => {
  const colorScheme = useColorScheme();

  return (
    <>
      <Stack.Screen
        options={{
          headerShown: false,
          headerShadowVisible: false,
        }}
      />
      {
        <View
          style={{
            flex: 1,
          }}
        >
          {/* FLOATING ACTION BUTTON AND FLOATING MENU */}

          <View
            // refreshControl={
            //   <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
            // }
            style={[
              styles.safeContainer,
              { backgroundColor: colorScheme === "dark" ? "#ffffff" : "#fff" },
            ]}
          >
            <View style={styles.container}>
              <FlatList
                showsVerticalScrollIndicator={false}
                data={tools}
                numColumns={2}
                style={{
                  paddingTop: 16,
                  // flex:1
                }}
                columnWrapperStyle={{
                  justifyContent: "space-between", // or 'flex-start' with margins
                  // gap: 12, // optional if supported (RN 0.71+)
                  marginBottom: 50,
                  flex: 1, // vertical gap

                  // backgroundColor: "pink"
                }}
                scrollEnabled={true}
                keyExtractor={(_, idx: number) => idx.toString()}
                contentContainerStyle={styles.flatContainer}
                renderItem={({ item }) => (
                  <ToolsCard
                    title={item.title}
                    subtitle={item.subtitle}
                    icon={item.icon}
                    backgroundColor={item.backgroundColor}
                    accentColor={item.accentColor}
                    route={item.route}
                  />
                )}
              />
            </View>
          </View>
        </View>
      }
    </>
  );
};

export default Tools;

const styles = StyleSheet.create({
  safeContainer: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 26,
    // backgroundColor: "purple"
  },
  container: {
    flex: 1,
    // backgroundColor: "green"
  },
  flatContainer: {
    flexDirection: "column",
    justifyContent: "space-between",
    gap: 0,
    marginTop: 0,
    width: "100%",
    // backgroundColor: "brown",
  },
  item: {
    margin: 8,
    backgroundColor: "#eee",
    padding: 20,
    borderRadius: 10,
    alignItems: "center",
  },
  text: {
    fontWeight: "600",
    fontSize: 16,
  },
  fabWrapper: {
    position: "absolute",
    bottom: 20,
    right: 20,
  },
  fab: {
    width: 50,
    height: 50,
    borderRadius: 102,
    backgroundColor: Colors["light"].primaryLight,
    zIndex: 9999,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "rgba(0, 0, 0, 0.25)",
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
});
