import React from 'react';
import { View, Modal, Text, TouchableOpacity, StyleSheet } from 'react-native';

// Tipos para las propiedades del componente
interface InformacionProps {
  text: string; // El texto que se muestra en el modal
  view: boolean; // El estado que controla si el modal es visible
  setView: React.Dispatch<React.SetStateAction<boolean>>; // La función para cambiar el estado de la visibilidad del modal
}

const Informacion: React.FC<InformacionProps> = ({ text, view, setView }) => {

  return (
    <Modal
      animationType="slide" // fade, none o slide
      onDismiss={() => console.log('close')}
      onShow={() => console.log('show')}
      transparent
      visible={view}
    >
      <View style={styles.modalBackground}>
        <View style={styles.modalContent}>
          <View style={styles.modalHeader}>
            <TouchableOpacity onPress={() => setView(false)}>
              <Text>Cerrar</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.modalBody}>
            <Text style={styles.modalText}>
              {text}
            </Text>
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default Informacion;

const styles = StyleSheet.create({
  modalBackground: {
    flex: 1,
    backgroundColor: 'rgba(1,1,1,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    height: '80%',
    width: '90%',
    backgroundColor: '#FFF',
  },
  modalHeader: {
    height: 40,
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingHorizontal: 10,
  },
  modalBody: {
    flexDirection: 'column',
  },
  modalText: {
    alignContent: 'center',
    marginTop: 20,
    marginHorizontal: 20,
    backgroundColor: 'blue',
  },
});
