import React from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";
import { connect } from 'react-redux';

class Notification extends React.Component {
  render() {
    return (
      <View style={styles.container}>
        <FlatList
          data={this.props.notifications}
          keyExtractor={(item, index) => `${index}-${item}`}
          renderItem={({ item }) =>
            <Text style={styles.item}>{item}</Text>}
          ListEmptyComponent={<Text style={styles.empty}>You have no notifications yet.</Text>}
        />
      </View>
    );
  }
}

export default connect(state => ({ notifications: state.notifications }))(Notification);

const styles = StyleSheet.create({
  container: {
    marginTop: 35,
    flex: 1,
    justifyContent: "center",
    alignItems: "center",

    borderRadius: 30
  },
  item: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 16,
    flexDirection: 'row',
    borderRadius: 20,
    marginTop: 5,
    backgroundColor: "#f7f3e6",
  },
  empty: {
    color: '#666666',
    padding: 24,
    textAlign: 'center',
  },
});