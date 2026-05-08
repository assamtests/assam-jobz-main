/* eslint-disable react/no-unstable-nested-components */
import React, { useEffect, useState } from 'react';

import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { MD3LightTheme as DefaultTheme, Divider, Menu, PaperProvider, Text } from 'react-native-paper';
import { AppProvider, useAppContext } from './providers/AppProvider';
import { DrawerItem, createDrawerNavigator } from '@react-navigation/drawer';
import { Linking, ScrollView, ToastAndroid, Vibration, View } from 'react-native';
import { PermissionsAndroid } from 'react-native';

import Main from './screens/main';
import HeaderIcon from './components/HeaderIcon';
import Icon from 'react-native-vector-icons/MaterialIcons';
import SideBanner from './components/SideBanner';
import PostView from './screens/post';
import CategoryPosts from './screens/category-posts';
import Settings from './screens/settings';
import Favorites from './screens/favorites';
import Search from './screens/search/page';
import messaging from '@react-native-firebase/messaging';
import PushNotification, { Importance } from 'react-native-push-notification';
import NavigationService from './providers/NavigationService';
import BootSplash from 'react-native-bootsplash';

const Drawer = createDrawerNavigator();
const Stack = createNativeStackNavigator();

messaging().setBackgroundMessageHandler(async remoteMessage => { });

const localNotification = (remoteMessage) => {
  const { notification, data, messageId } = remoteMessage;
  const options =
  {
    channelId: 'AssamJobz',
    bigPictureUrl: notification.android.imageUrl,
    subText: notification.title,
    title: notification.title,
    message: notification.body || '',
    userInfo: data,
    messageId,
    priority: 'high',
    importance: 'high',
  };
  PushNotification.localNotification(options);
};

async function requestUserPermission() {
  await messaging().requestPermission();
  try {
    const permissionStatus = await PermissionsAndroid.check(
      'android.permission.POST_NOTIFICATIONS'
    );

    if (!permissionStatus) {
      await PermissionsAndroid.request('android.permission.POST_NOTIFICATIONS');
    }
  } catch (error) {
    ToastAndroid.show('Something went wrong!', ToastAndroid.SHORT);
  }

  PushNotification.createChannel(
    {
      channelId: 'AssamJobz',
      channelName: 'AssamJobz',
      channelDescription: 'Push Notification',
      soundName: 'default',
      importance: Importance.HIGH,
      vibrate: true,
    },
    () => { }
  );

  await messaging().registerDeviceForRemoteMessages();
  await messaging().subscribeToTopic('AssamJobz');
}

const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors, text: 'white',
  },
};

const DrawerContent = ({ navigation }) => {
  PushNotification.configure({
    onNotification: function (notification) {
      const post_id = notification?.post_id ?? notification?.data?.post_id;
      const url = notification?.url ?? notification?.data?.url;

      setTimeout(() => {
        if (post_id) {
          NavigationService.navigate('Post', { item: post_id });
        } else if (url) {
          Linking.openURL(url);
        }
      }, 1000);
    },
    onRegistrationError: function (err) {
      console.error(err.message, err);
    },
    permissions: {
      alert: true,
      badge: true,
      sound: true,
    },
    popInitialNotification: true,
    requestPermissions: true,
  });

  const [drawerItems, setDrawerItems] = useState([{
    title: '',
    items: [
      {
        icon: 'home',
        route: 'Main',
        label: 'Home',
      },
    ],
  },
  {
    title: 'Categories',
    items: [
      {
        id: 0,
        icon: 'folder',
        route: 'Home',
        label: 'Loading...',
      },

    ],
  },
  {
    title: 'Others',
    items: [
      {
        icon: 'favorite',
        route: 'Favorites',
        label: 'Favorites',
      },
      {
        icon: 'settings',
        route: 'Settings',
        label: 'Settings',
      },
      {
        icon: 'open-in-new',
        route: 'PrivacyPolicy',
        label: 'Privacy Policy',
      },
    ],
  }]);

  const getCategories = async () => {
    const request = await fetch(process.env.API_URL + 'categories?include=267,209,210,211,208,248,330,501');
    const response = await request.json();
    const filteredCategories = response.map(category => ({
      id: category.id,
      count: category.count,
      description: category.description,
      route: category.link,
      label: category.name,
      slug: category.slug,
      icon: 'folder',
    }));

    filteredCategories.sort((a, b) => {
      const indexA = [267, 209, 210, 211, 208, 248, 330, 501].indexOf(a.id);
      const indexB = [267, 209, 210, 211, 208, 248, 330, 501].indexOf(b.id);
      return indexA - indexB;
    });

    const updatedDrawerItems = [...drawerItems];
    updatedDrawerItems[1].items = filteredCategories;
    // Update the state with the new array
    setDrawerItems(updatedDrawerItems);
  };

  useEffect(() => {
    const init = async () => {
      await getCategories();
      requestUserPermission();
    };

    init().finally(async () => {
      await BootSplash.hide({ fade: true });
    });
  }, []);

  useEffect(() => {
    const unsubscribe = messaging().onMessage(async remoteMessage => {
      localNotification(remoteMessage);
      Vibration.vibrate([0, 0, 200, 300]);
    });

    return unsubscribe;
  }, []);

  return (
    <View>
      <SideBanner />
      <ScrollView style={{ marginBottom: 100 }} showsVerticalScrollIndicator={false}>
        {drawerItems?.map((item, parentIndex) => (
          <React.Fragment key={parentIndex}>
            <Divider />
            {item.title && <Text style={{ color: 'gray', marginLeft: 15, marginTop: 10, marginBottom: 5 }}>{item.title}</Text>}
            {item.items.map((drawer, index) => (
              <DrawerItem
                key={index}
                label={drawer.label}
                style={{ marginVertical: 0, marginHorizontal: 5 }}
                icon={() => <Icon size={25} name={drawer.icon} color={'#737373'} />}
                onPress={() => item.title == 'Categories' ? navigation.navigate('CategoryPosts', { item: drawer }) : drawer.route == 'PrivacyPolicy' ? Linking.openURL('https://assamjobz.com/app-privacy-policy') : navigation.navigate(drawer.route)}
                activeTintColor="#1653b1"
                inactiveTintColor="#737373"
                activeBackgroundColor="#e0edff"
              />
            ))}
          </React.Fragment>
        ))}
      </ScrollView>
    </View>
  );
};

