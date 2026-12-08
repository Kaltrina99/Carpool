import React from "react";
import { 
  View,
  Text,
  StyleSheet,
  StatusBar,
  ScrollView,
  Alert,
  TouchableOpacity,
} from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import { connect } from 'react-redux';
import { joinRide } from './reducer';

class Detail extends React.Component{
  constructor () {
    super()
    this.state = {    
      showMessage: false    
    }
    this.showAlert = this.showAlert.bind(this)
  }
  showAlert () {
    if (!this.props.ride || this.props.ride.seats <= 0) {
      Alert.alert('No seats available', 'This ride is fully booked.');
      return;
    }
    Alert.alert(
      'Chosen ride',
      'Are you sure about this ride?',
      [
        {
          text: 'Cancel',
          style: 'destructive'
        },
        {
          text: 'Yes',    
          onPress: () => {
            this.props.joinRide(this.props.ride.id);
            this.setState({ showMessage: true });
          }
        }
      ]
    )
  }
  render(){
    const { showMessage } = this.state
    const ride = this.props.ride;
    if (!ride) {
      return (
        <View style={styles.container}>
          <Text style={styles.textDetail}>This ride is no longer available.</Text>
        </View>
      );
    }

    return(
      
      <View style={styles.container}>
        <StatusBar barStyle="light-content" />
          <View style={styles.back}>
              <Ionicons 
                name="ios-arrow-round-back"
                color="white"
                size={35}
                onPress={()=>this.props.navigation.goBack()}
              />
          </View>
        <ScrollView style={styles.footer}>
            <View style={styles.status}>
                <Text style={{color:'blue'}}> Seats: {ride.seats}</Text>
            </View>
            <Text style={styles.textPrice}>{ride.date}</Text>
            <Text numberOfLines={2} style={styles.textName}>{ride.name.toUpperCase()}</Text>
            <Text style={styles.textPrice}>{ride.from}-{ride.to}</Text>
            <Text style={styles.textDetail}>{ride.description}</Text>
            
            <TouchableOpacity
              accessibilityRole="button"
              style={styles.button}
              onPress={() => this.showAlert()}
              disabled={showMessage || ride.seats <= 0}
            >
              <Text style={styles.textOrder}>
                {showMessage ? 'Ride joined' : 'Join the ride'}
              </Text>
            </TouchableOpacity>

        </ScrollView>
      </View>
    )
  }
}

export default connect(
  (state, ownProps) => ({
    ride: state.rides.find(
      item => item.id === (ownProps.navigation.state.params || {}).rideId
    ),
  }),
  { joinRide }
)(Detail);

var styles = StyleSheet.create({
  container: {
    flex:1,
    backgroundColor:'white',
    marginTop:50
  },
  footer: {
    flex:1,
    paddingHorizontal:40
  },
  back:{
    position:'absolute',
    left:0,
    marginTop:30,
    marginLeft:15
  },
  status: {
    width:100,
    justifyContent:'center',
    alignItems:'center',
    borderWidth:1,
    borderRadius:50,
    paddingVertical:3,
    borderColor:'maroon'
  },
  textPrice: {
    color:'maroon',
    fontWeight:'bold',
    fontSize:30,
    marginTop:20
  },
  textName: {
    color: '#3e3c3e',
    fontWeight:'bold',
    fontSize:45,
    marginTop:5
  },
  textDetail: {
    color:'gray',
    fontWeight:'bold',
    marginTop:10
  },
  button: {
    justifyContent:'center',
    alignItems:'center',
    marginTop:30,
    paddingVertical:10,
    borderRadius:100,
    backgroundColor:'maroon'
  },
  textOrder: {
    color:'white',
    fontWeight:'bold',
    fontSize:18,
  },
});