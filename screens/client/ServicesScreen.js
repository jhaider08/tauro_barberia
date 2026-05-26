import React from 'react';
import { View, FlatList, Text, StyleSheet, SafeAreaView, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useServices } from '../../hooks';
import { LoadingSpinner, Header } from '../../components';

const formatPrice = (amount) => {
  return '$' + Number(amount).toLocaleString('es-CO');
};

export const ServicesScreen = () => {
  const navigation = useNavigation();
  const { services, loading } = useServices();

  const getActivePrice = (service) => {
    if (!service.prices || service.prices.length === 0) return null;
    return service.prices.find(p => p.is_active) || service.prices[0];
  };

  const renderService = ({ item }) => {
    const price = getActivePrice(item);
    return (
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <MaterialCommunityIcons name="content-cut" size={16} color="#D4AF37" style={styles.cardIcon} />
          <Text style={styles.serviceName}>{item.name}</Text>
          {price && (
            <Text style={styles.price}>{formatPrice(price.amount)}</Text>
          )}
        </View>
        {item.description && (
          <Text style={styles.description}>{item.description}</Text>
        )}
        <View style={styles.cardFooter}>
          <Text style={styles.duration}>⏱ {item.duration_minutes} min</Text>
          {price?.label && (
            <Text style={styles.label}>{price.label}</Text>
          )}
        </View>
      </View>
    );
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <Header title="Servicios" showBack />
        <LoadingSpinner />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <Header title="Servicios" showBack />
      <View style={styles.content}>
        <Text style={styles.subtitle}>Nuestros servicios</Text>
        {services.length === 0 ? (
          <View style={styles.empty}>
            <Text style={styles.emptyText}>No hay servicios disponibles</Text>
          </View>
        ) : (
          <FlatList
            data={services}
            renderItem={renderService}
            keyExtractor={item => item.id}
            contentContainerStyle={styles.list}
            showsVerticalScrollIndicator={false}
          />
        )}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0D0D0F'
  },
  content: {
    flex: 1,
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.15)',
    borderRadius: 12,
    margin: 8
  },
  subtitle: {
    color: '#D4AF37',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16
  },
  list: {
    paddingBottom: 20
  },
  card: {
    backgroundColor: '#1E1E24',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.6)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8
  },
  cardIcon: {
    marginRight: 8
  },
  serviceName: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
    flex: 1,
    marginRight: 12
  },
  price: {
    color: '#121214',
    fontSize: 16,
    fontWeight: 'bold',
    backgroundColor: '#D4AF37',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 20,
    overflow: 'hidden'
  },
  description: {
    color: '#A0A0A5',
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 12
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  duration: {
    color: '#4ADE80',
    fontSize: 14,
    fontWeight: '600'
  },
  label: {
    color: '#A0A0A5',
    fontSize: 12
  },
  empty: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  emptyText: {
    color: '#A0A0A5',
    fontSize: 16
  }
});
