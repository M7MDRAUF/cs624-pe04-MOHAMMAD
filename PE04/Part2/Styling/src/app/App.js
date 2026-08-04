// PE04 Part 2 - A gallery of Profile Cards laid out with flexbox.
//
// Applies Section 5.3 of React Native in Action, "Using flexbox to lay out
// components". The six cards are not positioned individually; they are handed
// to one flex container that wraps them into rows:
//
//   flexDirection: 'row'      - lay the cards out left to right
//   flexWrap: 'wrap'          - start a new row when the next card won't fit
//   justifyContent: 'center'  - centre each row horizontally
//   alignItems: 'center'      - centre the cards of a row against each other,
//                               which matters once one card is taller
//   alignContent: 'center'    - centre the stack of rows in the leftover space
//
// Because the layout is driven by the cards' own sizes, expanding one card is
// enough to make the whole grid reflow around it. No layout code re-runs by
// hand - flexbox does the work.
import React, { Component } from 'react';
import { ScrollView, StatusBar, StyleSheet, View } from 'react-native';

import ProfileCard from '../components/ProfileCard';
import profiles from '../data/profiles';

export default class App extends Component {
  constructor(props) {
    super(props);
    // Holds the id of the card that is currently expanded, or null when every
    // card is a thumbnail.
    this.state = { expandedId: null };
  }

  // Tapping the expanded card collapses it; tapping any other card moves the
  // expansion to that card, so at most one is ever open.
  toggleCard = (id) => {
    this.setState((previous) => ({
      expandedId: previous.expandedId === id ? null : id
    }));
  };

  render() {
    const { expandedId } = this.state;

    return (
      <View style={styles.screen}>
        <StatusBar barStyle="dark-content" />
        <ScrollView contentContainerStyle={styles.gallery}>
          {profiles.map((profile) => (
            <ProfileCard
              key={profile.id}
              profile={profile}
              expanded={profile.id === expandedId}
              onPress={() => this.toggleCard(profile.id)}
            />
          ))}
        </ScrollView>
      </View>
    );
  }
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#f2f2f2'
  },
  gallery: {
    flexGrow: 1,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    alignItems: 'center',
    alignContent: 'center',
    paddingVertical: 20
  }
});
