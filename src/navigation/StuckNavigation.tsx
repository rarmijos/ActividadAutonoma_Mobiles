import { createStackNavigator } from '@react-navigation/stack';
import { Pantalla1 } from '../screem/Pantalla1';
import { Pantalla2 } from '../screem/Pantalla2';

export type RootStackParams = {
    Pantalla1: undefined,
    Pantalla2: undefined,
}

const Stack = createStackNavigator<RootStackParams>();

export const StackNavigation = () => {
    return (
        <Stack.Navigator
        screenOptions={{
            cardStyle: {
                backgroundColor: 'black',
            },
            headerShown: false
        }}>
            <Stack.Screen name="Pantalla1" options={{title: 'Home', }} component={Pantalla1} />
            <Stack.Screen name="Pantalla2" options={{title: 'Pantalla1'}} component={Pantalla2} />
        </Stack.Navigator>
    );
}