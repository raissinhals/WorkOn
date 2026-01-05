import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ECE5DD',
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    backgroundColor: '#075E54',
  },

  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 10,
  },

  headerTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },

  chat: {
    padding: 10,
  },

  messageBubble: {
    maxWidth: '75%',
    padding: 10,
    borderRadius: 8,
    marginBottom: 8,
  },

  fromMe: {
    backgroundColor: '#DCF8C6',
    alignSelf: 'flex-end',
  },

  fromOther: {
    backgroundColor: '#fff',
    alignSelf: 'flex-start',
  },

  messageText: {
    fontSize: 16,
    color: '#000',
  },

  inputContainer: {
    flexDirection: 'row',
    padding: 8,
    backgroundColor: '#fff',
    alignItems: 'center',
  },

  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 20,
    paddingHorizontal: 15,
    paddingVertical: 8,
  },

  sendButton: {
    marginLeft: 8,
    backgroundColor: '#075E54',
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },

  sendText: {
    color: '#fff',
    fontSize: 18,
  },
});
