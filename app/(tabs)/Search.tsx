import CartButton from "@/components/CartButton";
import Filter from "@/components/Filter";
import MenuCard from "@/components/MenuCard";
import SearchBar from "@/components/SearchBar";
import { images } from "@/constants";
import dummyData from "@/lib/data";
import { useLocalSearchParams } from "expo-router";
import { useMemo } from "react";
import { FlatList, Image, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import cn from "clsx";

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
    <SafeAreaView className="h-full bg-white-100">
      <FlatList
        data={filteredMenu}
        renderItem={({ item, index }) => {
          const isFirstRightColItem = index % 2 === 0;
          return (
            <View
              className={cn(
                "flex-1 max-w-[48%] mb-5",
                isFirstRightColItem ? "mt-0" : "mt-10",
              )}
            >
              <MenuCard item={item} />
            </View>
          );
        }}
        keyExtractor={(item) => item.name}
        numColumns={2}
        columnWrapperStyle={{
          justifyContent: "space-between",
          gap: 14,
        }}
        contentContainerClassName="px-5 pb-32"
        ListHeaderComponent={() => {
          return (
            <View className="gap-5 my-5 mb-12">
              <View className="flex-row w-full flex-between">
                <View className="flex-start">
                  <Text className="uppercase small-bold text-primary">
                    Search
                  </Text>
                  <View className="flex-row flex-start gap-x-1 mt-0.5">
                    <Text className="paragraph-semibold text-dark-100">
                      Find your Favorite Food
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
          <View className="items-center justify-center px-8 mt-20">
            <Image
              source={images.emptyState}
              className="size-40"
              resizeMode="contain"
            />

            <Text className="mt-6 text-lg font-semibold center text- text-dark-100">
              Nothing matched your search
            </Text>

            <Text className="mt-2 text-center text-gray-400">
              Try a different search term or check for typos.
            </Text>
          </View>
        )}
      />
    </SafeAreaView>
  );
};

export default Search;
