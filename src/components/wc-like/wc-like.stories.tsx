export default {
    title: "Atom/Like"
}

// Constants
import { COLORS } from "../../constants/colors.constant"

export const Default = ({
    fillColor,
    strokeColor,
    strokeWidth,
    isActive,
    isAbsolute
}) => {
    return `<wc-like 
                fill-color='${fillColor}' 
                stroke-color='${strokeColor}' 
                stroke-width='${strokeWidth}' 
                is-active='${isActive}' 
                size='${30}' 
                is-absolute='${isAbsolute}'
            ></wc-like>`
}

Default.args = {
    fillColor: COLORS.RED,
    strokeColor: COLORS.DARKEST,
    strokeWidth: 2,
    isActive: true,
    isAbsolute: false
}