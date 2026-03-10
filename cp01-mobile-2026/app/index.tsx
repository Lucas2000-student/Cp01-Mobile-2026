import { auth } from "../services/firebase";
import { signInWithEmailAndPassword, createUserWithEmailAndPassword} from "firebase/auth";
import { useState } from "react";
import { Button, StyleSheet, TextInput, View } from "react-native";
import { useRouter } from "expo-router";

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const navegar = useRouter();
 
    const login = async () => {
        if (!email || !password) {
            alert("Preencha todos os campos!");
            return;
        }

        try {
            const credential = await signInWithEmailAndPassword(auth, email, password)

            navegar.push({
                pathname: "/logado",
                params: { email: email }
            })
            const token = await credential.user.getIdToken()
            console.log(token)
        } catch (error: any) {

            navegar.push({
                pathname: "/naoLogado",
                params: { email: email, erro: error}
            })
        }
    }

    const signUp = async () => {

        if (!email || !password) {
            alert("Preencha todos os campos!");
            return;
        }

        try {
            const credential = await createUserWithEmailAndPassword(auth, email, password)
            navegar.push({
                pathname: "/cadastrado",
                params: { email: email }
            })
            const token = await credential.user.getIdToken()
            console.log(token)
        } catch (error: any) {
            navegar.push({
                pathname: "/naoCadastrado",
                params: { email: email, erro: error}
            })
        }
    }
 
    return (
        <View style={ styles.container }>
            <TextInput style={ styles.input } placeholder='Digite seu E-mail' onChangeText={(text) => setEmail(text)}/>
            <TextInput style={ styles.input } secureTextEntry placeholder='Digite sua senha' onChangeText={(text) => setPassword(text)}/>
            <Button title='Login' onPress={login}/>
            <Button title='Cadastrar' onPress={signUp}/>
        </View>

    )
}

const styles = StyleSheet.create({
    container: { padding: 16, gap: 16 },
    input: { borderWidth: 2, borderColor: '#3d6da4', borderRadius: 16, height: 36 }
})