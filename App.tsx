import { View } from "react-native";
//Menu
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Ionicons from '@expo/vector-icons/Ionicons';

//Fonte
import { useFonts, Delius_400Regular } from "@expo-google-fonts/delius";

//Tela do Sobre
import Sobre from './telas/Sobre'

//Tela de Produtos
import Produtos from './telas/Produtos/Index'
import ListaProdutos from './telas/mocks/listaProdutos'

function MenuProdutos(){
  return <Produtos {...ListaProdutos} />
}

//Configuração do Menu
const Tab = createBottomTabNavigator();

//Cria a estrutura do menu
function Menu(){
  return <Tab.Navigator
            screenOptions={({route})=>({
              tabBarIcon: ({focused, color}) => {
                let iconName;

                if(route.name === "Sobre") {
                  iconName = focused
                  ? 'paw'
                  : 'paw-outline';
                } else if(route.name === "Produtos") {
                  iconName = focused
                  ? 'bag'
                  : 'bag-outline';
                } else if(route.name === "Perfil") {
                  iconName = focused
                  ? 'person'
                  : 'person-outline';
                }

                return <Ionicons name={iconName} size={22} color={color}/>
              },
              headerShown: false,
              tabBarActiveTintColor: 'purple',
              tabBarInactiveTintColor: 'gray',
            })}>
            <Tab.Screen name="Sobre" component={Sobre}/>
            <Tab.Screen name="Produtos" component={MenuProdutos}/>
            <Tab.Screen name="Perfil" component={Sobre}/>
        </Tab.Navigator>
}

export default function App() {

  //Carrega a fonte
  const [fonteCarregada] = useFonts({"Delius": Delius_400Regular});

  //Verifica se a fonte está carregada
  if(!fonteCarregada){
    return <View></View>
  }

  return <NavigationContainer>
            <Menu />
        </NavigationContainer>;
}