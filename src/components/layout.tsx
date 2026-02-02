import { Box, CssBaseline, Toolbar } from '@mui/material';
import { useEffect, useState } from 'react';

import Navbar from './ui/Navbar';
import Sidebar from './ui/Sidebar';
import { COLORS } from '../constants';

const COLLAPSED_WIDTH = 80;
const EXPANDED_WIDTH = 240;

const AppLayout = ({ children }: { children: React.ReactNode }) => {
  const [collapsed, setCollapsed] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [hoverLock, setHoverLock] = useState(false);

  const isExpanded = !hovered && collapsed;
  const drawerWidth = isExpanded ? COLLAPSED_WIDTH : EXPANDED_WIDTH;

  // Responsive auto collapse
  useEffect(() => {
    const handleResize = () => {
      setCollapsed(window.innerWidth <= 950);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <Box sx={{ display: 'flex', height: '100vh' }}>
      <CssBaseline />

      {/* Navbar */}
      <Navbar
        collapsed={collapsed}
        onToggle={() => {
          setCollapsed((prev) => !prev);
          setHovered(false);
          setHoverLock(true);
          setTimeout(() => setHoverLock(false), 300);
        }}
      />

      {/* Sidebar */}
      <Sidebar
        width={drawerWidth}
        collapsed={collapsed}
        isExpanded={isExpanded}
        onHoverEnter={() => {
          if (collapsed && !hoverLock) setHovered(true);
        }}
        onHoverLeave={() => {
          if (collapsed) setHovered(false);
        }}
      />

      {/* Main Content */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          //   ml: `${drawerWidth}px`,
          transition: 'margin-left 0.3s ease',
          backgroundColor: [COLORS.backgroundWhite],
          p: 3,
        }}
      >
        <Toolbar />
        {children}
      </Box>
    </Box>
  );
};

export default AppLayout;
