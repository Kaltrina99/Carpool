import React from "react";
import { 
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  TextInput
} from "react-native";
import {LinearGradient} from 'expo-linear-gradient';
import AntDesign from "react-native-vector-icons/AntDesign";
import Ionicons from "react-native-vector-icons/Ionicons";
import { connect } from 'react-redux';

class Ride extends React.Component{
  constructor(props){
    super(props);
    this.state={
      search: ''
    }
  }
  renderItem = ({item}) => {
    return(
        <LinearGradient 
        colors={['maroon', 'royalblue']}
        start={{x:0, y:1}} end={{x:1, y:0}}
        style={styles.item}
        >         
          <View style={styles.content}>
              <Text style={styles.name}>{item.name}</Text>
              <View style={styles.price_container}>
              <Text style={styles.name}>{item.from}-{item.to}</Text>
              </View>
              <View style={styles.price_container}>
                  <View style={styles.price}>
                      <Text style={styles.textPrice}>{item.date}</Text>
                  </View>
              </View>
          </View>
          
          <TouchableOpacity 
          accessibilityRole="button"
          accessibilityLabel={`View ${item.name}'s ride from ${item.from} to ${item.to}`}
          onPress={()=>this.props.props.navigation.navigate("DetailScreen",{ rideId: item.id })}
          style={styles.button}>
              <AntDesign 
                name="arrowright"
                color="black"
                size={15}
              />
          </TouchableOpacity>

        </LinearGradient>
    )
  }

  ItemSeparatorComponent = () => {
    return(
      <View 
        style={{
          height:10
        }}
      />
    )
  }

  render(){
    const search = this.state.search.trim().toLowerCase();
    const rides = this.props.rides.filter(ride =>
      [ride.name, ride.from, ride.to, ride.date]
        .some(value => value.toLowerCase().includes(search))
    );

    return(
      <View style={styles.container}>
          <View style={styles.section}>
              <TextInput 
                placeholder="Search.."
                style={{ flex:1, marginLeft:10}}
                value={this.state.search}
                onChangeText={search => this.setState({ search })}
              />
              <TouchableOpacity
              accessibilityRole="button"
              accessibilityLabel="Clear search"
              onPress={()=>this.setState({ search: '' })}
              style={{paddingHorizontal:10}}>
                <Ionicons 
                  name="ios-close"
                  color="gray"
                  size={20}
                />
              </TouchableOpacity>

          </View>
          <View style={styles.flatList}>
              <FlatList 
                data={rides}
                renderItem={this.renderItem}
                keyExtractor={item => item.id}
                ItemSeparatorComponent={this.ItemSeparatorComponent}
                showsVerticalScrollIndicator={false}
                ListEmptyComponent={<Text style={styles.empty}>No rides found.</Text>}
              />
          </View>
      </View>
    )
  }
}

export default connect(state => ({ rides: state.rides }))(Ride);

var styles = StyleSheet.create({
  container: {
    flex:1,
    backgroundColor:'white',
    paddingBottom:5
  },
  flatList: {
    flex:1,
    marginTop:10
  },
  item: {
    flex:1,
    paddingVertical:10,
    paddingHorizontal:10,
    flexDirection:'row',
    borderRadius:20
  },
  content: {
    flex:1,
    justifyContent:'center',
    paddingHorizontal:10
  },
  name: {
    color:'white',
    fontWeight:'bold',
    fontSize:18
  },
  button: {
    width:30,
    height:30,
    backgroundColor:'white',
    borderRadius:15,
    justifyContent:'center',
    alignItems:'center'
  },
  price_container: {
    flexDirection:'row',
    marginTop:10
  },
  price: {
    backgroundColor:'white',
    paddingVertical:5,
    paddingHorizontal:30,
    borderRadius:20
  },
  textPrice: {
    color:'royalblue',
    fontWeight:'bold'
  },
  section: {
    flexDirection:'row',
    alignItems:'center',
    paddingVertical:5,
    paddingHorizontal:10,
    borderRadius:100,
    backgroundColor:'#f2f2f2',
    marginTop:10
  },
  empty: {
    color: '#666666',
    padding: 24,
    textAlign: 'center',
  }
});