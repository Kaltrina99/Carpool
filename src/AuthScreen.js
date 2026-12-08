import React, {Component} from 'react';
import {View, StyleSheet, Text, TouchableOpacity} from 'react-native';

class AuthScene extends Component { 
  render() {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Welcome to Carpool</Text>
        <Text style={styles.description}>
          Authentication is not connected yet. Continue in demo mode to explore
          sample rides; changes are kept only for this session.
        </Text>
        <TouchableOpacity
          accessibilityRole="button"
          onPress={() => this.props.navigation.replace('HomeScreen')}
          style={styles.button}
        >
          <Text style={styles.buttonText}>Continue in demo mode</Text>
        </TouchableOpacity>
      </View>
    );
  }
}

export default AuthScene;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 28,
    backgroundColor: '#ffffff',
  },
  title: {
    color: '#2D3057',
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  description: {
    color: '#555555',
    fontSize: 16,
    lineHeight: 24,
    marginTop: 16,
    textAlign: 'center',
  },
  button: {
    alignItems: 'center',
    backgroundColor: 'maroon',
    borderRadius: 100,
    marginTop: 28,
    paddingHorizontal: 24,
    paddingVertical: 14,
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  }
});