import React, { useState } from 'react';
import { Alert, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const Inicio = () => {
  const [backgroundColor, setBackgroundColor] = useState('#ffffff');
  const [textColor, setTextColor] = useState('#000000');

  const colores = [
    '#FF5733', '#33FF57', '#3357FF', '#F333FF', 
    '#FF33A1', '#33FFF6', '#FFD733', '#8D33FF'
  ];

  const cambiarColor = (color: string) => {
    setBackgroundColor(color);
    const colorContrastante = calcularColorContrastante(color);
    setTextColor(colorContrastante);
    
    Alert.alert('Paleta de Colores', `Fondo cambiado a: ${color}`, [
      { text: 'OK' }
    ]);
  };

  const calcularColorContrastante = (hexcolor: string) => {
    const r = parseInt(hexcolor.substr(1, 2), 16);
    const g = parseInt(hexcolor.substr(3, 2), 16);
    const b = parseInt(hexcolor.substr(5, 2), 16);
    const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    return luminance > 0.5 ? '#000000' : '#FFFFFF';
  };

  return (
    <View style={[styles.container, { backgroundColor }]}>
      <Text style={[styles.titulo, { color: textColor }]}>Paleta de Colores</Text>
      <Text style={[styles.subtitulo, { color: textColor }]}>Inicio</Text>
      
      <View style={styles.paletaContainer}>
        <Text style={[styles.instruccion, { color: textColor }]}>
          🌈 Toca un color para cambiar el fondo
        </Text>
        
        <View style={styles.paleta}>
          {colores.map((color, index) => (
            <TouchableOpacity
              key={index}
              style={[
                styles.circuloColor,
                { backgroundColor: color }
              ]}
              onPress={() => cambiarColor(color)}
              activeOpacity={0.7}
            />
          ))}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'flex-start',
    paddingTop: 60,
  },
  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
  },
  subtitulo: {
    fontSize: 18,
    textAlign: 'center',
    marginBottom: 40,
    opacity: 0.8,
  },
  instruccion: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 20,
    fontStyle: 'italic',
  },
  paletaContainer: {
    alignItems: 'center',
  },
  paleta: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 15,
  },
  circuloColor: {
    width: 50,
    height: 50,
    borderRadius: 25,
    margin: 5,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
});

export default Inicio;