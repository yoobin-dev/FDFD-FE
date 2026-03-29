import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text } from 'react-native';
import { COLORS } from '../shared/constants';

import CompanyScreen from '../features/company/screens/CompanyScreen';
import ScheduleScreen from '../features/schedule/screens/ScheduleScreen';
import HomeScreen from '../features/home/screens/HomeScreen';
import LogScreen from '../features/log/screens/LogScreen';
import MypageScreen from '../features/mypage/screens/MypageScreen';

export type BottomTabParamList = {
  Company: undefined;
  Schedule: undefined;
  Home: undefined;
  Log: undefined;
  Mypage: undefined;
};

const Tab = createBottomTabNavigator<BottomTabParamList>();

const TAB_CONFIG: {
  name: keyof BottomTabParamList;
  label: string;
  icon: string;
}[] = [
  { name: 'Company', label: '업체', icon: '🏢' },
  { name: 'Schedule', label: '일정', icon: '📅' },
  { name: 'Home', label: '홈', icon: '🌊' },
  { name: 'Log', label: '로그', icon: '📖' },
  { name: 'Mypage', label: '마이페이지', icon: '👤' },
];

export default function BottomTabNavigator() {
  return (
    <Tab.Navigator
      initialRouteName="Home"
      screenOptions={({ route }) => {
        const config = TAB_CONFIG.find((t) => t.name === route.name);
        return {
          tabBarIcon: ({ focused }) => (
            <Text style={{ fontSize: 22, opacity: focused ? 1 : 0.5 }}>
              {config?.icon}
            </Text>
          ),
          tabBarLabel: config?.label ?? route.name,
          tabBarActiveTintColor: COLORS.primary,
          tabBarInactiveTintColor: COLORS.textMuted,
          tabBarStyle: {
            backgroundColor: COLORS.white,
            borderTopColor: COLORS.borderLight,
            borderTopWidth: 1,
            height: 60,
            paddingBottom: 8,
          },
          tabBarLabelStyle: {
            fontSize: 11,
          },
          headerShown: false,
        };
      }}
    >
      {TAB_CONFIG.map(({ name }) => {
        const Screen = {
          Company: CompanyScreen,
          Schedule: ScheduleScreen,
          Home: HomeScreen,
          Log: LogScreen,
          Mypage: MypageScreen,
        }[name];
        return <Tab.Screen key={name} name={name} component={Screen} />;
      })}
    </Tab.Navigator>
  );
}
