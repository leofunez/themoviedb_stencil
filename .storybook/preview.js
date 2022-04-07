import { defineCustomElements } from "../dist/esm/loader"
defineCustomElements()

export const parameters = {
    actions: { argTypesRegex: "^on[A-Z].*" },
    controls: {
        matchers: {
            color: /(background|color)$/i,
            date: /Date$/,
        },
    },
    backgrounds: {
        default: "Darkest",
        values: [
            {
                name: "Dark",
                value: "#01043B",
            },
            {
                name: "Darker",
                value: "#03041C",
            },
            {
                name: "Darkest",
                value: "#010215",
            },
        ],
    },
}