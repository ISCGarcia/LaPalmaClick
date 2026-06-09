// IMPORTAMOS useState PARA GUARDAR DATOS TEMPORALES
import { useState } from 'react';

// IMPORTAMOS COMPONENTES DE REACT NATIVE
import {
    Alert,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';

// IMPORTAMOS LA CONEXIÓN A FIREBASE
import { db } from '../firebaseconfig.js';

// IMPORTAMOS FUNCIONES DE FIRESTORE
import {
    addDoc,
    collection
} from 'firebase/firestore';


// FUNCIÓN PRINCIPAL DE LA PANTALLA CLIENTE
export default function ClienteScreen() {

  // ============================
  // ESTADOS PARA LAS RESPUESTAS
  // ============================

  // GUARDAR CALIFICACIÓN DE COMIDA
  const [comida, setComida] = useState(0);

  // GUARDAR CALIFICACIÓN DE SERVICIO
  const [servicio, setServicio] = useState(0);

  // GUARDAR CALIFICACIÓN DE AMBIENTE
  const [ambiente, setAmbiente] = useState(0);

  // GUARDAR CALIFICACIÓN DE LIMPIEZA
  const [limpieza, setLimpieza] = useState(0);

  // GUARDAR NOMBRE DEL MESERO
  const [mesero, setMesero] = useState('');

  // GUARDAR COMENTARIO DEL CLIENTE
  const [comentario, setComentario] = useState('');


  // ===================================
  // FUNCIÓN PARA ENVIAR A FIREBASE
  // ===================================

  const enviarEncuesta = async () => {

    try {

      // GUARDAMOS LOS DATOS EN FIRESTORE
      await addDoc(collection(db, 'encuestas'), {

        // CALIFICACIONES
        comida,
        servicio,
        ambiente,
        limpieza,

        // DATOS EXTRA
        mesero,
        comentario,

        // FECHA COMPLETA
        fecha: new Date(),

        // GUARDAMOS MES
        // ESTO SERVIRÁ PARA ESTADÍSTICAS MENSUALES
        mes: new Date().getMonth() + 1,

        // GUARDAMOS AÑO
        anio: new Date().getFullYear()

      });

      // MENSAJE DE ÉXITO
      Alert.alert(
        '¡Gracias!',
        'Tu evaluación fue enviada'
      );

    } catch (error) {

      // MOSTRAR ERROR EN CONSOLA
      console.log(error);

      // MENSAJE DE ERROR
      Alert.alert(
        'Error',
        'No se pudo enviar la encuesta'
      );
    }
  };


  // ===================================
  // COMPONENTE REUTILIZABLE DE EMOJIS
  // ===================================

  const EmojiButton = ({
    emoji,
    texto,
    valor,
    actual,
    setValor
  }) => (

    <TouchableOpacity

      // ESTILOS DEL EMOJI
      style={[
        styles.emojiCard,

        // SI ESTÁ SELECCIONADO
        // CAMBIA EL COLOR
        actual === valor && styles.selected
      ]}

      // AL PRESIONAR
      // GUARDA EL VALOR
      onPress={() => setValor(valor)}
    >

      {/* EMOJI */}
      <Text style={styles.emoji}>
        {emoji}
      </Text>

      {/* TEXTO */}
      <Text style={styles.emojiText}>
        {texto}
      </Text>

    </TouchableOpacity>
  );


  // ===================================
  // INTERFAZ VISUAL
  // ===================================

  return (

    // SCROLL PARA BAJAR EN LA PANTALLA
    <ScrollView style={styles.container}>

      {/* TÍTULO */}
      <Text style={styles.title}>
        Tu experiencia
      </Text>

      {/* SUBTÍTULO */}
      <Text style={styles.subtitle}>
        Cuéntanos cómo te fue
      </Text>


      {/* ========================= */}
      {/* PREGUNTA COMIDA */}
      {/* ========================= */}

      <Text style={styles.section}>
        🍽 ¿Cómo estuvo la comida?
      </Text>

      <View style={styles.row}>

        <EmojiButton
          emoji="😡"
          texto="Muy malo"
          valor={1}
          actual={comida}
          setValor={setComida}
        />

        <EmojiButton
          emoji="😕"
          texto="Malo"
          valor={2}
          actual={comida}
          setValor={setComida}
        />

        <EmojiButton
          emoji="😐"
          texto="Regular"
          valor={3}
          actual={comida}
          setValor={setComida}
        />

        <EmojiButton
          emoji="😊"
          texto="Bueno"
          valor={4}
          actual={comida}
          setValor={setComida}
        />

        <EmojiButton
          emoji="🤩"
          texto="Excelente"
          valor={5}
          actual={comida}
          setValor={setComida}
        />

      </View>


      {/* ========================= */}
      {/* PREGUNTA SERVICIO */}
      {/* ========================= */}

      <Text style={styles.section}>
        👨‍🍳 ¿Cómo fue el servicio?
      </Text>

      <View style={styles.row}>

        <EmojiButton emoji="😡" texto="Muy malo" valor={1} actual={servicio} setValor={setServicio} />

        <EmojiButton emoji="😕" texto="Malo" valor={2} actual={servicio} setValor={setServicio} />

        <EmojiButton emoji="😐" texto="Regular" valor={3} actual={servicio} setValor={setServicio} />

        <EmojiButton emoji="😊" texto="Bueno" valor={4} actual={servicio} setValor={setServicio} />

        <EmojiButton emoji="🤩" texto="Excelente" valor={5} actual={servicio} setValor={setServicio} />

      </View>

      {/* PREGUNTA AMBIENTE */}


      <Text style={styles.section}>
        🎵 ¿Cómo estuvo el ambiente?
      </Text>

      <View style={styles.row}>

        <EmojiButton emoji="😡" texto="Muy malo" valor={1} actual={ambiente} setValor={setAmbiente} />

        <EmojiButton emoji="😕" texto="Malo" valor={2} actual={ambiente} setValor={setAmbiente} />

        <EmojiButton emoji="😐" texto="Regular" valor={3} actual={ambiente} setValor={setAmbiente} />

        <EmojiButton emoji="😊" texto="Bueno" valor={4} actual={ambiente} setValor={setAmbiente} />

        <EmojiButton emoji="🤩" texto="Excelente" valor={5} actual={ambiente} setValor={setAmbiente} />

      </View>


      {/* ========================= */}
      {/* PREGUNTA LIMPIEZA */}
      {/* ========================= */}

      <Text style={styles.section}>
        ✨ ¿Cómo estuvo la limpieza?
      </Text>

      <View style={styles.row}>

        <EmojiButton emoji="😡" texto="Muy malo" valor={1} actual={limpieza} setValor={setLimpieza} />

        <EmojiButton emoji="😕" texto="Malo" valor={2} actual={limpieza} setValor={setLimpieza} />

        <EmojiButton emoji="😐" texto="Regular" valor={3} actual={limpieza} setValor={setLimpieza} />

        <EmojiButton emoji="😊" texto="Bueno" valor={4} actual={limpieza} setValor={setLimpieza} />

        <EmojiButton emoji="🤩" texto="Excelente" valor={5} actual={limpieza} setValor={setLimpieza} />

      </View>


      {/* ========================= */}
      {/* INPUT MESERO */}
      {/* ========================= */}

      <Text style={styles.label}>
        👤 Nombre del mesero
      </Text>

      <TextInput

        // ESTILO DEL INPUT
        style={styles.input}

        // TEXTO DE EJEMPLO
        placeholder="Ej: Carlos"

        // VALOR ACTUAL
        value={mesero}

        // ACTUALIZAR ESTADO
        onChangeText={setMesero}
      />


      {/* ========================= */}
      {/* INPUT COMENTARIO */}
      {/* ========================= */}

      <Text style={styles.label}>
        💬 Comentario adicional
      </Text>

      <TextInput

        style={styles.textArea}

        // PERMITE VARIAS LÍNEAS
        multiline

        placeholder="¿Algo que quieras compartirnos?"

        value={comentario}

        onChangeText={setComentario}
      />


      {/* ========================= */}
      {/* BOTÓN ENVIAR */}
      {/* ========================= */}

      <TouchableOpacity

        style={styles.button}

        // EJECUTA LA FUNCIÓN
        onPress={enviarEncuesta}
      >

        <Text style={styles.buttonText}>
          Enviar evaluación
        </Text>

      </TouchableOpacity>

    </ScrollView>
  );
}


// ===================================
// ESTILOS
// ===================================

const styles = StyleSheet.create({

  // CONTENEDOR PRINCIPAL
  container: {
    flex: 1,
    backgroundColor: '#f6f1ef',
    padding: 20
  },

  // TÍTULO PRINCIPAL
  title: {
    fontSize: 34,
    fontWeight: 'bold',
    marginTop: 40,
    color: '#2c1b12'
  },

  // SUBTÍTULO
  subtitle: {
    fontSize: 18,
    color: '#7b6a60',
    marginBottom: 20
  },

  // TEXTO DE PREGUNTAS
  section: {
    fontSize: 22,
    fontWeight: 'bold',
    marginTop: 25,
    marginBottom: 15
  },

  // FILA DE EMOJIS
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  },

  // TARJETA DEL EMOJI
  emojiCard: {
    backgroundColor: '#fff',
    width: 68,
    height: 100,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center'
  },

  // ESTILO CUANDO SE SELECCIONA
  selected: {
    borderWidth: 3,
    borderColor: '#ff8a65',
    backgroundColor: '#ffe6dd'
  },

  // TAMAÑO DEL EMOJI
  emoji: {
    fontSize: 30
  },

  // TEXTO DEL EMOJI
  emojiText: {
    textAlign: 'center',
    marginTop: 5,
    fontSize: 12
  },

  // LABELS
  label: {
    fontSize: 20,
    marginTop: 25,
    marginBottom: 10
  },

  // INPUT SIMPLE
  input: {
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 15
  },

  // ÁREA DE TEXTO
  textArea: {
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 15,
    height: 120
  },

  // BOTÓN ENVIAR
  button: {
    backgroundColor: '#d45d32',
    padding: 18,
    borderRadius: 18,
    alignItems: 'center',
    marginTop: 30,
    marginBottom: 50
  },

  // TEXTO BOTÓN
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold'
  }

});