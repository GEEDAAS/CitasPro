import Constants from 'expo-constants';

// Expo detecta automáticamente la IP actual de tu laptop en la red Wi-Fi
const hostUri = Constants.expoConfig?.hostUri;
const MI_IP = hostUri ? hostUri.split(':')[0] : 'localhost';

export const AUTH_URL = `http://${MI_IP}:3000`;
export const BOOKING_URL = `http://${MI_IP}:3001`;