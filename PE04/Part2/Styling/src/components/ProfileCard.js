// PE04 Part 2 - A single Profile Card.
//
// The card renders at one of two sizes. Which one is decided by the `expanded`
// prop, and the whole card is wrapped in a Pressable so tapping it asks the
// parent to expand or collapse it.
//
// Both size variants are built from one shared set of property bags, so the
// only things written twice are the numbers that actually differ. This is the
// same "a stylesheet is just JavaScript" idea used in HOS05 Listing 4.5.
import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

const userImage = require('../../assets/images/user.png');

const profileCardColor = 'dodgerblue';

// Properties shared by both sizes. Only the measurements change below.
const baseCard = {
  alignItems: 'center',
  backgroundColor: profileCardColor,
  borderColor: 'black',
  borderStyle: 'solid',
  boxShadow: '4px 4px 8px rgba(0, 0, 0, 0.45)',
  margin: 10
};

const baseAvatar = {
  alignItems: 'center',
  justifyContent: 'center',
  backgroundColor: 'white',
  borderColor: 'black'
};

const baseOccupationContainer = {
  borderColor: 'black'
};

const thumbnail = StyleSheet.create({
  card: {
    ...baseCard,
    borderRadius: 12,
    borderWidth: 2,
    width: 150,
    height: 230
  },
  avatar: {
    ...baseAvatar,
    borderRadius: 30,
    borderWidth: 2,
    width: 60,
    height: 60,
    marginTop: 16
  },
  avatarImage: {
    width: 34,
    height: 34
  },
  name: {
    color: 'white',
    fontSize: 14,
    fontWeight: 'bold',
    marginTop: 16,
    textAlign: 'center'
  },
  occupationContainer: {
    ...baseOccupationContainer,
    borderBottomWidth: 1,
    marginTop: 4,
    paddingHorizontal: 3,
    paddingBottom: 3
  },
  occupation: {
    color: '#1a1a1a',
    fontSize: 10,
    fontWeight: 'bold',
    textAlign: 'center'
  },
  descriptionContainer: {
    marginTop: 8,
    paddingHorizontal: 10
  },
  description: {
    color: '#1a1a1a',
    fontSize: 9,
    fontStyle: 'italic',
    lineHeight: 12
  }
});

const expandedStyles = StyleSheet.create({
  card: {
    ...baseCard,
    borderRadius: 20,
    borderWidth: 3,
    width: 300,
    height: 430
  },
  avatar: {
    ...baseAvatar,
    borderRadius: 60,
    borderWidth: 3,
    width: 120,
    height: 120,
    marginTop: 30
  },
  avatarImage: {
    width: 80,
    height: 80
  },
  name: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 25,
    textAlign: 'center'
  },
  occupationContainer: {
    ...baseOccupationContainer,
    borderBottomWidth: 3,
    marginTop: 10,
    paddingHorizontal: 5,
    paddingBottom: 5
  },
  occupation: {
    color: '#1a1a1a',
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center'
  },
  descriptionContainer: {
    marginTop: 15,
    paddingHorizontal: 22
  },
  description: {
    color: '#1a1a1a',
    fontSize: 16,
    fontStyle: 'italic',
    lineHeight: 22
  }
});

export default function ProfileCard({ profile, expanded, onPress }) {
  const styles = expanded ? expandedStyles : thumbnail;

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${profile.name}, ${profile.occupation}`}
      accessibilityState={{ expanded }}
      style={styles.card}>
      <View style={styles.avatar}>
        <Image style={styles.avatarImage} source={userImage} />
      </View>

      <View>
        <Text style={styles.name}>{profile.name}</Text>
      </View>

      <View style={styles.occupationContainer}>
        <Text style={styles.occupation}>{profile.occupation}</Text>
      </View>

      <View style={styles.descriptionContainer}>
        <Text style={styles.description}>{profile.description}</Text>
      </View>
    </Pressable>
  );
}
