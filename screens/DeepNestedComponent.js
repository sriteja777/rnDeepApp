// screens/Home.js

import React, { Component } from 'react';
import { Button, View, Text } from 'react-native';

class DeepNestedComponent extends Component {

  render() {
      const sty = {
          flex: 0.96,
          alignItems: 'center', justifyContent: 'center'
      }
    return (
      <View accessible={false}  style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <View accessible={false}  style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <View accessible={false}  style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <View accessible={false}  style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
            <View accessible={false}  style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
                <View accessible={false}  style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
                    <View accessible={false}  style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
                        <View accessible={false}  style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
                            <View accessible={false}  style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
                                <View accessible={false}  style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
                                    <View accessible={false}  style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
                                        <View accessible={false}  style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
                                            <View accessible={false}  style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
                                                <View accessible={false}  style={sty}>
                                                    <View accessible={false}  style={sty}>
                                                        <View accessible={false}  style={sty}>
                                                            <View accessible={false}  style={sty}>
                                                                <View accessible={false}  style={sty}>
                                                                    <View accessible={false}  style={sty}>
                                                                        <View accessible={false}  style={sty}>
        <Text>Home Screen</Text>
        <Button
          title="Go to SampleScreen 4"
          onPress={() => this.props.navigation.navigate('SampleScreen')}
          accessible={true}
          testID="nav_to_SampleScreen_4"
          accessibilityLabel="nav_to_SampleScreen_4"
        />
        <View accessible={false}  style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <Button
          title="Go to SampleScreen 5"
          onPress={() => this.props.navigation.navigate('SampleScreen')}
          accessible={false}
          testID="nav_to_SampleScreen_5"
          accessibilityLabel="nav_to_SampleScreen_5"
        />
        <View accessible={false}  style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <View accessible={false}  style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <View accessible={false}  style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <View accessible={false}  style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <View accessible={false}  style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <Text>Home Screen</Text>
        <Button
          title="Go to SampleScreen 10"
          onPress={() => this.props.navigation.navigate('SampleScreen')}
          accessible={true}
          testID="nav_to_SampleScreen_10"
          accessibilityLabel="nav_to_SampleScreen_10"
        />
        <View accessible={false}  style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <View accessible={false}  style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <View accessible={false}  style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <View accessible={false}  style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <View accessible={false}  style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <Text>Home Screen</Text>
        <Button
          title="Go to SampleScreen 15"
          onPress={() => this.props.navigation.navigate('SampleScreen')}
          accessible={true}
          testID="nav_to_SampleScreen_15"
          accessibilityLabel="nav_to_SampleScreen_15"
        />
        <View accessible={false}  style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <View accessible={false}  style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <View accessible={false}  style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <View accessible={false}  style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <View accessible={false}  style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <View accessible={false}  style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <View accessible={false}  style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <View accessible={false}  style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <View accessible={false}  style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <View accessible={false}  style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <Text>Home Screen</Text>
        <Button
          title="Go to SampleScreen 25"
          onPress={() => this.props.navigation.navigate('SampleScreen')}
          accessible={true}
          testID="nav_to_SampleScreen_25"
          accessibilityLabel="nav_to_SampleScreen_25"
        />
        <View accessible={false}  style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <View accessible={false}  style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <View accessible={false}  style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <View accessible={false}  style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <View accessible={false}  style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <Text>Home Screen</Text>
        <Button
          title="Go to SampleScreen 30"
          onPress={() => this.props.navigation.navigate('SampleScreen')}
          accessible={true}
          testID="nav_to_SampleScreen_30"
          accessibilityLabel="nav_to_SampleScreen_30"
        />
        <View accessible={false}  style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <View accessible={false}  style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <View accessible={false}  style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <View accessible={false}  style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <View accessible={false}  style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <View accessible={false}  style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <Text>Home Screen</Text>
        <Button
          title="Go to SampleScreen 36"
          onPress={() => this.props.navigation.navigate('SampleScreen')}
          accessible={true}
          testID="nav_to_SampleScreen_36"
          accessibilityLabel="nav_to_SampleScreen_36"
        />
        <View accessible={false}  style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <View accessible={false}  style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <View accessible={false}  style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <View accessible={false}  style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <Text>Home Screen</Text>
        <Button
          title="Go to SampleScreen 40"
          onPress={() => this.props.navigation.navigate('SampleScreen')}
          accessible={true}
          testID="nav_to_SampleScreen_40"
          accessibilityLabel="nav_to_SampleScreen_40"
        />
        <View accessible={false}  style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <View accessible={false}  style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <View accessible={false}  style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <View accessible={false}  style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <View accessible={false}  style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <View accessible={false}  style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <View accessible={false}  style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <View accessible={false}  style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <View accessible={false}  style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <View accessible={false}  style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <Text>Home Screen</Text>
        <Button
          title="Go to SampleScreen 50"
          onPress={() => this.props.navigation.navigate('SampleScreen')}
          accessible={true}
          testID="nav_to_SampleScreen_50"
          accessibilityLabel="nav_to_SampleScreen_50"
        />
        <View accessible={false}  style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <View accessible={false}  style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <View accessible={false}  style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <View accessible={false}  style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <View accessible={false}  style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <View accessible={false}  style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <View accessible={false}  style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <View accessible={false}  style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <View accessible={false}  style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <View accessible={false}  style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <Text>Home Screen</Text>
        <Button
          title="Go to SampleScreen 60"
          onPress={() => this.props.navigation.navigate('SampleScreen')}
          accessible={true}
          testID="nav_to_SampleScreen_60"
          accessibilityLabel="nav_to_SampleScreen_60"
        />
        <View accessible={false}  style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <View accessible={false}  style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <View accessible={false}  style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <View accessible={false}  style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <View accessible={false}  style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <View accessible={false}  style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <View accessible={false}  style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <View accessible={false}  style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <View accessible={false}  style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <View accessible={false}  style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <View accessible={false}  style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <View accessible={false}  style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <View accessible={false}  style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <View accessible={false}  style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <View accessible={false}  style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <View accessible={false}  style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <View accessible={false}  style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <View accessible={false}  style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <View accessible={false}  style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <View accessible={false}  style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <View accessible={false}  style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <View accessible={false}  style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <View accessible={false}  style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <View accessible={false}  style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <View accessible={false}  style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <View accessible={false}  style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <View accessible={false}  style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <View accessible={false}  style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <View accessible={false}  style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <View accessible={false}  style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <View accessible={false}  style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <View accessible={false}  style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <View accessible={false}  style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <View accessible={false}  style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <View accessible={false}  style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <View accessible={false}  style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <View accessible={false}  style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <View accessible={false}  style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <View accessible={false}  style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <View accessible={false}  style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <Text>Home Screen</Text>
        <Button
          title="Go to SampleScreen"
          onPress={() => this.props.navigation.navigate('SampleScreen')}
          accessible={true}
          testID="nav_to_SampleScreen"
          accessibilityLabel="nav_to_SampleScreen"
        />
        </View>
        </View>
        </View>
        </View>
        </View>
        </View>
        </View>
        </View>
        </View>
        </View>
        </View>
        </View>
        </View>
        </View>
        </View>
        </View>
        </View>
        </View>
        </View>
        </View>
        </View>
        </View>
        </View>
        </View>
        </View>
        </View>
        </View>
        </View>
        </View>
        </View>
        </View>
        </View>
        </View>
        </View>
        </View>
        </View>
        </View>
        </View>
        </View>
        </View>
        </View>
        </View>
        </View>
        </View>
        </View>
        </View>
        </View>
        </View>
        </View>
        </View>
        </View>
        </View>
        </View>
        </View>
        </View>
        </View>
        </View>
        </View>
        </View>
        </View>
        </View>
        </View>
        </View>
        </View>
        </View>
        </View>
        </View>
        </View>
        </View>
        </View>
        </View>
        </View>
        </View>
        </View>
        </View>
        </View>
        </View>
        </View>
        </View>
        </View>
        </View>
        </View>
        </View>
        </View>
        </View>
        </View>
        </View>
        </View>
        </View>
        </View>
        </View>
        </View>
        </View>
        </View>
        </View>
        </View>
        </View>
        </View>
        </View>
                                </View></View></View></View></View></View></View></View></View>
                        </View></View></View></View></View></View></View>

      </View>
    );
  }
}

export default DeepNestedComponent;
