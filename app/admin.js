// ========================================
// IMPORTAR HOOKS
// ========================================

import { useEffect, useState } from 'react';


// ========================================
// IMPORTAR COMPONENTES
// ========================================

import {
    Dimensions,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';


// ========================================
// IMPORTAR FIREBASE
// ========================================

import { db } from '../firebaseconfig';


// ========================================
// IMPORTAR FIRESTORE
// ========================================

import {
    collection,
    getDocs
} from 'firebase/firestore';


// ========================================
// IMPORTAR GRÁFICAS
// ========================================

import {
    BarChart
} from 'react-native-chart-kit';


// ========================================
// IMPORTAR PDF
// ========================================

import * as Print from 'expo-print';

import * as Sharing from 'expo-sharing';


// ========================================
// IMPORTAR ROUTER
// ========================================

import { router } from 'expo-router';


// ========================================
// OBTENER ANCHO PANTALLA
// ========================================

const screenWidth = Dimensions.get('window').width;


// ========================================
// COMPONENTE PRINCIPAL
// ========================================

export default function AdminScreen() {

  // ========================================
  // ESTADOS
  // ========================================

  // GUARDAR ENCUESTAS
  const [encuestas, setEncuestas] = useState([]);

  // ALERTAS DE CALIFICACIONES BAJAS
  const [calificacionesBajas, setCalificacionesBajas]
    = useState([]);

  // PROMEDIOS
  const [promedioGeneral, setPromedioGeneral]
    = useState(0);

  const [promedioComida, setPromedioComida]
    = useState(0);

  const [promedioServicio, setPromedioServicio]
    = useState(0);

  const [promedioAmbiente, setPromedioAmbiente]
    = useState(0);

  const [promedioLimpieza, setPromedioLimpieza]
    = useState(0);

  // PORCENTAJE EXCELENTE
  const [porcentajeExcelente, setPorcentajeExcelente]
    = useState(0);


  // ========================================
  // OBTENER ENCUESTAS FIREBASE
  // ========================================

  const obtenerEncuestas = async () => {

    try {

      // LEER COLECCIÓN
      const querySnapshot = await getDocs(
        collection(db, 'encuestas')
      );

      // ARRAY TEMPORAL
      const lista = [];

      // RECORRER DOCUMENTOS
      querySnapshot.forEach((doc) => {

        lista.push(doc.data());

      });

      // GUARDAR ENCUESTAS
      setEncuestas(lista);


      // ========================================
      // DETECTAR MALAS CALIFICACIONES
      // ========================================

      const bajas = lista.filter((item) => {

        const promedio = (
          item.comida +
          item.servicio +
          item.ambiente +
          item.limpieza
        ) / 4;

        return promedio <= 2.5;

      });

      // GUARDAR ALERTAS
      setCalificacionesBajas(bajas);


      // ========================================
      // SUMAR CALIFICACIONES
      // ========================================

      const sumaComida = lista.reduce(
        (acc, item) => acc + item.comida,
        0
      );

      const sumaServicio = lista.reduce(
        (acc, item) => acc + item.servicio,
        0
      );

      const sumaAmbiente = lista.reduce(
        (acc, item) => acc + item.ambiente,
        0
      );

      const sumaLimpieza = lista.reduce(
        (acc, item) => acc + item.limpieza,
        0
      );


      // ========================================
      // CALCULAR PROMEDIOS
      // ========================================

      setPromedioComida(
        (sumaComida / lista.length).toFixed(1)
      );

      setPromedioServicio(
        (sumaServicio / lista.length).toFixed(1)
      );

      setPromedioAmbiente(
        (sumaAmbiente / lista.length).toFixed(1)
      );

      setPromedioLimpieza(
        (sumaLimpieza / lista.length).toFixed(1)
      );


      // ========================================
      // PROMEDIO GENERAL
      // ========================================

      const sumaGeneral = lista.reduce(
        (acc, item) => {

          const promedio = (
            item.comida +
            item.servicio +
            item.ambiente +
            item.limpieza
          ) / 4;

          return acc + promedio;

        },
        0
      );

      setPromedioGeneral(
        (sumaGeneral / lista.length).toFixed(1)
      );


      // ========================================
      // CALIFICACIONES EXCELENTES
      // ========================================

      const excelentes = lista.filter((item) => {

        const promedio = (
          item.comida +
          item.servicio +
          item.ambiente +
          item.limpieza
        ) / 4;

        return promedio >= 4.5;

      });

      const porcentaje = (
        (excelentes.length / lista.length) * 100
      ).toFixed(0);

      setPorcentajeExcelente(porcentaje);

    } catch (error) {

      console.log(error);

    }
  };


  // ========================================
  // GENERAR PDF
  // ========================================

  const generarPDF = async () => {

    // HTML PDF
    const html = `

      <h1>Reporte Administrativo</h1>

      <h2>La PalmaClick</h2>

      <hr />

      <h3>Estadísticas</h3>

      <p>
      Total encuestas:
      ${encuestas.length}
      </p>

      <p>
      Promedio general:
      ${promedioGeneral}
      </p>

      <p>
      Excelente:
      ${porcentajeExcelente}%
      </p>

      <hr />

      <h3>Comentarios</h3>

      ${encuestas.map((item) => `

        <div style="margin-bottom:20px;">

          <p>
          <b>Mesero:</b>
          ${item.mesero || 'No especificado'}
          </p>

          <p>
          <b>Comentario:</b>
          ${item.comentario || 'Sin comentario'}
          </p>

          <p>
          Comida:
          ${item.comida}
          </p>

          <p>
          Servicio:
          ${item.servicio}
          </p>

          <p>
          Ambiente:
          ${item.ambiente}
          </p>

          <p>
          Limpieza:
          ${item.limpieza}
          </p>

        </div>

      `).join('')}

    `;

    // CREAR PDF
    const file = await Print.printToFileAsync({

      html

    });

    // COMPARTIR PDF
    await Sharing.shareAsync(file.uri);
  };


  // ========================================
  // EJECUTAR AL ABRIR
  // ========================================

  useEffect(() => {

    obtenerEncuestas();

  }, []);


  // ========================================
  // INTERFAZ
  // ========================================

  return (

    <ScrollView style={styles.container}>


      {/* ================================= */}
      {/* HEADER */}
      {/* ================================= */}

      <View style={styles.header}>


        {/* BOTÓN VOLVER */}
        <TouchableOpacity
          onPress={() => router.back()}
        >

          <Text style={styles.back}>
            ←
          </Text>

        </TouchableOpacity>


        {/* TÍTULOS */}
        <View>

          <Text style={styles.title}>
            Panel Admin
          </Text>

          <Text style={styles.subtitle}>
            La PalmaClick
          </Text>

        </View>


        {/* BOTONES */}
        <View style={styles.headerButtons}>


          {/* RECARGAR */}
          <TouchableOpacity
            style={styles.circleButton}
            onPress={obtenerEncuestas}
          >

            <Text style={styles.circleIcon}>
              ↻
            </Text>

          </TouchableOpacity>


          {/* PDF */}
          <TouchableOpacity
            style={styles.circleButton}
            onPress={generarPDF}
          >

            <Text style={styles.circleIcon}>
              ⤓
            </Text>

          </TouchableOpacity>

        </View>

      </View>


      {/* ================================= */}
      {/* ALERTAS */}
      {/* ================================= */}

      {
        calificacionesBajas.length > 0 && (

          <Text style={styles.alerta}>

            ⚠️ Calificaciones bajas
            ({calificacionesBajas.length})

          </Text>

        )
      }


      {/* ================================= */}
      {/* TARJETAS MALAS CALIFICACIONES */}
      {/* ================================= */}

      {
        calificacionesBajas.map((item, index) => {

          const promedio = (
            (
              item.comida +
              item.servicio +
              item.ambiente +
              item.limpieza
            ) / 4
          ).toFixed(1);

          return (

            <View
              key={index}
              style={styles.badCard}
            >

              <Text style={styles.badTitle}>

                😡 Calificación:
                {' '}
                {promedio} / 5

              </Text>

              <Text style={styles.badDate}>

                👨‍🍳
                {' '}
                {item.mesero || 'No especificado'}

              </Text>

              <Text style={styles.badInfo}>

                🍽 {item.comida}
                {'   '}

                🤝 {item.servicio}
                {'   '}

                🎵 {item.ambiente}
                {'   '}

                ✨ {item.limpieza}

              </Text>

              {
                item.comentario && (

                  <Text style={styles.badComment}>

                    💬
                    {' '}
                    "{item.comentario}"

                  </Text>

                )
              }

            </View>

          );
        })
      }


      {/* ================================= */}
      {/* GRID ESTADÍSTICAS */}
      {/* ================================= */}

      <View style={styles.grid}>


        {/* TOTAL */}
        <View style={styles.card}>

          <Text style={styles.cardIcon}>
            👥
          </Text>

          <Text style={styles.cardNumber}>
            {encuestas.length}
          </Text>

          <Text style={styles.cardLabel}>
            Total encuestas
          </Text>

        </View>


        {/* PROMEDIO */}
        <View style={styles.card}>

          <Text style={styles.cardIcon}>
            ⭐
          </Text>

          <Text style={styles.cardNumber}>
            {promedioGeneral}
          </Text>

          <Text style={styles.cardLabel}>
            Calificación promedio
          </Text>

        </View>


        {/* COMENTARIOS */}
        <View style={styles.card}>

          <Text style={styles.cardIcon}>
            💬
          </Text>

          <Text style={styles.cardNumber}>

            {
              encuestas.filter(
                item => item.comentario
              ).length
            }

          </Text>

          <Text style={styles.cardLabel}>
            Con comentarios
          </Text>

        </View>


        {/* EXCELENTES */}
        <View style={styles.card}>

          <Text style={styles.cardIcon}>
            📈
          </Text>

          <Text style={styles.cardNumber}>
            {porcentajeExcelente}%
          </Text>

          <Text style={styles.cardLabel}>
            Excelente (%)
          </Text>

        </View>

      </View>


      {/* ================================= */}
      {/* GRÁFICA */}
      {/* ================================= */}

      <Text style={styles.sectionTitle}>
        Estadísticas generales
      </Text>


      <BarChart

        data={{

          labels: [
            'Comida',
            'Servicio',
            'Ambiente',
            'Limpieza'
          ],

          datasets: [
            {
              data: [
                Number(promedioComida),
                Number(promedioServicio),
                Number(promedioAmbiente),
                Number(promedioLimpieza)
              ]
            }
          ]
        }}

        width={screenWidth - 40}

        height={260}

        yAxisSuffix="⭐"

        chartConfig={{

          backgroundColor: '#ffffff',

          backgroundGradientFrom: '#ffffff',

          backgroundGradientTo: '#ffffff',

          decimalPlaces: 1,

          color: (opacity = 1) =>
            `rgba(212, 93, 50, ${opacity})`,

          labelColor: (opacity = 1) =>
            `rgba(0, 0, 0, ${opacity})`

        }}

        style={{
          borderRadius: 25,
          marginVertical: 20
        }}
      />


      {/* ================================= */}
      {/* COMENTARIOS */}
      {/* ================================= */}

      <Text style={styles.sectionTitle}>
        Comentarios recientes
      </Text>


      {
        encuestas.map((item, index) => {

          const promedio = (
            (
              item.comida +
              item.servicio +
              item.ambiente +
              item.limpieza
            ) / 4
          ).toFixed(1);

          return (

            <View
              key={index}
              style={styles.commentCard}
            >

              <Text style={styles.commentRating}>

                ⭐ {promedio} / 5

              </Text>


              <Text style={styles.commentMesero}>

                👨‍🍳 Mesero:
                {' '}
                {item.mesero || 'No especificado'}

              </Text>


              <Text style={styles.commentText}>

                💬
                {' '}
                {item.comentario || 'Sin comentario'}

              </Text>


              <Text style={styles.detail}>

                🍽 Comida:
                {' '}
                {item.comida}

              </Text>

              <Text style={styles.detail}>

                🤝 Servicio:
                {' '}
                {item.servicio}

              </Text>

              <Text style={styles.detail}>

                🎵 Ambiente:
                {' '}
                {item.ambiente}

              </Text>

              <Text style={styles.detail}>

                ✨ Limpieza:
                {' '}
                {item.limpieza}

              </Text>

            </View>

          );
        })
      }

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
    padding: 20
  },

  header: {
    marginTop: 50,
    marginBottom: 25,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  },

  back: {
    fontSize: 28,
    color: '#2b140c'
  },

  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#2b140c'
  },

  subtitle: {
    color: '#8d7b72',
    marginTop: 5
  },

  headerButtons: {
    flexDirection: 'row',
    gap: 10
  },

  circleButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center'
  },

  circleIcon: {
    fontSize: 22
  },

  alerta: {
    color: '#ff3b30',
    fontWeight: 'bold',
    fontSize: 24,
    marginBottom: 20
  },

  badCard: {
    backgroundColor: '#fff',
    borderRadius: 25,
    padding: 20,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#ffb7b7'
  },

  badTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 10
  },

  badDate: {
    color: '#7b6a60',
    marginBottom: 10
  },

  badInfo: {
    marginBottom: 10
  },

  badComment: {
    fontStyle: 'italic',
    fontSize: 18
  },

  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginTop: 10
  },

  card: {
    width: '48%',
    backgroundColor: '#fff',
    padding: 25,
    borderRadius: 25,
    marginBottom: 20
  },

  cardIcon: {
    fontSize: 32,
    marginBottom: 15
  },

  cardNumber: {
    fontSize: 40,
    fontWeight: 'bold',
    color: '#2b140c'
  },

  cardLabel: {
    marginTop: 10,
    color: '#7b6a60',
    fontSize: 16
  },

  sectionTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 20,
    color: '#2b140c'
  },

  commentCard: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 25,
    marginBottom: 20
  },

  commentRating: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10
  },

  commentMesero: {
    color: '#7b6a60',
    marginBottom: 10
  },

  commentText: {
    fontSize: 18,
    fontStyle: 'italic',
    marginBottom: 15
  },

  detail: {
    marginBottom: 5,
    color: '#444'
  }

});