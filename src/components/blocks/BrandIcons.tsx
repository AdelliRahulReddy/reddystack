import LineIcon from './LineIcon';

/* Brand glyphs for the apps customers use (Phosphor logos). Decorative: always aria-hidden. */
type Props = { className?: string };

export const WhatsAppGlyph = ({ className }: Props) => <LineIcon name="whatsapp" className={className} />;
export const InstagramGlyph = ({ className }: Props) => <LineIcon name="instagram" className={className} />;
export const FacebookGlyph = ({ className }: Props) => <LineIcon name="facebook" className={className} />;
export const GoogleGlyph = ({ className }: Props) => <LineIcon name="google" className={className} />;
