import { createAppContainer } from 'react-navigation';
import { createStackNavigator } from 'react-navigation-stack';

import LoadingScene from './LoadingScene';
import AuthScene from './AuthScreen';
import Home from './Home';
import Detail from './Detail';

const RootStack = createStackNavigator(
  {
    LoadingScene,
    AuthScene,
    HomeScreen: Home,
    DetailScreen: Detail,
  },
  {
    initialRouteName: 'LoadingScene',
    headerMode: 'none',
  }
);

export default createAppContainer(RootStack);