import React, { useState, useEffect } from "react";
import { StyleSheet, TextInput, TouchableOpacity, Text, Alert, Image, View } from "react-native";
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import PostScreen from './PostScreen'
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from "@react-native-async-storage/async-storage";
import {getDBConnection, createTables, registerUser, loginUser} from './data/local_database'

const Stack = createStackNavigator();

function LoginScreen({navigation}) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  useEffect(() => {
    const checkLoginStatus = async () => {
      const isLoggedIn = await AsyncStorage.getItem('@is_logged_in');
      const savedUserData = await AsyncStorage.getItem('@login_data');
      if (isLoggedIn === 'true' && savedUserData) {
        // Nếu đã đăng nhập, nhảy thẳng vào trang Main
        const userData = JSON.parse(savedUserData);
        navigation.replace('Main', { userData });
      }
    };
    checkLoginStatus();
  }, []);
  const handleLogin = async () => {
    
    const db = await getDBConnection();
    await createTables(db);
    const foundUser = await loginUser(db, email, password);
    if(foundUser){
      try{
        await AsyncStorage.setItem('@is_logged_in', 'true');
        await AsyncStorage.setItem('@login_data', JSON.stringify(foundUser));
        navigation.reset({
          index: 0,
          routes: [{ name: 'Main', params: { userData: foundUser } }],
        });
      } catch(e) {
        console.error('Lỗi lưu trạng thái đăng nhập!', e);
      }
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

  const handleRegister = async () => {
    if (!name.trim() || !email.trim() || !password.trim()) {
      Alert.alert("Lỗi", "Vui lòng nhập đủ thông tin");
      return;
    }
    const db = await getDBConnection();
    await createTables(db);
    try{
      await registerUser(db, name, email, password);
      Alert.alert("Thành công", "Đã tạo tài khoản!", [
      { text: "OK", onPress: () => navigation.navigate('Login') }
    ]);
    }catch(e){
      Alert.alert("Lỗi", "Email này đã được đăng ký hoặc có lỗi xảy ra!");
    }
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
            onPress={ async () => {
              console.log("Đang thoát...");
              await AsyncStorage.removeItem('@is_logged_in');
              await AsyncStorage.removeItem('@login_data');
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

const Tab = createBottomTabNavigator();

function MainTab({ route }) {
  const { userData } = route.params || {}; 
  console.log("Đã mở maintab");

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          if (route.name === 'Home') {
            // Nếu đang ở Home, dùng icon home, nếu không dùng icon home-outline
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === 'ProfileTab') {
            iconName = focused ? 'person' : 'person-outline';
          }

          // Trả về component Icon tương ứng
          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#333',   // Màu khi Tab đang chọn (Đen)
        tabBarInactiveTintColor: 'gray', // Màu khi Tab không chọn
        tabBarStyle: { paddingBottom: 5, height: 60 }, // Chỉnh độ cao thanh Tab
      })}>
      <Tab.Screen 
        name="Home" 
        component={PostScreen} 
        options={{ tabBarLabel: 'Bản tin' }}
      />
      <Tab.Screen 
        name="ProfileTab" 
        component={ProfileScreen} 
        initialParams={{ userData }}
        options={{ tabBarLabel: 'Cá nhân' }}
      />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name='Login' component={LoginScreen}/>
        <Stack.Screen name='Register' component={RegisterScreen}/>        
        <Stack.Screen name='Main' component={MainTab}/>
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