import React, { useState, useRef } from 'react';
import { View, Text, TextInput, Button, StyleSheet, ScrollView, Alert, SafeAreaView, TouchableOpacity } from 'react-native';

// A recursive component that creates nested views
const NestedComponent = ({ depth, maxDepth, index = 0, onButtonPress }) => {
  // Base case: when we've reached the max depth, return a leaf component
  if (index >= depth) {
    return (
      <View style={styles.leafComponent}>
        <Text style={styles.leafText}>Leaf Component (Depth: {index})</Text>
      </View>
    );
  }

  // Calculate background color based on nesting level for visual distinction
  const hue = (index * 360) / maxDepth;
  const backgroundColor = `hsla(${hue}, 70%, 80%, 0.5)`;

  // Determine if we should show a button at this level (every 10th depth)
  const showButton = index > 0 && index % 10 === 0;

  const handleButtonPress = () => {
    if (onButtonPress) {
      onButtonPress(index);
    }
  };

  // Recursive case: render a container with another nested component inside
  return (
    <View style={[styles.nestedContainer, { backgroundColor }]}>
      <View style={styles.levelHeader}>
        {/*<Text style={styles.depthText}>Depth: {index}</Text>*/}

        {/* Add a button every 10th depth level with accessibility ID */}
        {showButton && (
          <TouchableOpacity
            style={styles.levelButton}
            onPress={handleButtonPress}
            accessible={true}
            accessibilityLabel={`level_button_${index}`}
            testID={`level_button_${index}`}
            accessibilityRole="button"
          >
            <Text style={styles.buttonText}>{`Level ${index} Action`}</Text>
          </TouchableOpacity>
        )}
      </View>

      <NestedComponent
        depth={depth}
        maxDepth={maxDepth}
        index={index + 1}
        onButtonPress={onButtonPress}
      />
    </View>
  );
};

// The main screen component
const SecondDeepNestedComponent = () => {
  const [depthLimit, setDepthLimit] = useState('50');
  const [currentDepth, setCurrentDepth] = useState(50);
  const scrollViewRef = useRef(null);

  // List of all button depths for quick navigation
  const buttonDepths = Array.from(
    { length: Math.floor(currentDepth / 10) },
    (_, i) => (i + 1) * 10
  );

  // Function to handle generating the components with the specified depth
  const generateNestedComponents = () => {
    const depth = parseInt(depthLimit, 10);
    if (isNaN(depth) || depth < 1) {
      Alert.alert('Invalid Input', 'Please enter a valid number greater than 0');
      return;
    }

    if (depth > 400) {
      Alert.alert('Depth Limit Exceeded', 'Maximum supported depth is 200');
      return;
    }

    setCurrentDepth(depth);
  };

  // Handle button press at a specific depth
  const handleButtonPress = (level) => {
    Alert.alert(
      "Button Pressed",
      `You pressed the button at depth level ${level}`,
      [{ text: "OK" }]
    );
  };

  // Function to scroll to a specific depth button
  const scrollToDepth = (depth) => {
    // Approximate calculation of where to scroll
    // This will need adjustment based on actual component heights
    const estimatedHeight = 80; // Average height of a nested component in pixels
    const scrollPosition = depth * estimatedHeight;

    if (scrollViewRef.current) {
      scrollViewRef.current.scrollTo({ y: scrollPosition, animated: true });
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.controlPanel}>
        <Text style={styles.title}>Deep Nested Components</Text>
        <View style={styles.inputContainer}>
          <Text>Depth Limit (1-400): </Text>
          <TextInput
            style={styles.input}
            value={depthLimit}
            onChangeText={setDepthLimit}
            keyboardType="numeric"
            maxLength={3}
            testID="depth_limit_input"
            accessibilityLabel="depth_limit_input"
          />
        </View>
        <TouchableOpacity
          style={styles.generateButton}
          onPress={generateNestedComponents}
          accessible={true}
          accessibilityLabel="generate_components_button"
          testID="generate_components_button"
          accessibilityRole="button"
        >
          <Text style={styles.generateButtonText}>Generate Nested Components</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.currentDepthText} accessibilityLabel="current_depth_text">
        Currently showing {currentDepth} levels of nested components
      </Text>
      <Text style={styles.infoText}>
        Buttons appear at every 10th depth level
      </Text>

      {/* Quick navigation buttons with accessibility IDs */}
      <View style={styles.navigationContainer}>
        <Text style={styles.navigationTitle}>Quick Navigation:</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} testID="quick_nav_scroll">
          {buttonDepths.map((depth) => (
            <TouchableOpacity
              key={`nav-${depth}`}
              style={styles.navButton}
              onPress={() => scrollToDepth(depth)}
              accessible={true}
              accessibilityLabel={`nav_button_${depth}`}
              testID={`nav_button_${depth}`}
              accessibilityRole="button"
            >
              <Text style={styles.navButtonText}>{`Level ${depth}`}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <ScrollView
        ref={scrollViewRef}
        style={styles.componentContainer}
        contentContainerStyle={styles.scrollContent}
        testID="main_components_scroll"
        accessibilityLabel="main_components_scroll"
      >
        <NestedComponent
          depth={currentDepth}
          maxDepth={200}
          index={0}
          onButtonPress={handleButtonPress}
        />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#f5f5f5',
  },
  controlPanel: {
    marginBottom: 16,
    padding: 16,
    backgroundColor: 'white',
    borderRadius: 8,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
    textAlign: 'center',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 4,
    padding: 8,
    marginLeft: 8,
  },
  generateButton: {
    backgroundColor: '#007bff',
    padding: 12,
    borderRadius: 4,
    alignItems: 'center',
  },
  generateButtonText: {
    color: '#ffffff',
    fontWeight: 'bold',
  },
  currentDepthText: {
    textAlign: 'center',
    marginVertical: 4,
    fontWeight: 'bold',
  },
  infoText: {
    textAlign: 'center',
    marginBottom: 8,
    fontStyle: 'italic',
    color: '#666',
  },
  navigationContainer: {
    marginBottom: 12,
    paddingVertical: 8,
    backgroundColor: '#f0f0f0',
    borderRadius: 8,
  },
  navigationTitle: {
    fontWeight: 'bold',
    marginLeft: 10,
    marginBottom: 6,
  },
  navButton: {
    marginHorizontal: 4,
    backgroundColor: '#4CAF50',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 4,
  },
  navButtonText: {
    color: '#ffffff',
    fontWeight: '500',
  },
  componentContainer: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    backgroundColor: '#fff',
  },
  scrollContent: {
    paddingVertical: 8,
    paddingHorizontal: 4,
  },
  nestedContainer: {
    // margin: 4,
    padding: 0.1,
    // borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 4,
  },
  levelHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  depthText: {
    fontSize: 12,
    fontWeight: '500',
  },
  leafComponent: {
    padding: 16,
    backgroundColor: '#e0f7fa',
    borderRadius: 4,
    alignItems: 'center',
  },
  leafText: {
    fontWeight: 'bold',
  },
  levelButton: {
    backgroundColor: '#007bff',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 4,
  },
  buttonText: {
    color: '#ffffff',
    fontWeight: '500',
    fontSize: 12,
  },
});

export default SecondDeepNestedComponent;
