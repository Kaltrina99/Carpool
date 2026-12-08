import React, { Component } from 'react';
import { Alert, View, StyleSheet } from 'react-native';
import { Form, Item, Input, Text, Button } from 'native-base';
import DatePicker from 'react-native-datepicker';
import { connect } from 'react-redux';
import { addRide } from '../reducer';

class Create extends Component {
  state = {
    date: '',
    name: '',
    from: '',
    to: '',
    seats: '',
    desc: '',
  }
  handleName = (text) => {
    this.setState({ name: text })
  }
  handleFrom = (text) => {
    this.setState({ from: text })
  }
  handleTo = (text) => {
    this.setState({ to: text })
  }
  handleSeats = (text) => {
    this.setState({ seats: text })
  }
  handleDescription = (text) => {
    this.setState({ desc: text })
  }
  changeDate = (valor) => {
    this.setState({ date: valor })
  }
  saveData = () => {
    const { name, from, to, date, seats, desc } = this.state;
    const seatCount = Number(seats);
    if (!name.trim() || !from.trim() || !to.trim() || !date ||
      !Number.isInteger(seatCount) || seatCount < 1) {
      Alert.alert('Check your ride details', 'Add a driver name, route, date, and a whole number of available seats.');
      return;
    }

    this.props.addRide({
      id: `ride-${Date.now()}`,
      name: name.trim(),
      from: from.trim(),
      to: to.trim(),
      date,
      seats: seatCount,
      description: desc.trim(),
    });
    this.setState({ name: '', from: '', to: '', date: '', seats: '', desc: '' });
    Alert.alert('Ride created', 'Your ride is now listed.');
  }

  render() {
    return (

      <View style={styles.container}>

        <View style={styles.middle}>

          <View style={styles.formArea}>
            <Text style={[styles.textContainer, styles.signin]}>Create a ride</Text>
            <Form style={styles.mainForm}>
              <Item style={styles.formItems}>
                <Input placeholder="Driver name" style={styles.Input} value={this.state.name} onChangeText={this.handleName} />
              </Item>
              <Item style={styles.formItems}>
                <Input placeholder="From" style={styles.Input} value={this.state.from} onChangeText={this.handleFrom} />
              </Item>
              <Item style={styles.formItems}>
                <Input placeholder="To" style={styles.Input} value={this.state.to} onChangeText={this.handleTo} />
              </Item>
              <Item style={styles.formItems}>
                <View >
                  <DatePicker
                    format="DD-MM-YYYY"
                    style={styles.dataComponents}
                    date={this.state.date}
                    placeholder="Select date"
                    onDateChange={this.changeDate}
                  />

                </View>

              </Item>
              <Item style={styles.formItems}>
                <Input
                  placeholder="Seats available"
                  style={styles.Input}
                  keyboardType="number-pad"
                  value={this.state.seats}
                  onChangeText={this.handleSeats}
                />
              </Item>
              <Item style={styles.formItems}>
                <Input placeholder="Description (optional)" style={styles.Input} value={this.state.desc} onChangeText={this.handleDescription} />
              </Item>
              <Button block style={styles.button} onPress={this.saveData}>
                <Text style={styles.textOrder} >Submit</Text></Button>
            </Form>
          </View>
        </View>
      </View>
    );
  }
}

export default connect(null, { addRide })(Create);

const styles = StyleSheet.create({
  container: {
    flex: 1,

  },

  middle: {
    width: '100%',
    height: '100%',
    flex: 1,
    position: 'absolute',
    zIndex: 2,
    backgroundColor: 'transparent',
    paddingLeft: 26.3,
    paddingRight: 12,

  },

  textContainer: {
    color: 'black',
    fontSize: 24,
    marginBottom: 30,
    position: 'relative',
    top: '20%',
    alignSelf: 'center',
  },
  formArea: {
    alignSelf: 'center',
    width: '100%',
    backgroundColor: '#f7f3e6',
    borderRadius: 5,
    top: '5%',
    paddingBottom: 40,

    borderRadius: 30
  },
  signin: {
    top: 0,
    color: 'maroon',
  },
  formItems: {
    marginTop: 15,
    borderBottomColor: '#2D3057',
  },
  Input: {
    fontSize: 12,
  },
  loginAs: {
    paddingLeft: 46.6,
    display: 'flex',
    flexDirection: 'row',
    marginTop: 15,
    marginBottom: 20,
    alignItems: 'center',
  },
  loginText: {
    color: '#2D3057',
    fontSize: 10,
    fontWeight: 'bold',
  },
  button: {
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 30,
    marginTop: 30,
    paddingVertical: 10,
    borderRadius: 100
  },
  textOrder: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 18,
  },
  dataComponents: {
    width: 300
  }
}
);