function StackNavigators() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="DrawerStacks" component={DrawerNavigators} options={{ headerShown: false }} />
      <Stack.Screen name="Post" component={PostView} options={{ headerStyle: { backgroundColor: '#03204d' } }} />
      <Stack.Screen name="CategoryPosts" component={CategoryPosts} options={{ headerStyle: { backgroundColor: '#03204d' } }} />
      <Stack.Screen name="Settings" component={Settings} options={{ headerStyle: { backgroundColor: '#03204d' } }} />
      <Stack.Screen name="Favorites" component={Favorites} options={{ headerStyle: { backgroundColor: '#03204d' } }} />
      <Stack.Screen name="Search" component={Search} options={{ headerStyle: { backgroundColor: '#03204d' } }} />
    </Stack.Navigator>
  );
}

function DrawerNavigators({ navigation }) {
  const { menu, setMenu } = useAppContext();
  return (
    <Drawer.Navigator screenOptions={{
      headerTintColor: 'white',
      drawerType: 'front',
      drawerStyle: {
        backgroundColor: 'white',
      },
      drawerActiveTintColor: '#1653b1',
      drawerInactiveTintColor: '#303030',
      headerStyle: {
        backgroundColor: '#03204d',
      },
      headerRight: () => (
        <View style={{ flexDirection: 'row', marginRight: 5 }}>
          <HeaderIcon icon={'search'} onPress={() => { navigation.navigate('Search'); }} />
          <Menu
            visible={menu}
            onDismiss={() => setMenu(false)}
            style={{ width: 200 }}
            contentStyle={{ paddingVertical: 0 }}
            anchor={<HeaderIcon icon={'more-vert'} onPress={() => setMenu(true)} />}>
            <Menu.Item onPress={() => { navigation.navigate('Settings'); setMenu(false); }} title="Settings" />
            <Menu.Item onPress={() => { navigation.navigate('Favorites'); setMenu(false); }} title="Favorites" />
          </Menu>
        </View>
      ),
    }}
      drawerContent={(props) => <DrawerContent {...props} />}
    >
      <Drawer.Screen name="Main" component={Main} options={{ title: process.env.APP_NAME }} />
    </Drawer.Navigator>
  );
}

const linking = {
  prefixes: ['assamjobz://'],
  config: {
    screens: {
      Post: {
        path: 'post',
      },
    },
  },
};

function App() {
  return (
    <PaperProvider>
      <AppProvider>
        <NavigationContainer theme={theme} linking={linking} ref={(ref) => NavigationService.setTopLevelNavigator(ref)}>
          <StackNavigators />
        </NavigationContainer>
      </AppProvider>
    </PaperProvider>
  );
}

export default App;
