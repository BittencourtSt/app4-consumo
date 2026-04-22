import React from 'react';
import { Button } from 'react-native';

interface ButtonCalcularProps {
  title: string;
  onPress: () => void;
}

const ButtonCalcular: React.FC<ButtonCalcularProps> = ({ title, onPress }) => {
  return <Button title={title} onPress={onPress} />;
};

export default ButtonCalcular;