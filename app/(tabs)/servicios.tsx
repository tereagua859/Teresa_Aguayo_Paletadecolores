import React, { useState } from 'react';
import { Alert, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const Servicios = () => {
  const [textColor, setTextColor] = useState('#000000');
  const [backgroundColor, setBackgroundColor] = useState('#ffffff');

  const colores = [
    '#FF5733', '#33FF57', '#3357FF', '#F333FF', 
    '#FF33A1', '#33FFF6', '#FFD733', '#8D33FF',
    '#FF0000', '#00FF00', '#0000FF', '#FFFF00',
    '#FF00FF', '#00FFFF', '#800080', '#FFA500'
  ];

  const cambiarColorTexto = (color: string) => {
    setTextColor(color);
    const colorFondoContrastante = calcularColorContrastante(color);
    setBackgroundColor(colorFondoContrastante);
    
    Alert.alert('Paleta de Colores', `Texto cambiado a: ${color}`, [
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
      <Text style={[styles.titulo, { color: textColor }]}>Editor de Colores</Text>
      <Text style={[styles.subtitulo, { color: textColor }]}>Paleta de Colores App</Text>
      
      <View style={styles.paletaContainer}>
        <Text style={[styles.instruccion, { color: textColor }]}>
          🎨 Toca un color para cambiar el texto
        </Text>
        
        <View style={styles.paleta}>
          {colores.map((color, index) => (
            <TouchableOpacity
              key={index}
              style={[
                styles.circuloColor,
                { backgroundColor: color }
              ]}
              onPress={() => cambiarColorTexto(color)}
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
    gap: 10,
  },
  circuloColor: {
    width: 40,
    height: 40,
    borderRadius: 20,
    margin: 4,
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

export default Servicios;