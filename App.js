import React, { useState } from "react";
import { StyleSheet, TextInput, TouchableOpacity, Text, Alert, Image, View } from "react-native";
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import PostScreen from './PostScreen'

const Stack = createStackNavigator();

const userDatabase = [
  { name: "Alice", password: "123", email: "test@gmail.com" }
];

function LoginScreen({navigation}) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const handleLogin = () => {
    const foundUser = userDatabase.find( u=>
      u.email === email && u.password === password);
    if(foundUser){
      navigation.navigate('Profile', { userData: foundUser });
    }
    else {
      Alert.alert("Lỗi", "Email hoặc mật khẩu không đúng!");
    }
  }
  return (
    <View style={styles.screen}>
      <View style={styles.card}>
        <Text style={styles.title}>Login</Text>

        <Text style={styles.label}>Email/Username</Text>
        <TextInput
          style={styles.input}
          placeholder="123@mail.com"
          autoCapitalize="none"
          value = {email}
          onChangeText={setEmail}
        />

        <Text style={styles.label}>Password</Text>
        <TextInput
          style={styles.input}
          placeholder="***"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        <Text style={styles.forgot}>Forgot password?</Text>

        <TouchableOpacity style={styles.button} onPress = {handleLogin}>
          <Text style={styles.buttonText}>Sign In</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.linkBtn} onPress={() => navigation.navigate('Register')}>
          <Text style={styles.linkText}>Create account</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
function RegisterScreen({ navigation }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = () => {
    if (!name || !email || !password) {
      Alert.alert("Lỗi", "Vui lòng nhập đủ thông tin");
      return;
    }
    const exists = userDatabase.some(u => u.email === email);
    if (exists) {
      Alert.alert("Lỗi", "Email này đã được đăng ký!");
      return;
    }
    userDatabase.push({ name, email, password });
    
    Alert.alert("Thành công", "Đã tạo tài khoản!", [
      { text: "OK", onPress: () => navigation.navigate('Login') }
    ]);
  };
  return (
    <View style={styles.screen}>
      <View style={styles.card}>
        <Text style={styles.title}>Register</Text>

        <Text style={styles.label}>Name</Text>
        <TextInput
          style={styles.input}
          placeholder="test"
          autoCapitalize="none"
          onChangeText={setName}
        />

        <Text style={styles.label}>Email</Text>
        <TextInput
          style={styles.input}
          placeholder="@mail.com"
          autoCapitalize="none"
          onChangeText={setEmail}
        />

        <Text style={styles.label}>Password</Text>
        <TextInput
          style={styles.input}
          placeholder="******"
          secureTextEntry
        />

        <Text style={styles.label}>Confirm password</Text>
        <TextInput
          style={styles.input}
          placeholder="*******"
          onChangeText={setPassword}
          secureTextEntry
        />

        <TouchableOpacity style={styles.button} onPress={handleRegister}>
          <Text style={styles.buttonText}>Sign Up</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.linkBtn} onPress={() => navigation.navigate('Login')}>
          <Text style={styles.linkText}>Back to Login</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

function ProfileScreen({ navigation, route }) {
  const {userData} = route.params;
  const [avatarUrl,setAvatarUrl] = useState(`https://robohash.org/${encodeURIComponent(userData.email)}.png?set=set4`);
  return (
    <View style={styles.screen}>
      <View style={styles.card}>
        <View style = {styles.header}>
          <Text style={styles.title}>Hello, {userData.name}!</Text>
          <Image 
            source={{ uri: avatarUrl }} 
            style={styles.avatar} 
          />
          
        </View>
        <Text style={styles.label}>Name</Text>
        <Text style={[styles.input, {marginTop: 10}]}> {userData.name} </Text>

        <Text style={styles.label}>Email</Text>
        <Text style={[styles.input, {marginTop: 10}]}> {userData.email} </Text>

        <Text style={styles.label}>Address</Text>
        <TextInput
          style={styles.input}
          placeholder="XXXXXXXXXXXXX"
          secureTextEntry
        />

        <Text style={styles.label}>Avatar URL</Text>
        <TextInput
          style={styles.input}
          placeholder="http://XXXX.XXXX.XXXX"
          value={avatarUrl}
          onChangeText={setAvatarUrl}
        />

        <Text style={styles.label}>Description</Text>
        <TextInput
          style={styles.inputdescription}
          secureTextEntry
        />

        <View style = {styles.buttonGroup}>
          <TouchableOpacity style={styles.smallButton}>
            <Text style={styles.buttonText}>Save</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.smallButton} 
            onPress={() => navigation.navigate('Posts')}
          >
            <Text style={styles.buttonText}>Posts</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.smallButton} 
            onPress={() => {
              console.log("Đang thoát...");
              navigation.reset({ index: 0, routes: [{ name: 'Login' }] });
            }}
          >
            <Text style={styles.buttonText}>Logout</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name = 'Login' component={LoginScreen}/>
        <Stack.Screen name = 'Register' component={RegisterScreen}/>
        <Stack.Screen name = 'Profile' component={ProfileScreen}/>
        <Stack.Screen name = 'Posts' component={PostScreen}/>
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  card: {
    flex: 1,
    margin: 20,
    padding: 20,
    borderWidth: 3,
    borderColor: "#333",
    justifyContent: "flex-start",
  },
  smallButton: {
    borderWidth: 2,
    width: '30%', // Mỗi nút chiếm khoảng 30% chiều ngang
    borderColor: "#333",
    paddingVertical: 8,
    justifyContent: 'center',
  },
  title: {
    fontSize: 28,
    fontFamily: "Courier",
    textAlign: "center",
    marginBottom: 20,
    fontWeight: "bold",
  },
  label: {
    marginBottom: 6,
    fontFamily: "Courier",
    fontWeight: "bold",
    marginTop: 10,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50, // Bo tròn
    borderWidth: 2,
    borderColor: '#333',
    marginBottom: 10,
  },
  input: {
    borderWidth: 2,
    borderColor: "#333",
    fontFamily: "Courier",
    fontWeight: "bold",
    paddingHorizontal: 10,
    height: 50,
    alignSelf: "stretch",
  },
  forgot: {
    fontSize: 12,
    fontFamily: "Courier",
    marginTop: 10,
    marginBottom: 15,
    textAlign: "flex-start",
  },
  button: {
    borderWidth: 2,
    width: 120,
    borderColor: "#333",
    paddingVertical: 8,
    alignSelf: "center",
    marginTop: 10,
  },
  buttonText: {
    fontWeight: "bold",
    fontFamily: "Courier",
    textAlign: "center",
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'flex-end',
  },
  avatarPlaceholder: {
    borderWidth: 2,
    width: 60,
    height: 60,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 20,
  },
  inputdescription: {
    borderWidth: 2,
    borderColor: "#333",
    fontFamily: "Courier",
    fontWeight: "bold",
    paddingHorizontal: 10,
    height: 120,
    alignSelf: "stretch",
  },
  buttonGroup: { 
    flexDirection: 'row', 
    justifyContent: 'space-between',
    marginVertical: 20,
  },
  linkBtn: { alignSelf: "center", marginTop: 14 },
  linkText: { fontFamily: "Courier", textDecorationLine: "underline" },
});