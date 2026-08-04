// PE04 Part 1 - Profile Card with styled text components.
//
// Continues the Profile Card from HOS05 (Listing 4.14) by adding the user's
// name, occupation, and a short profile description, applying the text styling
// techniques from Section 4.3 of React Native in Action.
import React, { Component } from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';

const userImage = require('../../assets/images/user.png');

const profile = {
  name: 'John Doe',
  occupation: 'React Native Developer',
  description:
    'John is a really great JavaScript developer. He loves using JS to ' +
    'build React Native applications for iOS and Android.'
};

export default class App extends Component {
  render() {
    return (
      <View style={styles.container}>
        <View style={styles.cardContainer}>
          <View style={styles.cardImageContainer}>
            <Image style={styles.cardImage} source={userImage} />
          </View>

          <View>
            <Text style={styles.cardName}>{profile.name}</Text>
          </View>

          <View style={styles.cardOccupationContainer}>
            <Text style={styles.cardOccupation}>{profile.occupation}</Text>
          </View>

          <View style={styles.cardDescriptionContainer}>
            <Text style={styles.cardDescription}>{profile.description}</Text>
          </View>
        </View>
      </View>
    );
  }
}

const profileCardColor = 'dodgerblue';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  cardContainer: {
    alignItems: 'center',
    borderColor: 'black',
    borderWidth: 3,
    borderStyle: 'solid',
    borderRadius: 20,
    backgroundColor: profileCardColor,
    width: 300,
    height: 400
  },
  cardImageContainer: {
    alignItems: 'center',
    backgroundColor: 'white',
    borderWidth: 3,
    borderColor: 'black',
    width: 120,
    height: 120,
    borderRadius: 60,
    marginTop: 30,
    paddingTop: 15
  },
  cardImage: {
    width: 80,
    height: 80
  },

  // --- Text components (Section 4.3) ---

  // The name is the loudest element on the card: large, bold, and white so it
  // reads against the dodgerblue background.
  cardName: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 30,
    textAlign: 'center'
  },
  // Putting the bottom border on the container rather than on the Text gives
  // the rule a little breathing room on each side while still tying its width
  // to the text it underlines.
  cardOccupationContainer: {
    borderColor: 'black',
    borderBottomWidth: 3,
    marginTop: 10,
    paddingHorizontal: 5,
    paddingBottom: 5
  },
  cardOccupation: {
    color: '#1a1a1a',
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center'
  },
  cardDescriptionContainer: {
    marginTop: 18,
    paddingHorizontal: 16
  },
  cardDescription: {
    color: '#1a1a1a',
    fontSize: 18,
    lineHeight: 24
  }
});
