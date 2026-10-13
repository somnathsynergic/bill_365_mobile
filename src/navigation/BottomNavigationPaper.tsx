import { createMaterialBottomTabNavigator } from "react-native-paper/react-navigation"
import MaterialCommunityIcons from "react-native-vector-icons/MaterialCommunityIcons"
import { usePaperColorScheme } from "../theme/theme"
import SettingsNavigation from "./SettingsNavigation"
import HomeNavigation from "./HomeNavigation"
import ReportsNavigation from "./ReportsNavigation"
import MoreNavigation from "./MoreNavigation"
import CalculateNavigation from "./CalculateModeNavigation"
import useCurrentRouteName from "../hooks/useCurrentRoute"
import { loginStorage } from "../storage/appStorage"
import { LoginDataMessage } from "../models/api_types"
import { getMessaging, onMessage, requestPermission } from '@react-native-firebase/messaging';
import messaging from '@react-native-firebase/messaging';
import { useEffect } from "react"
import { SCREEN_WIDTH } from "react-native-normalize"
import { useColorScheme } from "react-native"
const Tab = createMaterialBottomTabNavigator()

function BottomNavigationPaper() {
  const theme = usePaperColorScheme()
  const currentRoute = useCurrentRouteName()
  const loginStore = JSON.parse(loginStorage.getString("login-data")) as LoginDataMessage
  const colorScheme = useColorScheme()
  console.log("CURRNT ROUTE: ", currentRoute)

  const shouldHideTabBar = ["BottomNavigationPaper", "Home", "HomeScreen", "More", "MoreScreen", "Reports", "ReportsScreen", "Settings", "SettingsScreen", "CalculateMode", "CalculateModeScreen"].includes(currentRoute)
 useEffect(() => {
  // const unsubscribe = messaging().onMessage(async remoteMessage => {
  //   console.log('A new FCM message arrived!', JSON.stringify(remoteMessage));
  //   });
  //   return unsubscribe;
  console.log("Setting up FCM listener in BottomNavigationPaper",messaging());
  messaging().onMessage((remoteMessage) => {
    console.log('FCM Message Data in BottomNavigationPaper:', JSON.stringify(remoteMessage));
  });
  }, [currentRoute]);
  return (
    <Tab.Navigator
      theme={theme}
      initialRouteName="Home"
      // activeColor={theme.colors.primary}
      activeColor={colorScheme === "dark" ? "white" : "#008181"}
      inactiveColor={colorScheme === "dark" ? "white" :theme.colors.onSurface}
      barStyle={{
        // backgroundColor: theme.colors.surface,
        backgroundColor: colorScheme === "dark" ? "#2e2929ff" : theme.colors.surface,
        // borderTopWidth: 0.4,
        borderColor: theme.colors.secondaryContainer,
        // borderColor: '#008181',
        display: shouldHideTabBar ? "flex" : "none",
        shadowColor: '#000',
        shadowOffset: { width: 1, height: 1 },
        shadowOpacity:  0.4,
        shadowRadius: 3,
        elevation: 5,
        // width:SCREEN_WIDTH/1.1,
        // marginHorizontal:20,
        // marginBottom:5,
        borderRadius:100

      }}
      shifting
      compact
    >
      <Tab.Screen
        name="Home"
        component={HomeNavigation}
        options={{
          tabBarLabel: "Home",
          tabBarIcon: ({ color, focused }) =>
            !focused ? (
              <MaterialCommunityIcons
                name="home-outline"
                color={color}
                size={26}
              />
            ) : (
              <MaterialCommunityIcons name="home" color={color} size={26} />
            ),
        }}
      />

      {
        loginStore?.mode === "N"
          ? <>
            <Tab.Screen
              name="Reports"
              component={ReportsNavigation}
              options={{
                tabBarLabel: "Reports",
                tabBarIcon: ({ color, focused }) =>
                  !focused ? (
                    <MaterialCommunityIcons name="chart-bar-stacked" color={color} size={26} />
                  ) : (
                    <MaterialCommunityIcons
                      name="chart-bar"
                      color={color}
                      size={26}
                    />
                  ),
              }}
            />
            <Tab.Screen
              name="More"
              component={MoreNavigation}
              options={{
                tabBarLabel: "More",
                tabBarIcon: ({ color, focused }) =>
                  !focused ? (
                    <MaterialCommunityIcons name="menu" color={color} size={26} />
                  ) : (
                    <MaterialCommunityIcons
                      name="menu-open"
                      color={color}
                      size={26}
                    />
                  ),
              }}
            />
            <Tab.Screen
              name="Settings"
              component={SettingsNavigation}
              options={{
                tabBarLabel: "Settings",
                tabBarIcon: ({ color, focused }) =>
                  !focused ? (
                    <MaterialCommunityIcons
                      name="cog-outline"
                      color={color}
                      size={26}
                    />
                  ) : (
                    <MaterialCommunityIcons name="cog" color={color} size={26} />
                  ),
              }}
            />
          </>
          : <Tab.Screen
            name="CalculateMode"
            component={CalculateNavigation}
            options={{
              tabBarLabel: "Calculate Mode",
              tabBarIcon: ({ color, focused }) =>
                !focused ? (
                  <MaterialCommunityIcons
                    name="calculator-variant-outline"
                    color={color}
                    size={26}
                  />
                ) : (
                  <MaterialCommunityIcons name="calculator-variant" color={color} size={26} />
                ),
            }}
          />
      }


    </Tab.Navigator>
  )
}

export default BottomNavigationPaper
