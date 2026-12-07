import {HighlightStyle} from '@codemirror/language'
import {HighlightStyle} from '@codemirror/language'
import {tags} from '@lezer/highlight'
import {Color} from '@motion-canvas/core'

export const latte = {
    Rosewater: "#dc8a78",
    Flamingo: "#dd7878",
    Pink: "#ea76cb",
    Mauve: "#8839ef",
    Red: "#d20f39",
    Maroon: "#e64553",
    Peach: "#fe640b",
    Yellow: "#df8e1d",
    Green: "#40a02b",
    Teal: "#179299",
    Sky: "#04a5e5",
    Sapphire: "#209fb5",
    Blue: "#1e66f5",
    Lavender: "#7287fd",
    Text: "#4c4f69",
    Subtext1: "#5c5f77",
    Subtext0: "#6c6f85",
    Overlay2: "#7c7f93",
    Overlay1: "#8c8fa1",
    Overlay0: "#9ca0b0",
    Surface2: "#acb0be",
    Surface1: "#bcc0cc",
    Surface0: "#ccd0da",
    Base: "#eff1f5",
    Mantle: "#e6e9ef",
    Crust: "#dce0e8",
}

export const mocha = {
    Rosewater: "#f5e0dc",
    Flamingo: "#f2cdcd",
    Pink: "#f5c2e7",
    Mauve: "#cba6f7",
    Red: "#f38ba8",
    Maroon: "#eba0ac",
    Peach: "#fab387",
    Yellow: "#f9e2af",
    Green: "#a6e3a1",
    Teal: "#94e2d5",
    Sky: "#89dceb",
    Sapphire: "#74c7ec",
    Blue: "#89b4fa",
    Lavender: "#b4befe",
    Text: "#cdd6f4",
    Subtext1: "#bac2de",
    Subtext0: "#a6adc8",
    Overlay2: "#9399b2",
    Overlay1: "#7f849c",
    Overlay0: "#6c7086",
    Surface2: "#585b70",
    Surface1: "#45475a",
    Surface0: "#313244",
    Base: "#1e1e2e",
    Mantle: "#181825",
    Crust: "#11111b",
}

export const c = {
    p: 'white',
    pVel: mocha.Teal,
    pSpeed: mocha.Sky,
    pDist: mocha.Sapphire,
    pReach: mocha.Green,

    b: 'white',
    bVel: mocha.Mauve,
    bSpeed: mocha.Pink,
    bDist: mocha.Flamingo,

    t: mocha.Blue,
    dt: mocha.Lavender,

    maxSpeed: mocha.Maroon,
    maxVel: mocha.Red,
}

export const catppuccin = HighlightStyle.define([
    {tag: tags.keyword, color: mocha.Mauve},
    {tag: tags.string, color: mocha.Green},
    {tag: tags.comment, color: mocha.Overlay2},
    {tag: tags.number, color: mocha.Peach},
    {tag: tags.bool, color: mocha.Peach},
    {tag: tags.operator, color: mocha.Sky},
    {tag: tags.bracket, color: mocha.Overlay2},
    {tag: tags.function(tags.variableName), color: mocha.Blue},
    {tag: tags.propertyName, color: mocha.Blue},
    {tag: tags.name, color: mocha.Yellow},
    {tag: tags.variableName, color: mocha.Text},
    {tag: tags.separator, color: mocha.Subtext1},
    {tag: tags.standard(tags.typeName), color: mocha.Maroon},
])

export const catppuccinLight = HighlightStyle.define([
    {tag: tags.keyword, color: latte.Mauve},
    {tag: tags.string, color: latte.Green},
    {tag: tags.comment, color: latte.Overlay2},
    {tag: tags.number, color: latte.Peach},
    {tag: tags.bool, color: latte.Peach},
    {tag: tags.operator, color: latte.Sky},
    {tag: tags.bracket, color: latte.Overlay2},
    {tag: tags.function(tags.variableName), color: latte.Blue},
    {tag: tags.propertyName, color: latte.Blue},
    {tag: tags.name, color: latte.Yellow},
    {tag: tags.variableName, color: latte.Text},
    {tag: tags.definitionOperator, color: latte.Green},
    {tag: tags.standard(tags.typeName), color: latte.Maroon},
])

export const Colors = {
    WHITE: new Color('#ffffff'),
    BLACK: new Color('#000000'),
    MINT_GREEN: new Color('#3cfca2'),
    PINK: new Color('#fc3c96'),
    RED: new Color('#e67d7d'),
    GREEN: new Color('#8af486'),
    BLUE: new Color('#64a3f7'),
    ORANGE: new Color('#ffb563'),
    MAUVE: new Color('#cba6f7'),
    ADEF_GREEN_LIGHT: new Color('#1bc790'),
    ADEF_GREEN_DARK: new Color('#021410'),
    ADEF_RED_LIGHT: new Color('#c83a3b'),
    ADEF_RED_DARK: new Color('#350f0f'),
}
