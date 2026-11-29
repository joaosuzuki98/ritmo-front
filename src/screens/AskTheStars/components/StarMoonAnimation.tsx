import { memo, useContext } from 'react'
import LottieView from 'lottie-react-native'
import { CurrentMascotContext } from '../../../components/Mascot'

type StarMoonAnimationProps = {
    width: number
}

// Keep text and data updates from reconfiguring the native animation.
export const StarMoonAnimation = memo(({ width }: StarMoonAnimationProps) => {
    const type = useContext(CurrentMascotContext)
    return (
        <LottieView
            autoPlay
            loop
            resizeMode="contain"
            source={
                type === 'mars'
                    ? require('../../../assets/animations/mars/mars-idle.json')
                    : type === 'venus'
                    ? require('../../../assets/animations/venus/venus-idle.json')
                    : type === 'sun'
                    ? require('../../../assets/animations/sun/sun-idle.json')
                    : require('../../../assets/animations/moon/moon-idle.json')
            }
            style={{ height: (width * 120) / 135, width }}
        />
    )
})

StarMoonAnimation.displayName = 'StarMoonAnimation'
