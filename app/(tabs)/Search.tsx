import CartButton from "@/components/CartButton";
import Filter from "@/components/Filter";
import MenuCard from "@/components/MenuCard";
import SearchBar from "@/components/SearchBar";
import dummyData from "@/lib/data";
import cn from "clsx";
import { useLocalSearchParams } from "expo-router";
import { useMemo } from "react";
import { FlatList, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const Search = () => {
  const localSearchParams = useLocalSearchParams<{
    query?: string;
    category?: string;
  }>();

  const { menu } = dummyData;

  const activeCategory = localSearchParams.category || "all";
  const searchQuery = localSearchParams.query?.toLowerCase() || "";

  const filteredMenu = useMemo(
    () =>
      menu.filter((item) => {
        // Category filter
        const matchesCategory =
          activeCategory === "all" ||
          item.category_name.toLowerCase() === activeCategory.toLowerCase();

        // Search query filter
        const matchesQuery =
          item.name.toLowerCase().includes(searchQuery) ||
          item.description.toLowerCase().includes(searchQuery);

        return matchesCategory && matchesQuery;
      }),
    [menu, activeCategory, searchQuery],
  );

  return (
    <SafeAreaView className="h-full bg-white">
      <FlatList
        data={filteredMenu}
        renderItem={({ item, index }) => {
          const isFirstRightColItem = index % 2 === 0;
          return (
            <View
              className={cn(
                "flex-1 max-w-[48%]",
                isFirstRightColItem ? "mt-0" : "mt-10",
              )}
            >
              <MenuCard item={item} />
            </View>
          );
        }}
        keyExtractor={(item) => item.name}
        numColumns={2}
        contentContainerClassName="gap-7 px-5 pb-32"
        ListHeaderComponent={() => {
          return (
            <View className="gap-5 my-5">
              <View className="flex-row w-full flex-between">
                <View className="flex-start">
                  <Text className="uppercase small-bold text-primary">
                    Search
                  </Text>
                  <View className="flex-row flex-start gap-x-1 mt-0.5">
                    <Text className="paragraph-semibold text-dark-100">
                      Find your favorite
                    </Text>
                  </View>
                </View>

                <CartButton />
              </View>

              <SearchBar />

              <Filter categories={dummyData.categories} />
            </View>
          );
        }}
        ListEmptyComponent={() => (
          <View className="items-center mt-20">
            <Text className="text-gray-400 paragraph-medium">
              No matching items found
            </Text>
          </View>
        )}
      />
    </SafeAreaView>
  );
};

export default Search;
