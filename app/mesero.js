// ========================================
// IMPORTAR useState
// ========================================

import { useState } from 'react';


// ========================================
// IMPORTAR COMPONENTES
// ========================================

import {
  Alert,
  ScrollView,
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
// IMPORTAR FIREBASE
// ========================================

import { db } from '../firebaseconfig';


// ========================================
// IMPORTAR FIRESTORE
// ========================================

import {
  addDoc,
  collection
} from 'firebase/firestore';


// ========================================
// COMPONENTE PRINCIPAL
// ========================================

export default function MeseroScreen() {

  // ========================================
  // ESTADOS
  // ========================================

  // CALIFICACIONES
  const [comida, setComida] = useState(0);

  const [servicio, setServicio] = useState(0);

  const [ambiente, setAmbiente] = useState(0);

  const [limpieza, setLimpieza] = useState(0);

  // COMENTARIO
  const [comentario, setComentario] = useState('');

  // NOMBRE MESERO
  const [mesero, setMesero] = useState('');


  // ========================================
  // ENVIAR ENCUESTA
  // ========================================

  const enviarEncuesta = async () => {

    // VALIDAR CAMPOS
    if (
      comida === 0 ||
      servicio === 0 ||
      ambiente === 0 ||
      limpieza === 0
    ) {

      Alert.alert(
        'Error',
        'Completa todas las calificaciones'
      );

      return;
    }

    try {

      // GUARDAR EN FIREBASE
      await addDoc(collection(db, 'encuestas'), {

        comida,
        servicio,
        ambiente,
        limpieza,
        comentario,
        mesero,

        // FECHA
        fecha: new Date(),

        // MES
        mes: new Date().getMonth() + 1,

        // AÑO
        anio: new Date().getFullYear()

      });


      // MENSAJE
      Alert.alert(
        'Gracias',
        'Encuesta enviada correctamente'
      );


      // LIMPIAR CAMPOS
      setComida(0);

      setServicio(0);

      setAmbiente(0);

      setLimpieza(0);

      setComentario('');

      setMesero('');


      // VOLVER AL INICIO
      setTimeout(() => {

        router.push('/');

      }, 3000);

    } catch (error) {

      console.log(error);

      Alert.alert(
        'Error',
        'No se pudo enviar la encuesta'
      );
    }
  };


  // ========================================
  // COMPONENTE EMOJIS
  // ========================================

  const renderEmojis = (
    valor,
    setValor
  ) => {

    const emojis = [
      '😡',
      '😕',
      '😐',
      '😊',
      '😍'
    ];

    return (

      <View style={styles.emojiContainer}>

        {
          emojis.map((emoji, index) => {

            const numero = index + 1;

            return (

              <TouchableOpacity
                key={index}
                onPress={() => setValor(numero)}
              >

                <Text style={[
                  styles.emoji,

                  valor === numero &&
                  styles.emojiSeleccionado
                ]}>

                  {emoji}

                </Text>

              </TouchableOpacity>

            );
          })
        }

      </View>

    );
  };


  // ========================================
  // INTERFAZ
  // ========================================

  return (

    <ScrollView style={styles.container}>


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
      {/* TÍTULO */}
      {/* ================================= */}

      <Text style={styles.title}>
        Encuesta asistida
      </Text>

      <Text style={styles.subtitle}>
        El mesero está ayudando al cliente
      </Text>


      {/* ================================= */}
      {/* INPUT MESERO */}
      {/* ================================= */}

      <Text style={styles.label}>
        Nombre del mesero
      </Text>

      <TextInput

        style={styles.input}

        placeholder="Escribe nombre"

        value={mesero}

        onChangeText={setMesero}
      />


      {/* ================================= */}
      {/* COMIDA */}
      {/* ================================= */}

      <Text style={styles.label}>
        🍽 Calidad de comida
      </Text>

      {renderEmojis(comida, setComida)}


      {/* ================================= */}
      {/* SERVICIO */}
      {/* ================================= */}

      <Text style={styles.label}>
        🤝 Servicio
      </Text>

      {renderEmojis(servicio, setServicio)}


      {/* ================================= */}
      {/* AMBIENTE */}
      {/* ================================= */}

      <Text style={styles.label}>
        🎵 Ambiente
      </Text>

      {renderEmojis(ambiente, setAmbiente)}


      {/* ================================= */}
      {/* LIMPIEZA */}
      {/* ================================= */}

      <Text style={styles.label}>
        ✨ Limpieza
      </Text>

      {renderEmojis(limpieza, setLimpieza)}


      {/* ================================= */}
      {/* COMENTARIO */}
      {/* ================================= */}

      <Text style={styles.label}>
        💬 Comentario
      </Text>

      <TextInput

        style={styles.textArea}

        placeholder="Escribe un comentario"

        multiline

        value={comentario}

        onChangeText={setComentario}
      />


      {/* ================================= */}
      {/* BOTÓN */}
      {/* ================================= */}

      <TouchableOpacity
        style={styles.button}
        onPress={enviarEncuesta}
      >

        <Text style={styles.buttonText}>
          Enviar encuesta
        </Text>

      </TouchableOpacity>

    </ScrollView>
  );
}


// ========================================
// ESTILOS
// ========================================

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#f7f4f2',
    padding: 25
  },

  back: {
    marginTop: 50,
    marginBottom: 20,
    fontSize: 18,
    color: '#8b5e3c'
  },

  title: {
    fontSize: 38,
    fontWeight: 'bold',
    color: '#2b140c'
  },

  subtitle: {
    fontSize: 18,
    color: '#7b6a60',
    marginTop: 10,
    marginBottom: 40
  },

  label: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 15,
    marginTop: 20
  },

  input: {
    backgroundColor: '#fff',
    padding: 18,
    borderRadius: 18,
    fontSize: 18
  },

  textArea: {
    backgroundColor: '#fff',
    height: 120,
    borderRadius: 18,
    padding: 20,
    textAlignVertical: 'top',
    fontSize: 18
  },

  emojiContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10
  },

  emoji: {
    fontSize: 42,
    opacity: 0.5
  },

  emojiSeleccionado: {
    opacity: 1,
    transform: [{ scale: 1.2 }]
  },

  button: {
    backgroundColor: '#8b5e3c',
    padding: 22,
    borderRadius: 22,
    alignItems: 'center',
    marginTop: 40,
    marginBottom: 50
  },

  buttonText: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold'
  }

});