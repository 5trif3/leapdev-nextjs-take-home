'use client'

import { createTheme } from "@mui/material/styles";


export const GlobalTheme = createTheme({
    cssVariables: {
        colorSchemeSelector: 'class'
    },
    colorSchemes: {
        light: {
            palette: {
                primary: {
                    main: '#086bf6ff',
                },
                secondary: {
                    main: '#f1f3f693',
                },
                warning: {
                    main: '#d4f323ff',
                },
                success: {
                    main: '#28d66eff',
                },
                info: {
                    main: '#7ad6f8ff',
                },
                error: {
                    main: '#ce2c2cff',
                },
            },
        },
        dark: {
            palette: {
                primary: {
                    main: '#086bf6ff',
                },
                secondary: {
                    main: '#f1f3f693',
                },
                warning: {
                    main: '#d4f323ff',
                },
                success: {
                    main: '#28d66eff',
                },
                info: {
                    main: '#7ad6f8ff',
                },
                error: {
                    main: '#ce2c2cff',
                },
            },
        },
    },
    components: {
        MuiToggleButton: {
            styleOverrides: {
                root: {
                    color: 'GrayText',
                    border: '1px solid gray'
                }
            }
        }
    }
})