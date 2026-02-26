import CartButton from "@/components/CartButton";
import MenuCard from "@/components/MenuCard";
import dummyData from "@/lib/data";
import cn from "clsx";
import { FlatList, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
const Search = () => {
  const { menu } = dummyData;

  return (
    <SafeAreaView className="h-full bg-white">
      <FlatList
        data={menu}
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

              <Text>Search Input</Text>

              <Text>Filter</Text>
            </View>
          );
        }}
        ListEmptyComponent={() => false && <Text>No Results </Text>}
      />
    </SafeAreaView>
  );
};

export default Search;
