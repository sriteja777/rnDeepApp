/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */


import React, { Component } from 'react';
// import type {Node} from 'react';
// import Platform from 'react-native/Libraries/Utilities/Platform';
import {
  SafeAreaView, ScrollView, StatusBar,
  StyleSheet, useColorScheme,
  View, Text, Button, Alert, Image,
  AppRegistry,
} from 'react-native';

import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { enableScreens } from 'react-native-screens';
enableScreens();

import { GestureHandlerRootView } from 'react-native-gesture-handler';

import DeepNestedComponent from './screens/DeepNestedComponent';
import SampleScreen from './screens/SampleScreen';
import ComponentScreen from './screens/ComponentScreen';
import WebviewScreen from './screens/WebviewScreen';
import SecondDeepNestedComponent from './screens/SecondDeepNestedComponent';

const Stack = createStackNavigator();

/* $FlowFixMe[missing-local-annot] The type annotation(s) required by Flow's
 * LTI update could not be added via codemod */


class App extends Component {

  constructor(props: any) {
    super(props);
    this.state = {
      greeting: undefined
    };
  }

  onButtonPress(greeting: any) {
    this.setState({
      greeting: greeting
    });
  }

  setAccessProps(id : any) {
    return {
      // accessible: true,
      accessibilityLabel: id,
      testID : id
    };
  }

  render() {
    const backgroundStyle = {
      backgroundColor: 'white',
    };
    const styles = StyleSheet.create({
      sectionContainer: {
        marginTop: 32,
        paddingHorizontal: 24,
      },
      sectionTitle: {
        fontSize: 24,
        fontWeight: '600',
      },
      sectionDescription: {
        marginTop: 8,
        fontSize: 18,
        fontWeight: '400',
      },
      highlight: {
        fontWeight: '700',
      },
    });
    return (
      <View style={{flex: 1}}>
      <NavigationContainer>
        {/*<GestureHandlerRootView style={{ flex: 1 }}>*/}
          <Stack.Navigator
            initialRouteName="SampleScreen"
            screenOptions={{
              headerTitleAlign: 'center',
              headerStyle: {
                backgroundColor: '#621FF7',
              },
              headerTintColor: '#fff',
              headerTitleStyle :{
                fontWeight: 'bold',
              },
            }}
          >
            <Stack.Screen
              name="DeepNestedComponent"
              component={DeepNestedComponent}
              options={{ title: 'DeepNestedComponent' }}
            />
            <Stack.Screen
              name="SampleScreen"
              component={SampleScreen}
              options={{ title: 'SampleScreen' }}
            />
            <Stack.Screen
              name="ComponentScreen"
              component={ComponentScreen}
              options={{ title: 'ComponentScreen' }}
            />
            <Stack.Screen
              name="WebviewScreen"
              component={WebviewScreen}
              options={{ title: 'WebviewScreen' }}
            />
            <Stack.Screen
              name="SecondDeepNestedScreen"
              component={SecondDeepNestedComponent}
              options={{ title: 'SecondDeepNestedScreen' }}
            />
          </Stack.Navigator>
        {/*</GestureHandlerRootView>*/}
      </NavigationContainer>
      </View>
    );
  };
};

//AppRegistry.registerComponent('App', () => App);
export default App;



// import React from 'react';
// import type {PropsWithChildren} from 'react';
// import {
//   ScrollView,
//   StatusBar,
//   StyleSheet,
//   Text,
//   useColorScheme,
//   View,
// } from 'react-native';
//
// import {
//   Colors,
//   DebugInstructions,
//   Header,
//   LearnMoreLinks,
//   ReloadInstructions,
// } from 'react-native/Libraries/NewAppScreen';
// import DeepNestedComponent from './components/DeepNestedComponent';
//
// type SectionProps = PropsWithChildren<{
//   title: string;
// }>;
//
// function Section({children, title}: SectionProps): React.JSX.Element {
//   const isDarkMode = useColorScheme() === 'dark';
//   return (
//     <View style={styles.sectionContainer}>
//       <Text
//         style={[
//           styles.sectionTitle,
//           {
//             color: isDarkMode ? Colors.white : Colors.black,
//           },
//         ]}>
//         {title}
//       </Text>
//       <Text
//         style={[
//           styles.sectionDescription,
//           {
//             color: isDarkMode ? Colors.light : Colors.dark,
//           },
//         ]}>
//         {children}
//       </Text>
//     </View>
//   );
// }
//
// function App(): React.JSX.Element {
//   const isDarkMode = useColorScheme() === 'dark';
//
//   const backgroundStyle = {
//     backgroundColor: isDarkMode ? Colors.darker : Colors.lighter,
//   };
//
//   /*
//    * To keep the template simple and small we're adding padding to prevent view
//    * from rendering under the System UI.
//    * For bigger apps the recommendation is to use `react-native-safe-area-context`:
//    * https://github.com/AppAndFlow/react-native-safe-area-context
//    *
//    * You can read more about it here:
//    * https://github.com/react-native-community/discussions-and-proposals/discussions/827
//    */
//   const safePadding = '5%';
//
//   return (
//     <View style={backgroundStyle}>
//       <StatusBar
//         barStyle={isDarkMode ? 'light-content' : 'dark-content'}
//         backgroundColor={backgroundStyle.backgroundColor}
//       />
//       <ScrollView
//         style={backgroundStyle}>
//         <DeepNestedComponent/>
//       {/*  <View style={{paddingRight: safePadding}}>*/}
//       {/*    <Header/>*/}
//       {/*  </View>*/}
//       {/*  <View*/}
//       {/*    style={{*/}
//       {/*      backgroundColor: isDarkMode ? Colors.black : Colors.white,*/}
//       {/*      paddingHorizontal: safePadding,*/}
//       {/*      paddingBottom: safePadding,*/}
//       {/*    }}>*/}
//       {/*    <Section title="Step One">*/}
//       {/*      Edit <Text style={styles.highlight}>App.tsx</Text> to change this*/}
//       {/*      screen and then come back to see your edits.*/}
//       {/*    </Section>*/}
//       {/*    <Section title="See Your Changes">*/}
//       {/*      <ReloadInstructions />*/}
//       {/*    </Section>*/}
//       {/*    <Section title="Debug">*/}
//       {/*      <DebugInstructions />*/}
//       {/*    </Section>*/}
//       {/*    <Section title="Learn More">*/}
//       {/*      Read the docs to discover what to do next:*/}
//       {/*    </Section>*/}
//       {/*    <LearnMoreLinks />*/}
//       {/*  </View>*/}
//       </ScrollView>
//     </View>
//   );
// }
//
// const styles = StyleSheet.create({
//   sectionContainer: {
//     marginTop: 32,
//     paddingHorizontal: 24,
//   },
//   sectionTitle: {
//     fontSize: 24,
//     fontWeight: '600',
//   },
//   sectionDescription: {
//     marginTop: 8,
//     fontSize: 18,
//     fontWeight: '400',
//   },
//   highlight: {
//     fontWeight: '700',
//   },
// });
//
// export default App;
