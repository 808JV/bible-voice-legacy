import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text } from 'react-native';
import HomeScreen from '../screens/HomeScreen';
import BibleSelectionScreen from '../screens/BibleSelectionScreen';
import RecordingScreen from '../screens/RecordingScreen';
import MyBooksScreen from '../screens/MyBooksScreen';
import { MainTabParamList } from '../types';

const Tab = createBottomTabNavigator<MainTabParamList>();

function TabIcon({ label, focused }: { label: string; focused: boolean }) {
  const icons: Record<string, string> = {
    Home: '🏠',
    Bible: '📖',
    Record: '🎙',
    Books: '📚',
  };
  return (
    <Text style={{ fontSize: 22, opacity: focused ? 1 : 0.5 }}>
      {icons[label] || '•'}
    </Text>
  );
}

export default function MainNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: '#16162a',
          borderTopColor: '#2a2a4a',
          height: 85,
          paddingTop: 8,
        },
        tabBarActiveTintColor: '#e0c068',
        tabBarInactiveTintColor: '#666',
        tabBarLabelStyle: {
          fontSize: 11,
          marginTop: 4,
        },
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarIcon: ({ focused }) => <TabIcon label="Home" focused={focused} />,
        }}
      />
      <Tab.Screen
        name="BibleSelection"
        component={BibleSelectionScreen}
        options={{
          title: 'Bible',
          tabBarIcon: ({ focused }) => <TabIcon label="Bible" focused={focused} />,
        }}
      />
      <Tab.Screen
        name="Recording"
        component={RecordingScreen}
        options={{
          title: 'Record',
          tabBarIcon: ({ focused }) => <TabIcon label="Record" focused={focused} />,
        }}
      />
      <Tab.Screen
        name="MyBooks"
        component={MyBooksScreen}
        options={{
          title: 'Books',
          tabBarIcon: ({ focused }) => <TabIcon label="Books" focused={focused} />,
        }}
      />
    </Tab.Navigator>
  );
}
