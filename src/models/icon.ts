import { SvgProps } from "react-native-svg";

export interface IconsProps extends SvgProps {
  color?: string;
  color2?: string;
  focused?: boolean;
  selected?: boolean;
}
