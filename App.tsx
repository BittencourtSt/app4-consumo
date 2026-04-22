import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import React, { useState } from 'react';
import TextInput from './src/components/TextInput';
import Alert from './src/components/Alert';
import ButtonCalcular from './src/components/Button';

const App: React.FC = () => {
  const [distancia, setDistancia] = useState<string>('');
  const [litros, setLitros] = useState<string>('');
  const [resultado, setResultado] = useState<string | null>(null);

  const calcularConsumo = () => {
    const km = parseFloat(distancia);
    const l = parseFloat(litros);

    if (!km || km <= 0) {
      Alert('Atenção!', 'A distância percorrida deve ser maior que zero!');
      return;
    }

    if (!l || l <= 0) {
      Alert('Atenção!', 'O consumo em litros deve ser maior que zero!');
      return;
    }

    const consumoMedio = km / l;
    setResultado(consumoMedio.toFixed(2));
  };

  return (
    <View style={styles.container}>
      <StatusBar style="auto" />

      <TextInput label="Distância percorrida (km)" value={distancia} onChangeText={setDistancia} />
      <TextInput label="Combustível gasto (l)" value={litros} onChangeText={setLitros} />
      <ButtonCalcular title="CALCULAR" onPress={calcularConsumo} />

      {resultado && <Text style={styles.resultado}>Consumo médio: {resultado} km/l</Text>}
    </View>
  );
};

export default App;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#f7ea39',
  },
  resultado: {
    marginTop: 20,
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
  },
});