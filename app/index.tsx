import { StatusBar } from 'expo-status-bar';
import {
  BrainCircuit,
  CloudSync,
  Code,
  LayoutDashboard,
  Plus,
  SendHorizontal,
  ShieldCheck,
  TabletSmartphone,
  UserRound,
} from 'lucide-react-native';
import {
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const badges = [
  {
    id: 1,
    title: 'Web Development',
    icon: Code,
  },
  {
    id: 2,
    title: 'DevOps',
    icon: CloudSync,
  },
  {
    id: 3,
    title: 'Machine Learning',
    icon: BrainCircuit,
  },
  {
    id: 4,
    title: 'Cyber Security',
    icon: ShieldCheck,
  },
  {
    id: 5,
    title: 'Mobile Development',
    icon: TabletSmartphone,
  },
];

export default function Index() {
  const insets = useSafeAreaInsets();
  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <KeyboardAvoidingView
        style={styles.keyboardAvoidingContainer}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={0}
      >
        <View
          style={{
            paddingTop: insets.top,
            paddingBottom: insets.bottom,
            ...styles.container,
          }}
        >
          {/* Header */}
          <View style={styles.menuContainer}>
            <Pressable style={{ ...styles.menu, backgroundColor: '#e4e0e0' }}>
              <LayoutDashboard color='#111' />
            </Pressable>
            <Pressable style={styles.menu}>
              <UserRound color='#ffffff' />
            </Pressable>
          </View>

          {/* Content */}
          <View style={styles.contentContainer}>
            <Text style={styles.contentHeading}>
              Hi, I&apos;m Your AI Tutor!
            </Text>
            <Text style={styles.contentSubHeading}>
              What would you like to learn today?
            </Text>

            <View style={styles.badgeContainer}>
              {badges.map((badge) => {
                const Icon = badge.icon;
                return (
                  <Pressable key={badge.id} style={styles.badgeItem}>
                    <Icon color='#303030' size={16} />
                    <Text style={styles.badgeText}>{badge.title}</Text>
                  </Pressable>
                );
              })}
            </View>
          </View>

          {/* Chat Input */}
          <View style={styles.chatContainer}>
            <Pressable style={styles.plusButton}>
              <Plus />
            </Pressable>
            <View style={styles.chatInputContainer}>
              <TextInput
                style={styles.chatInput}
                placeholder='Type your question here...'
                placeholderTextColor='#8A8A8A'
              />
              <Pressable style={styles.chatSend}>
                <SendHorizontal color='#FFF' size={18} />
              </Pressable>
            </View>
          </View>

          <StatusBar style='dark' />
        </View>
      </KeyboardAvoidingView>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  keyboardAvoidingContainer: {
    flex: 1,
    backgroundColor: '#fff',
  },
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 15,
  },

  // Header
  menuContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  menu: {
    width: 45,
    height: 45,
    borderRadius: 9999,
    backgroundColor: '#333',
    justifyContent: 'center',
    alignItems: 'center',
  },

  // Content
  contentContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  contentHeading: {
    fontSize: 35,
    fontWeight: 800,
  },
  contentSubHeading: {
    fontSize: 18,
    marginBottom: 20,
    fontWeight: 300,
  },
  badgeContainer: {
    flexDirection: 'row',
    gap: 10,
    flexWrap: 'wrap',
    justifyContent: 'center',
    marginTop: 10,
  },
  badgeItem: {
    backgroundColor: '#F2F2F2',
    padding: 8,
    borderRadius: 8,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 5,
  },
  badgeText: {
    fontSize: 14,
    color: '#303030',
    fontWeight: 400,
  },

  // Chat Input
  chatContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 10,
  },
  plusButton: {
    borderWidth: 1,
    borderColor: '#E9E9E9',
    borderRadius: 9999,
    width: 50,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
  },
  chatInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    flex: 1,
    borderWidth: 1,
    borderColor: '#E9E9E9',
    borderRadius: 9999,
    padding: 8,
  },
  chatInput: {
    color: '#111',
    flex: 1,
    fontSize: 15,
    fontWeight: 400,
  },
  chatSend: {
    backgroundColor: '#333',
    padding: 13,
    borderRadius: 9999,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
