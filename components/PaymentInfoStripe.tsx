import { PaymentInfoStripeProps } from "@/type";
import React from "react";
import { Text, View } from "react-native";

import cn from "clsx";

const PaymentInfoStripe = ({
  label,
  value,
  labelStyle,
  valueStyle,
}: PaymentInfoStripeProps) => {
  return (
    <View className="flex-row my-1 flex-between">
      <Text className={cn("paragraph-medium text-gray-200", labelStyle)}>
        {label}
      </Text>
      <Text className={cn("paragraph-bold text-dark-100", valueStyle)}>
        {value}
      </Text>
    </View>
  );
};

export default PaymentInfoStripe;
