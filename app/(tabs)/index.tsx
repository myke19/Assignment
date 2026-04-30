import { useState } from 'react';
import { ScrollView, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import styles from '@/styles/main';
import { Button } from '@react-navigation/elements';
import { useRouter } from 'expo-router';

export default function HomeScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigator= useRouter();

  const Click = () => {
    navigator.push("/explore")
  }


  return (
    <SafeAreaView style= {styles.container}>
      <ScrollView>

        <View>
          <Text style= {styles.email}></Text>
          <TextInput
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
          <TextInput secureTextEntry={true}
           value={password} 
           onChangeText={(val) => {
           setPassword(val);
          }}
           maxLength={12}
           placeholder="Password"
           style={styles.input}
           />
        </View>
        <View>       
        <Text> Login In</Text>
        <Text> or </Text>
        <small>
        <Button style= {styles.button}onPressIn={Click}>Login</Button>
        </small>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}


