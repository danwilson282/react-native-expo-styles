import React from "react";
import { Text, View, StyleSheet } from "react-native";
import Avatar from "./Avatar";

type CardProps = {
  avatar: string;
  name: string;
};

const Card = (props: CardProps) => (
  <View style={styles.layout}>
    <Avatar url={props.avatar} />
    <Text style={styles.username}>{props.name}</Text>
  </View>
);
export const styles = StyleSheet.create({
  layout: {
    width: "100%",
    height: 60,
    justifyContent: "center",
    flex:1,
    alignItems: "flex-end",
    margin: 10
  },
  username: {
    fontWeight: "semibold",
  }
});

export default Card;
