import {Slot, SplashScreen, Stack, useRouter} from "expo-router";
import "./global.css"
import {useFonts} from "expo-font";
import {useEffect} from "react";
import * as Sentry from '@sentry/react-native';
import useAuthStore from "@/store/auth.store";

Sentry.init({
    dsn: 'https://f55e31416caf19e705666f07b7ab6afa@o4510561066614784.ingest.us.sentry.io/4510561093156864',

    // Adds more context data to events (IP address, cookies, user, etc.)
    // For more information, visit: https://docs.sentry.io/platforms/react-native/data-management/data-collected/
    sendDefaultPii: true,

    // Enable Logs
    enableLogs: true,

    // Configure Session Replay
    replaysSessionSampleRate: 0.1,
    replaysOnErrorSampleRate: 1,
    integrations: [Sentry.mobileReplayIntegration(), Sentry.feedbackIntegration()],

    // uncomment the line below to enable Spotlight (https://spotlightjs.com)
    // spotlight: __DEV__,
});


export default Sentry.wrap(function RootLayout() {
    const {user, isLoading, fetchAuthenticatedUser} = useAuthStore();

    const [fontsLoaded, error] = useFonts({
        quicksandRegular: require("../assets/fonts/Quicksand-Regular.ttf"),
        quicksandBold: require("../assets/fonts/Quicksand-Bold.ttf"),
        quicksandSemiBold: require("../assets/fonts/Quicksand-SemiBold.ttf"),
        quicksandLight: require("../assets/fonts/Quicksand-Light.ttf"),
        quicksandMedium: require("../assets/fonts/Quicksand-Medium.ttf"),
    })

    useEffect(() => {
            if (error) throw error;
            if (fontsLoaded) SplashScreen.hideAsync()
        },
        [fontsLoaded, error]
    )
    const router = useRouter()
    useEffect(() => {
        fetchAuthenticatedUser();
    }, []);

    if (!fontsLoaded || isLoading) {
        return null;
    }

    return <Stack screenOptions={{headerShown: false}}/>;
});