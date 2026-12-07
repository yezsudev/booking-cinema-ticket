import { SvgXml } from 'react-native-svg';
import { icons, type IconName } from '../theme/icons';

type Props = { name: IconName; size?: number; color?: string };

/** Renders a Figma-exported icon; `color` replaces the exported stroke/fill colour. */
export function Icon({ name, size, color }: Props) {
  let xml: string = icons[name];
  if (color) xml = xml.replace(/(stroke|fill)="#[0-9A-Fa-f]{6}"/g, `$1="${color}"`);
  return <SvgXml xml={xml} width={size} height={size} testID={`icon-${name}`} />;
}
