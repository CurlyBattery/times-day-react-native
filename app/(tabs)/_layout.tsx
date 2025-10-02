import { Tabs } from 'expo-router';
import React from 'react';
import { Text } from 'react-native';

import { HapticTab } from '@/components/haptic-tab';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme ?? 'light'].tint,
        headerShown: false,
        tabBarButton: HapticTab,
      }}>
      <Tabs.Screen
        name="index"
        options={{
            title: 'Home',
            tabBarIcon: () => <Text>🏞</Text>,
        }}
      />
      <Tabs.Screen
        name="guardCastle"
        options={{
          title: 'Сторожить башню',
            tabBarIcon: () => <Text>🌙</Text>,
        }}
      />
        <Tabs.Screen
            name="cleanArmor"
            options={{
                title: 'Почистить доспехи',
                tabBarIcon: () => <Text>⚔️</Text>,
            }}
        />
        <Tabs.Screen
            name="trainingArena"
            options={{
                title: 'Тренироваться на арене',
                tabBarIcon: () => <Text>🛡️</Text>,
            }}
        />
        <Tabs.Screen
            name="inspection"
            options={{
                title: 'Обход замка',
                tabBarIcon: () => <Text>🏰</Text>,
            }}
        />
    </Tabs>
  );
}
