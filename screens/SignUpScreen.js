import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
import { supabase } from '../lib/supabase'; // Importe a configuração do Supabase

const SignUpScreen = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSignUp = async () => {
    setLoading(true);
    
    try {
      // 1. Cadastra no sistema de autenticação
      const { data: { user }, error: authError } = await supabase.auth.signUp({
        email: email,
        password: password,
        options: {
          data: {
            full_name: fullName // Salva no user_metadata
          }
        }
      });

      if (authError) throw authError;

      // 2. Cria o registro na tabela profiles
      const { error: profileError } = await supabase
        .from('profiles')
        .insert([
          {
            id: user.id, // Mesmo ID do usuário autenticado
            email: email,
            full_name: fullName
          }
        ]);

      if (profileError) throw profileError;

      Alert.alert('Sucesso!', 'Verifique seu email para confirmação');
      navigation.navigate('Login');

    } catch (error) {
      Alert.alert('Erro', error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={{ flex: 1, padding: 20, justifyContent: 'center' }}>
      <Text style={{ fontSize: 24, marginBottom: 20 }}>Criar Conta</Text>
      
      <TextInput
        placeholder="Nome Completo"
        value={fullName}
        onChangeText={setFullName}
        style={{ marginBottom: 10, padding: 10, borderWidth: 1 }}
      />
      
      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
        style={{ marginBottom: 10, padding: 10, borderWidth: 1 }}
      />
      
      <TextInput
        placeholder="Senha"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        style={{ marginBottom: 20, padding: 10, borderWidth: 1 }}
      />

      <TouchableOpacity 
        onPress={handleSignUp}
        disabled={loading}
        style={{ backgroundColor: 'blue', padding: 15, alignItems: 'center' }}
      >
        {loading ? (
          <ActivityIndicator color="white" />
        ) : (
          <Text style={{ color: 'white' }}>Cadastrar</Text>
        )}
      </TouchableOpacity>
    </View>
  );
};

export default SignUpScreen;