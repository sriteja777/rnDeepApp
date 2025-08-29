import React, { Component } from 'react';
import { WebView } from 'react-native-webview';

class WebviewScreen extends Component {

    constructor(props) {
      super(props);
      this.state = {
        greeting: undefined,
        modalVisible: false,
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
      return (
        <WebView
          source={{ uri: 'https://browserstack.com' }}
          style={{ marginTop: 20 }}
        />
      );
    }
}

export default WebviewScreen;