
import React, { Component } from 'react';
import type {Node} from 'react';
import Platform from 'react-native/Libraries/Utilities/Platform';
import {
  SafeAreaView, ScrollView, StatusBar,
  StyleSheet, useColorScheme,
  View, Text, Button, Alert, Image,
  AppRegistry,
} from 'react-native';

class SampleScreen extends Component {
  constructor(props) {
    super(props);
    this.state = {
      greeting: undefined
    };
  }

  onButtonPress(greeting) {
    this.setState({
      greeting: greeting
    });
  }

  setAccessProps(id) {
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
      <SafeAreaView style={backgroundStyle}>

        <StatusBar
          barStyle='light-content'
          backgroundColor={backgroundStyle.backgroundColor}
        />
        <ScrollView
          contentInsetAdjustmentBehavior="automatic"
          style={backgroundStyle}>

          <View>

            <Text>
              Welcome to Browserstack
            </Text>
            <Button
              title="Press For Simple Alert"
              onPress={() => Alert.alert('Simple Button pressed')}
              // {...this.setAccessProps.bind(this, "btn1")}
              testID="sample_btn_simple_alert"
              accessibilityLabel="sample_btn_simple_alert"
              accessible={true}
            />
            <Button
              title="Click to render GoodBye"
              // {...this.setAccessProps.bind(this, "btn3")}
              testID="render_goodbye_btn"
              accessibilityLabel="render_goodbye_btn"
              accessible={false}
              onPress={this.onButtonPress.bind(this, 'Goodbye, World')}
            />
          </View>
          <View>
            <Text
              // {...this.setAccessProps.bind(this, "browserstack_text")}
              accessibilityLabel="good_bye_text"
              testID="good_bye_text"
              accessible={true}
            >
              {this.state.greeting}
            </Text>
          </View>
          <Button
            title="Go to DeepNestedComponent"
            onPress={() => this.props.navigation.navigate('DeepNestedComponent')}
            testID="nav_to_DeepNestedComponent"
            accessibilityLabel="nav_to_DeepNestedComponent"
          />
          <Button
            title="Go to Components Screen"
            onPress={() => this.props.navigation.navigate('ComponentScreen')}
            testID="nav_to_ComponentScreen"
            accessibilityLabel="nav_to_ComponentScreen"
          />
          <Button
            title="Go to Webview Screen"
            onPress={() => this.props.navigation.navigate('WebviewScreen')}
            testID="nav_to_WebviewScreen"
            accessibilityLabel="nav_to_WebviewScreen"
          />
          <Button
            title="Go to Second Deep Nested Screen"
            onPress={() => this.props.navigation.navigate('SecondDeepNestedScreen')}
            testID="nav_to_SecondDeepNestedScreen"
            accessibilityLabel="nav_to_SecondDeepNestedScreen"
          />
        </ScrollView>
      </SafeAreaView>
    );
  };
};

export default SampleScreen;
