import React, {Component} from 'react';
import {
  View,
  Image,
  Text,
  StyleSheet,
  Animated,
  ActivityIndicator,
  TouchableOpacity,
} from 'react-native';

/* Logo */
import Logo from '../assets/icon.png';

class LoadingScene extends Component {
  state = {
    LogoAnime: new Animated.Value(0),
    LogoText: new Animated.Value(0),
    loadingSpinner: false,
  };
  

  componentDidMount() {
    const {LogoAnime, LogoText} = this.state;
    this.animation = Animated.parallel([
      Animated.spring(LogoAnime, {
        toValue: 1,
        tension: 40,
        friction: 8,
        isInteraction: false
      }),

      Animated.timing(LogoText, {
        toValue: 1,
        duration: 900,
        isInteraction: false
      }),
    ]);
    this.animation.start(({ finished }) => {
      if (!finished) {
        return;
      }

      this.setState({
        loadingSpinner: true,
      });
      this.authTimer = setTimeout(() => {
        this.props.navigation.replace('AuthScene');
      }, 700);
    });
  }

  componentWillUnmount() {
    clearTimeout(this.authTimer);
    if (this.animation) {
      this.animation.stop();
    }
  }
 
  render() {
    return (
      
      <View style={styles.container}>
        <Animated.View
          style={{
            opacity: this.state.LogoAnime,
            top: this.state.LogoAnime.interpolate({
              inputRange: [0, 1],
              outputRange: [80, 0],
            }),
          }}>
          <Image source={Logo} />

          {this.state.loadingSpinner ? (
            <ActivityIndicator
              style={{
                position: 'absolute',
                left: 0,
                right: 0,
                top: 0,
                bottom: 0,
                alignItems: 'center',
                justifyContent: 'center',
              }}
              size="large"
              color="#5257f2"
            />
          ) : null}
        </Animated.View>
        <Animated.View style={{opacity: this.state.LogoText}}>
          <Text style={styles.logoText}>Ready for the ride?</Text>
          
        </Animated.View>
     
        <TouchableOpacity
                  accessibilityRole="button"
                  onPress={() => this.props.navigation.replace('AuthScene')}
                  style={styles.button}
        >
          <Text style={styles.textOrder}>Continue</Text>
        </TouchableOpacity>
        
       
      </View>
    );
  }
}

export default LoadingScene;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
  },

  logoText: {
    color: 'maroon',
    fontSize: 30,
    fontWeight: '300',
  },
  button: {
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 40,
    paddingVertical: 10,
    borderRadius: 100,
    backgroundColor: 'maroon',
    paddingHorizontal: 36,
  },
  textOrder: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 18,
  }
});