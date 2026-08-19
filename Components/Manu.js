import React from "react";
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

function Menu({ navigation, cart, setCart }) {

  const foodItems = [
    {
      id: "1",
      name: "Burger",
      price: 50,
      image:
        "https://images.unsplash.com/photo-1568901346375-23c9450c58cd",
    },
    {
      id: "2",
      name: "Pizza",
      price: 80,
      image:
        "https://images.unsplash.com/photo-1574071318508-1cdbab80d002",
    },
    {
      id: "3",
      name: "Chicken",
      price: 70,
      image:
        "https://images.unsplash.com/photo-1598103442097-8b74394b95c6",
    },
    {
      id: "4",
      name: "Fries",
      price: 30,
      image:
        "https://images.unsplash.com/photo-1573080496219-bb080dd4f877",
    },
  ];

  const addToCart = (item) => {
    setCart([...cart, item]);
  };

  return (
    <View style={styles.container}>

      <Text style={styles.title}>
        Food Menu
      </Text>

      <FlatList
        data={foodItems}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (

          <View style={styles.food}>

            <Image
              source={{ uri: item.image }}
              style={styles.image}
            />

            <Text style={styles.name}>
              {item.name}
            </Text>

            <Text style={styles.price}>
              R{item.price}
            </Text>

            <TouchableOpacity
              style={styles.button}
              onPress={() => addToCart(item)}
            >
              <Text style={styles.buttonText}>
                Add to Cart
              </Text>
            </TouchableOpacity>

          </View>

        )}
      />

      <TouchableOpacity
        style={styles.cartButton}
        onPress={() => navigation.navigate("Cart")}
      >
        <Text style={styles.buttonText}>
          Go to Cart ({cart.length})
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

  food: {
    borderWidth: 1,
    borderColor: "gray",
    padding: 10,
    marginBottom: 15,
  },

  image: {
    width: 150,
    height: 100,
  },

  name: {
    fontSize: 18,
    fontWeight: "bold",
  },

  price: {
    fontSize: 16,
    marginVertical: 5,
  },

  button: {
    backgroundColor: "blue",
    padding: 10,
  },

  buttonText: {
    color: "white",
    textAlign: "center",
  },

  cartButton: {
    backgroundColor: "green",
    padding: 10,
    marginTop: 10,
  },

});

export default Menu;