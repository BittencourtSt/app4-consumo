import { Alert } from 'react-native';

export default function AlertMessage(title: string, message: string): void {
  Alert.alert(title, message);
}