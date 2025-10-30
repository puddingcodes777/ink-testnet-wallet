declare module '@react-native-vector-icons/common' {
  import {ComponentType} from 'react';
  import {TextProps} from 'react-native';

  type IconProps = TextProps & {
    name: string;
    size?: number;
    color?: string;
    style?: any;
  };

  export const MaterialCommunityIcons: ComponentType<IconProps>;
  const common: {MaterialCommunityIcons: ComponentType<IconProps>};
  export default common;
}
