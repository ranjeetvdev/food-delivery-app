import { Category } from "@/type";
import cn from "clsx";
import { router, useLocalSearchParams } from "expo-router";
import React, { useMemo } from "react";
import { FlatList, Platform, Text, TouchableOpacity } from "react-native";

const Filter = ({ categories }: { categories: Category[] }) => {
  const searchParams = useLocalSearchParams();

  const active = (searchParams.category as string) || "all";

  const handlePress = (id: string) => {
    if (id === "all") router.setParams({ category: undefined });
    else router.setParams({ category: id });
  };

  const filterData: Category[] = useMemo(
    () => [{ id: "all", name: "All", description: "" }, ...categories],
    [categories],
  );

  return (
    <FlatList
      data={filterData}
      keyExtractor={(item) => item.id}
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerClassName="gap-x-2 px-4 py-2"
      renderItem={({ item }) => (
        <TouchableOpacity
          key={item.id}
          className={cn(
            "filter",
            active === item.id ? "bg-amber-500" : "bg-white",
          )}
          onPress={() => handlePress(item.id)}
          style={[
            Platform.OS === "android"
              ? {
                  elevation: 5,
                  shadowColor: "#878787",
                }
              : {},
          ]}
        >
          <Text
            className={cn(
              "body-medium",
              active === item.id ? "text-white" : "text-gray-200",
            )}
          >
            {item.name}
          </Text>
        </TouchableOpacity>
      )}
    />
  );
};

export default Filter;
