import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";

function UserDetails() {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  const submitForm = () => {

    if (name === "" || email === "" || phone === "") {

      Alert.alert(
        "Error",
        "Please fill in all the fields."
      );

      return;
    }

    Alert.alert(
      "Success",
      "User details submitted successfully!"
    );
  };

  return (
    <View style={styles.container}>

      <Text style={styles.title}>
        User Details
      </Text>

      <Text>Name</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter your name"
        value={name}
        onChangeText={setName}
      />

      <Text>Email</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter your email"
        value={email}
        onChangeText={setEmail}
      />

      <Text>Phone Number</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter your phone number"
        value={phone}
        onChangeText={setPhone}
        keyboardType="phone-pad"
      />

      <TouchableOpacity
        style={styles.button}
        onPress={submitForm}
      >
        <Text style={styles.buttonText}>
          Submit
        </Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    padding: 20,
  },

  title: {
    fontSize: 25,
    fontWeight: "bold",
    marginBottom: 20,
  },

  input: {
    borderWidth: 1,
    borderColor: "gray",
    padding: 10,
    marginTop: 5,
    marginBottom: 15,
  },

  button: {
    backgroundColor: "blue",
    padding: 12,
  },

  buttonText: {
    color: "white",
    textAlign: "center",
  },

});

export default UserDetails;