// ========================================
// IMPORTAR useState
// ========================================

import { useState } from 'react';


// ========================================
// IMPORTAR COMPONENTES
// ========================================

import {
  Alert,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';


// ========================================
// IMPORTAR ROUTER
// ========================================

import { router } from 'expo-router';


// ========================================
// COMPONENTE LOGIN ADMIN
// ========================================

export default function AdminLogin() {

  // ========================================
  // ESTADOS
  // ========================================

  // GUARDAR USUARIO
  const [usuario, setUsuario] = useState('');

  // GUARDAR PASSWORD
  const [password, setPassword] = useState('');

  // MOSTRAR U OCULTAR PASSWORD
  const [mostrarPassword, setMostrarPassword]
    = useState(false);


  // ========================================
  // FUNCIÓN LOGIN
  // ========================================

  const iniciarSesion = () => {

    // USUARIO Y PASSWORD POR DEFAULT
    const usuarioCorrecto = 'admin';

    const passwordCorrecta = '12345';


    // VALIDAR LOGIN
    if (
      usuario === usuarioCorrecto &&
      password === passwordCorrecta
    ) {

      // ENTRAR A ADMIN
      router.push('/admin');

    } else {

      // MOSTRAR ERROR
      Alert.alert(
        'Error',
        'Usuario o contraseña incorrectos'
      );
    }
  };


  // ========================================
  // INTERFAZ
  // ========================================

  return (

    <View style={styles.container}>


      {/* ================================= */}
      {/* BOTÓN VOLVER */}
      {/* ================================= */}

      <TouchableOpacity
        onPress={() => router.back()}
      >

        <Text style={styles.back}>
          ← Volver
        </Text>

      </TouchableOpacity>


      {/* ================================= */}
      {/* ICONO */}
      {/* ================================= */}

      <View style={styles.iconContainer}>

        <Text style={styles.icon}>
          🛡️
        </Text>

      </View>


      {/* ================================= */}
      {/* TÍTULOS */}
      {/* ================================= */}

      <Text style={styles.title}>
        Acceso Admin
      </Text>

      <Text style={styles.subtitle}>
        La PalmaClick
      </Text>


      {/* ================================= */}
      {/* INPUT USUARIO */}
      {/* ================================= */}

      <Text style={styles.label}>
        Usuario
      </Text>

      <TextInput

        style={styles.input}

        placeholder="Ingresa usuario"

        value={usuario}

        onChangeText={setUsuario}
      />


      {/* ================================= */}
      {/* INPUT PASSWORD */}
      {/* ================================= */}

      <Text style={styles.label}>
        Contraseña
      </Text>

      <View style={styles.passwordContainer}>


        <TextInput

          style={styles.passwordInput}

          placeholder="Ingresa contraseña"

          secureTextEntry={!mostrarPassword}

          value={password}

          onChangeText={setPassword}
        />


        {/* BOTÓN OJO */}
        <TouchableOpacity
          onPress={() =>
            setMostrarPassword(!mostrarPassword)
          }
        >

          <Text style={styles.eye}>
            👁️
          </Text>

        </TouchableOpacity>

      </View>


      {/* ================================= */}
      {/* BOTÓN LOGIN */}
      {/* ================================= */}

      <TouchableOpacity

        style={styles.button}

        onPress={iniciarSesion}
      >

        <Text style={styles.buttonText}>
          Ingresar
        </Text>

      </TouchableOpacity>


      {/* ================================= */}
      {/* TEXTO INFERIOR */}
      {/* ================================= */}

      <Text style={styles.footer}>

        Credenciales de acceso solo para
        administradores

      </Text>

    </View>
  );
}


// ========================================
// ESTILOS
// ========================================

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#f7f4f2',
    padding: 25,
    justifyContent: 'center'
  },

  back: {
    fontSize: 18,
    color: '#7b6a60',
    marginBottom: 40
  },

  iconContainer: {
    alignSelf: 'center',
    backgroundColor: '#f4e2da',
    width: 110,
    height: 110,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 30
  },

  icon: {
    fontSize: 45
  },

  title: {
    fontSize: 42,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#2b140c'
  },

  subtitle: {
    textAlign: 'center',
    color: '#8d7b72',
    fontSize: 20,
    marginTop: 10,
    marginBottom: 50
  },

  label: {
    fontSize: 20,
    marginBottom: 10,
    fontWeight: '600'
  },

  input: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 18,
    marginBottom: 30,
    fontSize: 18
  },

  passwordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 18,
    paddingHorizontal: 20,
    marginBottom: 30
  },

  passwordInput: {
    flex: 1,
    paddingVertical: 20,
    fontSize: 18
  },

  eye: {
    fontSize: 24
  },

  button: {
    backgroundColor: '#dfa08c',
    padding: 22,
    borderRadius: 20,
    alignItems: 'center'
  },

  buttonText: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold'
  },

  footer: {
    textAlign: 'center',
    marginTop: 40,
    color: '#7b6a60',
    fontSize: 17
  }

});