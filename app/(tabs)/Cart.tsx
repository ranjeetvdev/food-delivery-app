import CartItem from "@/components/CartItem";
import CustomHeader from "@/components/CustomHeader";
import PaymentSummary from "@/components/PaymentSummary";
import { useCartStore } from "@/store/cart.store";
import { FlatList, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const Cart = () => {
  const items = useCartStore((state) => state.items);
  const getTotalItems = useCartStore((state) => state.getTotalItems);
  const getTotalPrice = useCartStore((state) => state.getTotalPrice);

  const totalItems = getTotalItems();
  const totalPrice = getTotalPrice();

  return (
    <SafeAreaView className="h-full bg-white">
      <FlatList
        data={items}
        renderItem={({ item }) => <CartItem item={item} />} //CartItem component to render each item in the cart
        keyExtractor={(item, index) => `${item.id}-${index}`}
        contentContainerClassName="pb-28 px-5 pt-5"
        ListHeaderComponent={<CustomHeader title="Your Cart" />} //CustomHeader component to display the title of the screen
        ListEmptyComponent={() => (
          <View className="items-center mt-32">
            <Text className="text-gray-400 paragraph-medium">
              Your cart is empty 🛒
            </Text>
          </View>
        )}
        ListFooterComponent={() =>
          totalItems > 0 && (
            <PaymentSummary totalItems={totalItems} totalPrice={totalPrice} />
          )
        }
      />
    </SafeAreaView>
  );
};

export default Cart;
