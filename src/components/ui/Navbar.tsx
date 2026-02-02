import { AppBar, Toolbar, Typography, IconButton } from '@mui/material';
import { Menu } from '@mui/icons-material';

interface NavbarProps {
  collapsed: boolean;
  onToggle: () => void;
}

const Navbar = ({ collapsed, onToggle }: NavbarProps) => {
  return (
    <AppBar
      position="fixed"
      elevation={0}
      sx={{
        bgcolor: 'white',
        color: 'black',
        borderBottom: '1px solid #e5e7eb',
        zIndex: 1201,
      }}
    >
      <Toolbar>
        <IconButton onClick={onToggle}>
          {collapsed ? <Menu /> : <Menu />}
        </IconButton>

        <Typography variant="h6" fontWeight={600} ml={2}>
          Pragati
        </Typography>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
