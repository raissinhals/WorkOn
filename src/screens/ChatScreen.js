import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TextInput,
  TouchableOpacity,
  Image,
} from 'react-native';

import { styles } from './ChatStyles';
import avatar from '../assets/avatar.png';

export default function ChatScreen() {
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([
    { id: '1', text: 'Oi, tudo bem?', fromMe: false },
    { id: '2', text: 'Oi, tudo bem e você?', fromMe: true },
  ]);

    const sendMessage = async () => {
    if (!message.trim()) return;

    const userMessage = {
        id: Date.now().toString(),
        text: message,
        fromMe: true,
    };

    setMessages((prev) => [...prev, userMessage]);
    setMessage('');

    try {
        const response = await fetch('http://10.0.2.2:3000/chat', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message }),
        });

        const data = await response.json();

        const botMessage = {
        id: Date.now().toString() + '-bot',
        text: data.reply,
        fromMe: false,
        };

        setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
        setMessages((prev) => [
        ...prev,
        {
            id: Date.now().toString() + '-error',
            text: 'Erro ao conectar com o servidor.',
            fromMe: false,
        },
        ]);
    }
    };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Image source={avatar} style={styles.avatar} />
        <Text style={styles.headerTitle}>WorkOn IA</Text>
      </View>

      <FlatList
        data={messages}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.chat}
        renderItem={({ item }) => (
          <View
            style={[
              styles.messageBubble,
              item.fromMe ? styles.fromMe : styles.fromOther,
            ]}
          >
            <Text style={styles.messageText}>{item.text}</Text>
          </View>
        )}
      />

      <View style={styles.inputContainer}>
        <TextInput
          value={message}
          onChangeText={setMessage}
          placeholder="Mensagem"
          style={styles.input}
        />
        <TouchableOpacity style={styles.sendButton} onPress={sendMessage}>
          <Text style={styles.sendText}>➤</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
