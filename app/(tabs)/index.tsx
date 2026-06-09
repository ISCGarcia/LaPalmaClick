import { router } from 'expo-router';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function HomeScreen() {
  return (
    <View style={styles.container}>

      {/* Logo */}
      <View style={styles.logoContainer}>
        <Text style={styles.logo}>🌴</Text>
      </View>

      {/* AQUI ESTAMOS COMENZANDO CON LOS TITULOS PRINCIPALES DE LA APP DE LA PALMA*/}
      <Text style={styles.title}>La PalmaClick</Text>
      <Text style={styles.subtitle}>Restaurante & Bar</Text>

      {/* NUESTRO PRIMER BOTON DE EVALUACION HECHA POR EL CLIENTECITO*/}
      <TouchableOpacity
      style={[styles.card, styles.cliente]}
      onPress={() => router.push('/cliente')}>     
      <Text style={styles.cardTitle}>Cliente</Text>
      <Text style={styles.cardSubtitle}>Evalúa tu experiencia</Text>
      </TouchableOpacity>

     <TouchableOpacity
      style={[styles.card, styles.mesero]}
      onPress={() => router.push('/mesero')}>
    <Text style={styles.cardTitle}>Mesero</Text>
    <Text style={styles.cardSubtitle}> Encuesta asistida</Text> 
    </TouchableOpacity>

     <TouchableOpacity
      style={[styles.card, styles.admin]}
      onPress={() => router.push('/admin-login')}>
    <Text style={styles.cardTitle}>Administrador
    </Text>
    <Text style={styles.cardSubtitle}>Panel de control
    </Text>

</TouchableOpacity>

      <Text style={styles.footer}>Tu opinión nos ayuda a mejorar ✨</Text>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f3ebe7',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },

  logoContainer: {
    backgroundColor: '#e6d6cf',
    padding: 20,
    borderRadius: 50,
    marginBottom: 15,
  },

  logo: {
    fontSize: 40,
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2c1b12',
  },

  subtitle: {
    fontSize: 16,
    color: '#6e5a50',
    marginBottom: 20,
  },

  card: {
    width: '100%',
    padding: 20,
    borderRadius: 20,
    marginVertical: 8,
  },

  cliente: {
    backgroundColor: '#e7c5b5',
  },

  mesero: {
    backgroundColor: '#e7d6b5',
  },

  admin: {
    backgroundColor: '#c7d8d0',
  },

  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c1b12',
  },

  cardSubtitle: {
    fontSize: 14,
    color: '#5a4a42',
  },

  footer: {
    marginTop: 20,
    fontSize: 12,
    color: '#7a6a60',
  }
});
