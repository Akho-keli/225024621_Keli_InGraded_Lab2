import React from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

function Cart({ navigation, cart, setCart }) {

  const removeItem = (index) => {

    const newCart = [...cart];

    newCart.splice(index, 1);

    setCart(newCart);
  };

  let total = 0;

  cart.forEach((item) => {
    total = total + item.price;
  });

  return (
    <View style={styles.container}>

      <Text style={styles.title}>
        My Cart
      </Text>

      {cart.length === 0 ? (

        <Text style={styles.empty}>
          Your cart is empty.
        </Text>

      ) : (

        <FlatList
          data={cart}
          keyExtractor={(item, index) =>
            item.id + index
          }
          renderItem={({ item, index }) => (

            <View style={styles.item}>

              <Text style={styles.name}>
                {item.name}
              </Text>

              <Text>
                Price: R{item.price}
              </Text>

              <TouchableOpacity
                style={styles.remove}
                onPress={() => removeItem(index)}
              >
                <Text style={styles.buttonText}>
                  Remove
                </Text>
              </TouchableOpacity>

            </View>

          )}
        />

      )}

      <Text style={styles.total}>
        Total: R{total}
      </Text>

      <TouchableOpacity
        style={styles.nextButton}
        onPress={() =>
          navigation.navigate("User Details")
        }
      >
        <Text style={styles.buttonText}>
          Continue to User Details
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
    marginBottom: 15,
  },

  item: {
    borderWidth: 1,
    borderColor: "gray",
    padding: 10,
    marginBottom: 10,
  },

  name: {
    fontSize: 18,
    fontWeight: "bold",
  },

  remove: {
    backgroundColor: "red",
    padding: 8,
    marginTop: 5,
  },

  buttonText: {
    color: "white",
    textAlign: "center",
  },

  empty: {
    fontSize: 18,
    marginBottom: 20,
  },

  total: {
    fontSize: 20,
    fontWeight: "bold",
    marginTop: 10,
  },

  nextButton: {
    backgroundColor: "green",
    padding: 12,
    marginTop: 15,
  },

});

export default Cart;