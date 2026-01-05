import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function Bubble({ text, isUser }) {
  return (
    <View
      style={[
        styles.bubble,
        isUser ? styles.user : styles.bot,
      ]}
    >
      <Text style={styles.text}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  bubble: {
    maxWidth: '75%',
    padding: 10,
    borderRadius: 12,
    marginVertical: 4,
  },
  user: {
    backgroundColor: '#DCF8C6',
    alignSelf: 'flex-end',
  },
  bot: {
    backgroundColor: '#ECECEC',
    alignSelf: 'flex-start',
  },
  text: {
    fontSize: 16,
  },
});
