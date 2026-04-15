import {HighlightStyle} from '@codemirror/language'
import {tags} from '@lezer/highlight'
import {Color} from '@motion-canvas/core'

export const catppuccin = HighlightStyle.define([
    // light (incomplete)
    // {tag: tags.keyword, color: '#f38ba8'},
    // {tag: tags.function(tags.variableName), color: '#89b4fa'},
    // {tag: tags.number, color: '#fe640b'},
    // {tag: tags.string, color: '#a6e3a1'},
    // {tag: tags.operator, color: '#04a5e5'},
    // {tag: tags.paren, color: '#5c5f77'},
    // {tag: tags.variableName, color: '#4c4f69'},

    // dark
    {tag: tags.keyword, color: '#f38ba8'},
    {tag: tags.function(tags.variableName), color: '#89b4fa'},
    {tag: tags.number, color: '#fab387'},
    {tag: tags.string, color: '#a6e3a1'},
    {tag: tags.operator, color: '#89dceb'},
    {tag: tags.name, color: '#b4befe'},
    {tag: tags.variableName, color: '#cdd6f4'},
])

export const Colors = {
    WHITE: new Color('#ffffff'),
    BLACK: new Color('#000000'),
    MINT_GREEN: new Color('#3cfca2'),
    PINK: new Color('#fc3c96'),
    RED: new Color('#ff6c6c'),
    GREEN: new Color('#5ff359'),
    BLUE: new Color('#64a3f7'),
    ORANGE: new Color('#ffb563'),
    MAUVE: new Color('#cba6f7')
}
