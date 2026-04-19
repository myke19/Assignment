import { useState } from 'react';
import { ScrollView, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import styles from '@/styles/main';
import { Button } from '@react-navigation/elements';

export default function HomeScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [seePassword, setSeePassword] = useState(true);
  const [checkEmail, setCheckEmail] = useState("");

  const handleLogin = () => {
    const checkEmail = setCheckEmail(email)
    if (email) {
      alert("success Login")
    } else {
      alert(checkEmail)
    }
  }


  return (
    <SafeAreaView style= {styles.container}>
      <ScrollView>

        <View>
          <Text style= {styles.email}></Text>
          <TextInput secureTextEntry={true}
           value={email} 
           onChangeText={(val) => {
           setEmail(val);
          }}
           placeholder="Email"
           style={styles.input}
           />
        </View>

        <View>
          <Text style= {styles.password}></Text>
          <TextInput secureTextEntry={seePassword}
           value={password} 
           onChangeText={(val) => {
           setPassword(val);
          }}
           maxLength={12}
           placeholder="Password"
           style={styles.input}
           />
        </View>
        <Button style= {styles.button}onPressIn={handleLogin}>Login</Button>

        <view style= { styles.box}>
        <Text style={styles.text}>{email}</Text>
        </view>
      </ScrollView>
    </SafeAreaView>
  );
}


