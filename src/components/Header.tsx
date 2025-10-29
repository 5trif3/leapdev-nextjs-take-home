import { useColorScheme } from "@mui/material/styles";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import Typography from "@mui/material/Typography";
import ToggleButton from "@mui/material/ToggleButton";
import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';
import SettingsBrightnessIcon from '@mui/icons-material/SettingsBrightness';
import { useBooksContext } from "@/hooks/useBooksContextProvider";
import Stack from "@mui/material/Stack";

const buttons = [
    <ToggleButton value="light" key="light">
      <LightModeIcon />
    </ToggleButton>,
    <ToggleButton value="system" key="system">
      <SettingsBrightnessIcon />
    </ToggleButton>,
    <ToggleButton value="dark" key="dark">
      <DarkModeIcon />
    </ToggleButton>,
]

const Header = () => {
    const { mode, setMode } = useColorScheme()
    const { handleOpenAddBookModal } = useBooksContext()

    const handleToggleTheme = (event: React.MouseEvent, value: any) => {
        event.preventDefault()
        setMode(value as 'system' | 'dark' | 'light')
    }
    // <Box display='flex' alignItems='center' justifyContent='space-between' mb={8}>
    //     </Box>
    return (
        <Stack direction={{ xs: "column", sm: "row"}} mb={8} alignItems='center' justifyContent='space-between' spacing={4} >
            <Typography variant="h1" fontWeight='bold'>Book Gallery</Typography>
            <ToggleButtonGroup 
                color="primary"
                value={mode}
                onChange={handleToggleTheme}
                exclusive
                aria-label="dark-mode"
            >
                {buttons}
            </ToggleButtonGroup>
            <Button
                variant="contained"
                color="primary"
                sx={{ px: 6, py: 2, }}
                onClick={handleOpenAddBookModal}
            >
                Add New Book
            </Button>
        </Stack>
    )
}

export default Header