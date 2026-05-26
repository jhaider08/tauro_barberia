import React, { useState } from 'react';
import { View, Text, FlatList, StyleSheet, SafeAreaView, Alert, Switch, TextInput, Modal, TouchableOpacity, Image, Platform } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import * as ImagePicker from 'expo-image-picker';
import { useBarbers } from '../../hooks';
import { Header, CustomButton, LoadingSpinner } from '../../components';

export const AdminBarbersScreen = () => {
  const navigation = useNavigation();
  const { barbers, loading, addBarber, updateBarber, toggleBarberActive, removeBarber } = useBarbers();
  const [modalVisible, setModalVisible] = useState(false);
  const [editingBarber, setEditingBarber] = useState(null);
  const [nombre, setNombre] = useState('');
  const [especialidad, setEspecialidad] = useState('');
  const [fotoUrl, setFotoUrl] = useState('');

  const resetForm = () => {
    setNombre('');
    setEspecialidad('');
    setFotoUrl('');
    setEditingBarber(null);
  };

  const openAddModal = () => {
    resetForm();
    setModalVisible(true);
  };

  const openEditModal = (barber) => {
    setEditingBarber(barber);
    setNombre(barber.nombre);
    setEspecialidad(barber.especialidad || '');
    setFotoUrl(barber.foto_url || '');
    setModalVisible(true);
  };

  const pickImage = async () => {
    if (Platform.OS !== 'web') {
      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permiso requerido', 'Se necesita acceso a la galería');
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
        base64: true,
      });

      if (!result.canceled) {
        setFotoUrl(`data:image/jpeg;base64,${result.assets[0].base64}`);
      }
      return;
    }

    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.onchange = (e) => {
      const file = e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (ev) => {
          setFotoUrl(ev.target.result);
        };
        reader.readAsDataURL(file);
      }
    };
    input.click();
  };

  const clearImage = () => {
    setFotoUrl('');
  };

  const handleSave = async () => {
    if (!nombre.trim()) {
      Alert.alert('Error', 'El nombre es obligatorio');
      return;
    }

    try {
      const barberData = { 
        nombre: nombre.trim(), 
        especialidad: especialidad.trim(),
        foto_url: fotoUrl || null
      };
      if (editingBarber) {
        await updateBarber(editingBarber.id, barberData);
      } else {
        await addBarber({ ...barberData, activo: true });
      }
      setModalVisible(false);
      resetForm();
    } catch (error) {
      Alert.alert('Error', error.message);
    }
  };

  const handleToggleActive = async (barber) => {
    try {
      await toggleBarberActive(barber.id, !barber.activo);
    } catch (error) {
      Alert.alert('Error', error.message);
    }
  };

  const handleDelete = (barber) => {
    const doDelete = async () => {
      try {
        await removeBarber(barber.id);
      } catch (err) {
        if (typeof window !== 'undefined' && typeof window.alert === 'function') {
          window.alert('Error: ' + err.message);
        } else {
          Alert.alert('Error', err.message);
        }
      }
    };

    if (typeof window !== 'undefined' && typeof window.confirm === 'function') {
      if (window.confirm(`¿Eliminar a ${barber.nombre}?`)) doDelete();
    } else {
      Alert.alert('Confirmar', `¿Eliminar a ${barber.nombre}?`, [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Eliminar', style: 'destructive', onPress: doDelete }
      ]);
    }
  };

  const renderBarber = ({ item }) => (
    <View style={styles.barberItem}>
      {item.foto_url ? (
        <Image source={{ uri: item.foto_url }} style={styles.barberImage} />
      ) : (
        <View style={styles.barberImagePlaceholder}>
          <Text style={styles.barberImagePlaceholderText}>👤</Text>
        </View>
      )}
      <View style={styles.barberInfo}>
        <Text style={styles.barberName}>{item.nombre}</Text>
        <Text style={styles.barberSpecialty}>{item.especialidad || 'Sin especialidad'}</Text>
      </View>
      <View style={styles.barberActions}>
        <Switch
          value={item.activo}
          onValueChange={() => handleToggleActive(item)}
          trackColor={{ false: '#3A3A5A', true: '#4CAF50' }}
          thumbColor={item.activo ? '#C8962A' : '#9E9E9E'}
        />
        <TouchableOpacity onPress={() => openEditModal(item)} style={styles.actionButton}>
          <Text style={styles.actionText}>✏️</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => handleDelete(item)} style={styles.actionButton}>
          <Text style={styles.actionText}>🗑️</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <SafeAreaView style={styles.container}>
      <Header title="Barberos" showBack rightAction={{ label: 'Agregar', onPress: openAddModal }} />
      <FlatList
        data={barbers}
        renderItem={renderBarber}
        keyExtractor={item => item.id?.toString() || Math.random().toString()}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyText}>No hay barberos</Text>
          </View>
        }
      />

      <Modal visible={modalVisible} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>
              {editingBarber ? 'Editar Barbero' : 'Nuevo Barbero'}
            </Text>
            <TouchableOpacity style={styles.imagePickerButton} onPress={pickImage}>
              {fotoUrl ? (
                <Image source={{ uri: fotoUrl }} style={styles.previewImageFull} />
              ) : (
                <View style={styles.imagePickerPlaceholder}>
                  <Text style={styles.imagePickerPlaceholderText}>📷</Text>
                  <Text style={styles.imagePickerText}>Toca para agregar foto</Text>
                </View>
              )}
            </TouchableOpacity>
            {fotoUrl ? (
              <TouchableOpacity onPress={clearImage} style={styles.clearImageButton}>
                <Text style={styles.clearImageText}>✕ Quitar imagen</Text>
              </TouchableOpacity>
            ) : null}
            <TextInput
              style={styles.input}
              placeholder="Nombre"
              placeholderTextColor="#666"
              value={nombre}
              onChangeText={setNombre}
            />
            <TextInput
              style={styles.input}
              placeholder="Especialidad"
              placeholderTextColor="#666"
              value={especialidad}
              onChangeText={setEspecialidad}
            />
            <View style={styles.modalButtons}>
              <CustomButton 
                title="Cancelar" 
                variant="secondary"
                onPress={() => { setModalVisible(false); resetForm(); }}
              />
              <CustomButton title="Guardar" onPress={handleSave} />
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1E1E24'
  },
  list: {
    padding: 16
  },
  barberItem: {
    backgroundColor: '#1E1E24',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.1)',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4
  },
  barberImage: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 12,
    borderWidth: 2,
    borderColor: '#D4AF37'
  },
  barberImagePlaceholder: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#26262B',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
    borderWidth: 2,
    borderColor: 'rgba(212, 175, 55, 0.3)'
  },
  barberImagePlaceholderText: {
    fontSize: 24
  },
  barberInfo: {
    flex: 1
  },
  barberName: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold'
  },
  barberSpecialty: {
    color: '#A0A0A5',
    fontSize: 12,
    marginTop: 4
  },
  barberActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12
  },
  actionButton: {
    padding: 8
  },
  actionText: {
    fontSize: 18
  },
  empty: {
    padding: 40,
    alignItems: 'center'
  },
  emptyText: {
    color: '#A0A0A5',
    fontSize: 16
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.8)',
    justifyContent: 'center',
    padding: 16
  },
  modalContent: {
    backgroundColor: '#1E1E24',
    borderRadius: 16,
    padding: 24,
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.2)'
  },
  modalTitle: {
    color: '#D4AF37',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 24,
    textAlign: 'center',
    letterSpacing: 0.5
  },
  input: {
    backgroundColor: '#121214',
    borderRadius: 12,
    padding: 16,
    color: '#FFFFFF',
    fontSize: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#26262B'
  },
  modalButtons: {
    marginTop: 8
  },
  imagePickerButton: {
    width: 120,
    height: 120,
    borderRadius: 60,
    alignSelf: 'center',
    marginBottom: 12,
    overflow: 'hidden'
  },
  previewImageFull: {
    width: '100%',
    height: '100%'
  },
  imagePickerPlaceholder: {
    width: '100%',
    height: '100%',
    backgroundColor: '#26262B',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'rgba(212, 175, 55, 0.3)',
    borderStyle: 'dashed',
    borderRadius: 60
  },
  imagePickerPlaceholderText: {
    fontSize: 32,
    marginBottom: 4
  },
  imagePickerText: {
    color: '#D4AF37',
    fontSize: 10,
    textAlign: 'center'
  },
  clearImageButton: {
    alignSelf: 'center',
    marginBottom: 16,
    padding: 8
  },
  clearImageText: {
    color: '#FF6B6B',
    fontSize: 14
  }
});
