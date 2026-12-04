import { LOGO_DATA_URI } from '@/lib/logo-data';

export default function Logo({
    size = 28,
    className = '',
    alt = 'consolex1',
}: {
    size?: number;
    className?: string;
    alt?: string;
}) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={LOGO_DATA_URI} alt={alt} width={size} height={size} decoding="async" className={className} />;
}