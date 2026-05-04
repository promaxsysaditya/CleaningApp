import React from 'react';
import './i18n';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import HomeScreen from './screens/HomeScreen';
import WorkerScreen from './screens/WorkerScreen';
import ManagerScreen from './screens/ManagerScreen';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          // This logic automatically assigns the right icon to the right tab
          tabBarIcon: ({ focused, color, size }) => {
            let iconName;
            if (route.name === 'Home') iconName = focused ? 'home' : 'home-outline';
            else if (route.name === 'Register') iconName = focused ? 'person-add' : 'person-add-outline';
            else if (route.name === 'Dashboard') iconName = focused ? 'grid' : 'grid-outline';
            return <Ionicons name={iconName} size={size} color={color} />;
          },
          tabBarActiveTintColor: '#2563eb', // ProMax Blue
          tabBarInactiveTintColor: '#94a3b8',
          tabBarStyle: {
            backgroundColor: '#ffffff',
            borderTopWidth: 0,
            elevation: 10, // Adds a soft shadow above the bar
            height: 65,
            paddingBottom: 10,
            paddingTop: 10,
          },
          headerStyle: { backgroundColor: '#ffffff', elevation: 0, shadowOpacity: 0 },
          headerTitleStyle: { fontWeight: '800', color: '#1e293b' },
        })}
      >
        <Tab.Screen name="Home" component={HomeScreen} options={{ title: 'ProMax Hub' }} />
        <Tab.Screen name="Register" component={WorkerScreen} options={{ title: 'Add Worker' }} />
        <Tab.Screen name="Dashboard" component={ManagerScreen} options={{ title: 'Command Center' }} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}