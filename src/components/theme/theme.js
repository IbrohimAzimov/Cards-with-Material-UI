import { createTheme } from '@mui/material'

const theme = createTheme({
    components: {
        MuiTypography: {
            styleOverrides: {
                root: {
                    fontFamily: 'sans-serif'
                }
            }
        }
    },
    palette: {
        primary: {
            main: "#6209f2d7"
        },
        secondary: {
            main: "#666"
        },
        error: {
            main: "#e61f11d5",
        }
    }

})

export default theme
