import { StackScreenProps } from '@react-navigation/stack';
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { RootStackParams } from '../navigation/StuckNavigation';
import { styles } from '../themes/appThemes';
import { Text, View } from 'react-native';

type Props = StackScreenProps<RootStackParams, 'Pantalla1'>;

export const Pantalla1 = ({navigation}: Props) => {
    return (
        <SafeAreaView>
            <View style={styles.container}>
                <Text>Home</Text>
            </View>
        </SafeAreaView>
    )
}
