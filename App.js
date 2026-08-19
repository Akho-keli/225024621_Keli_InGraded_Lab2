import React, { useState } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import Cart from "./Components/Cart";
import Menu from "./Components/Manu";
import UserDetails from "./Components/UserDetails";

const Stack = createNativeStackNavigator();

function App() {
  const [cart, setCart] = useState([]);

  return (
    <NavigationContainer>
      <Stack.Navigator>

        <Stack.Screen name="Menu">
          {(props) => (
            <Menu
              {...props}
              cart={cart}
              setCart={setCart}
            />
          )}
        </Stack.Screen>

        <Stack.Screen name="Cart">
          {(props) => (
            <Cart
              {...props}
              cart={cart}
              setCart={setCart}
            />
          )}
        </Stack.Screen>

        <Stack.Screen name="User Details">
          {(props) => (
            <UserDetails {...props} />
          )}
        </Stack.Screen>

      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default App;