import React, { useState } from 'react';
import { Text, TextInput, TouchableOpacity, View } from 'react-native';

// ✅ Définition des props attendues
interface PasswordInputProps {
  value: string;
  onChangeText: (text: string) => void;
}

export default function PasswordInput({ value, onChangeText }: PasswordInputProps) {
  const [show, setShow] = useState(false);

  return (
    <View style={{ marginBottom: 15 }}>
      <Text style={{ fontSize: 16, marginBottom: 4 }}>Mot de passe :</Text>
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <TextInput
          style={{
            flex: 1,
            borderWidth: 1,
            borderColor: '#ccc',
            borderRadius: 6,
            padding: 10,
          }}
          value={value}
          onChangeText={onChangeText}
          placeholder="Votre mot de passe"
          secureTextEntry={!show}
        />
        <TouchableOpacity onPress={() => setShow(!show)}>
          <Text style={{ marginLeft: 8 }}>{show ? '🙈' : '👁️'}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
