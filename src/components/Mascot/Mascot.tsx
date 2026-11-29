import MarsMascot from '../../assets/images/mascot/mars/mars-mascot.svg'
import MoonMascot from '../../assets/images/mascot/moon/default-mascot.svg'
import SunMascot from '../../assets/images/mascot/sun/sun-mascot.svg'
import VenusMascot from '../../assets/images/mascot/venus/venus-mascot.svg'

type MascotProps = {
    type?: string | null
    width: number
    height: number
}

export const Mascot = ({ type, width, height }: MascotProps) => {
    const Image =
        type === 'mars'
            ? MarsMascot
            : type === 'venus'
            ? VenusMascot
            : type === 'sun'
            ? SunMascot
            : MoonMascot
    return <Image width={width} height={height} />
}
