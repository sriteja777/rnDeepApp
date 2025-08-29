
import React, { Component } from 'react';
import type {Node} from 'react';
import Platform from 'react-native/Libraries/Utilities/Platform';
import {
  SafeAreaView, ScrollView, StatusBar,
  StyleSheet, useColorScheme,
  View, Text, Button, Alert, Modal, Pressable,
  AppRegistry,
} from 'react-native';
import SwitchExample from '../components/switch_example.js';

class ComponentScreen extends Component {
  constructor(props) {
    super(props);
    this.state = {
      greeting: undefined,
      modalVisible: false,
      switch1Value: false
    };
  }

  onButtonPress(greeting) {
    this.setState({
      greeting: greeting,
    });
  }

  onPressButton() {  
    alert('You clicked the button!')  
}  

toggleSwitchExample = (value) => {
  this.setState({switch1Value: value})
  console.log('Switch 1 is: ' + value)
}
  
  setAccessProps(id) {
    return {
      // accessible: true, 
      accessibilityLabel: id,
      testID : id
    };
  }

  render() {
    const {modalVisible} = this.state;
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
    centeredView: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      marginTop: 22,
    },
    modalView: {
      margin: 20,
      backgroundColor: 'white',
      borderRadius: 20,
      padding: 35,
      alignItems: 'center',
      shadowColor: '#000',
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.25,
      shadowRadius: 4,
      elevation: 5,
    },
    button: {
      borderRadius: 20,
      padding: 10,
      elevation: 2,
    },
    buttonOpen: {
      backgroundColor: '#F194FF',
    },
    buttonClose: {
      backgroundColor: '#2196F3',
    },
    textStyle: {
      color: 'white',
      fontWeight: 'bold',
      textAlign: 'center',
    },
    modalText: {
      marginBottom: 15,
      textAlign: 'center',
    },
    descriptionTextStyle: {
      textAlign: 'center',
    }
  });
    return (
      <SafeAreaView style={backgroundStyle}>
        
        <StatusBar
          barStyle='light-content'
          backgroundColor={backgroundStyle.backgroundColor}
        />
        <ScrollView
          contentInsetAdjustmentBehavior="automatic"
          style={backgroundStyle}
          testID="scrollView">
          <View style={styles.centeredView}>
            <Modal
              animationType="slide"
              transparent={true}
              visible={modalVisible}
              onRequestClose={() => {
                Alert.alert('Modal has been closed.');
                this.setState({modalVisible: !modalVisible});
              }}>
              <View style={styles.centeredView}>
                <View style={styles.modalView}>
                  <Text style={styles.modalText}>Hello Modal World!</Text>
                  <Pressable
                    testID="p2"
                    accessibilityLabel="p2"
                    style={[styles.button, styles.buttonClose]}
                    onPress={() => this.setState({modalVisible: !modalVisible})}>
                    <Text style={styles.textStyle}>Hide Modal</Text>
                  </Pressable>
                </View>
              </View>
            </Modal>
            <Pressable
              testID="p1"
              accessibilityLabel="p1"
              style={[styles.button, styles.buttonOpen]}
              onPress={() => this.setState({modalVisible: true})}>
              <Text style={styles.textStyle}>Show Modal</Text>
            </Pressable>
          </View>
          <View>
          <SwitchExample
            toggleSwitch1 = {this.toggleSwitchExample}
            switch1Value = {this.state.switch1Value}/>
         </View>
         <View>
          <Text
            // {...this.setAccessProps.bind(this, "browserstack_text")}
            accessibilityLabel="switch_text"
            testID="switch_text"
            accessible={true}
            style={styles.descriptionTextStyle}
            >
                Switch value is {this.state.switch1Value.toString()}
           </Text>
         </View>
         <View style={styles.centeredView}>
            <Button
              title="Go to SampleScreen"
              onPress={() => this.props.navigation.navigate('SampleScreen')}
              accessible={true}
              testID="nav_to_SampleScreenFromComponent"
              accessibilityLabel="nav_to_SampleScreenFromComponent"
            />
          </View>
          <View style={styles.centeredView}>
            <Button
              title="Go to LoginScreen"
              onPress={() => this.props.navigation.navigate('LoginScreen')}
              accessible={true}
              testID="nav_to_LoginScreenFromComponent"
              accessibilityLabel="nav_to_LoginScreenFromComponent"
            />
          </View>
          <Text style={{fontSize:20}}>Scroll me please!</Text>  
          <Text
              accessibilityLabel="long_text"
              testID="long_text"
              accessible={true}
              style={{fontSize:20}}>
              React Native Example of ScrollView 
              React Native Example of ScrollView 
              React Native Example of ScrollView 
              React Native Example of ScrollView 
              React Native Example of ScrollView 
              React Native Example of ScrollView 
              React Native Example of ScrollView
              React Native Example of ScrollView
              React Native Example of ScrollView
              React Native Example of ScrollView
              React Native Example of ScrollView
              React Native Example of ScrollView
              React Native Example of ScrollView
              React Native Example of ScrollView
              React Native Example of ScrollView
              React Native Example of ScrollView
              React Native Example of ScrollView
              React Native Example of ScrollView
              React Native Example of ScrollView
              React Native Example of ScrollView
              React Native Example of ScrollView
              React Native Example of ScrollView
              React Native Example of ScrollView
              React Native Example of ScrollView
              React Native Example of ScrollView
              React Native Example of ScrollView
              React Native Example of ScrollView
              React Native Example of ScrollView
              React Native Example of ScrollView
              React Native Example of ScrollView
              React Native Example of ScrollView
              React Native Example of ScrollView
              React Native Example of ScrollView
              React Native Example of ScrollView
              React Native Example of ScrollView
              React Native Example of ScrollView
              React Native Example of ScrollView
              React Native Example of ScrollView
              React Native Example of ScrollView
              React Native Example of ScrollView
              React Native Example of ScrollView
              React Native Example of ScrollView
              React Native Example of ScrollView
              React Native Example of ScrollView
              React Native Example of ScrollView
              React Native Example of ScrollView
              React Native Example of ScrollView
              React Native Example of ScrollView
              React Native Example of ScrollView
              React Native Example of ScrollView
              React Native Example of ScrollView
              React Native Example of ScrollView
              React Native Example of ScrollView
              React Native Example of ScrollView
              React Native Example of ScrollView
              React Native Example of ScrollView
              React Native Example of ScrollView
              React Native Example of ScrollView
              React Native Example of ScrollView
              React Native Example of ScrollView
              React Native Example of ScrollView
              React Native Example of ScrollView
              React Native Example of ScrollView
              React Native Example of ScrollView
              React Native Example of ScrollView
              React Native Example of ScrollView
              React Native Example of ScrollView
              React Native Example of ScrollView
          </Text>
          <Text 
          accessibilityLabel="bottom_text"
          testID="bottom_text"
          accessible={true}
          style={{fontSize:20}}>The last text</Text>  
        </ScrollView>
      </SafeAreaView>
    ); 
  };
};

export default ComponentScreen;
