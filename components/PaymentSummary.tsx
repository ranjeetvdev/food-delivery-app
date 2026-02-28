import React from "react";
import { Text, View } from "react-native";
import CustomButton from "./CustomButton";
import PaymentInfoStripe from "./PaymentInfoStripe";

const PaymentSummary = ({
  totalItems,
  totalPrice,
}: {
  totalItems: number;
  totalPrice: number;
}) => {
  const deliveryFee = 50;
  const discount = totalPrice * 0.1;

  const finalTotal = totalPrice + deliveryFee - discount;
  return (
    <View className="gap-5">
      <View className="p-5 mt-6 border border-gray-200 rounded-2xl">
        <Text className="mb-5 h3-bold text-dark-100">Payment Summary</Text>

        <PaymentInfoStripe
          label={`Total items (${totalItems})`}
          value={`₹ ${totalPrice.toFixed(2)}`}
        />
        <PaymentInfoStripe
          label="Delivery Fee"
          value={`₹ ${deliveryFee.toFixed(2)}`}
        />
        <PaymentInfoStripe
          label="Discount"
          value={`- ₹ ${(totalPrice * 0.1).toFixed(2)}`}
          valueStyle="!text-success"
        />
        <View className="my-2 border-t border-gray-300" />

        <PaymentInfoStripe
          label="Total"
          value={`₹ ${finalTotal.toFixed(2)}`}
          labelStyle="base-bold !text-dark-100"
          valueStyle="base-bold !text-dark-100 !text-right"
        />
      </View>
      <CustomButton title="Order Now" />
    </View>
  );
};

export default PaymentSummary;
