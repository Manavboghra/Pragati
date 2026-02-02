import {
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Toolbar,
  Divider,
} from '@mui/material';
import { DashboardOutlined, GroupOutlined } from '@mui/icons-material';
import { NavLink } from 'react-router-dom';

interface SidebarProps {
  width: number;
  collapsed: boolean;
  isExpanded: boolean;
  onHoverEnter: () => void;
  onHoverLeave: () => void;
}

const menuItems = [
  { label: 'Projects', icon: <GroupOutlined />, path: '/' },
  { label: 'Team', icon: <GroupOutlined />, path: '/team' },
  { label: 'Dashboard', icon: <DashboardOutlined />, path: '/Dashboard' },
];

const Sidebar = ({
  width,
  isExpanded,
  onHoverEnter,
  onHoverLeave,
}: SidebarProps) => {
  return (
    <Drawer
      variant="permanent"
      onMouseEnter={onHoverEnter}
      onMouseLeave={onHoverLeave}
      sx={{
        width,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width,
          overflowX: 'hidden',
          transition: 'width 0.3s ease',
          borderRight: '1px solid #e5e7eb',
          paddingX: '16px',
        },
      }}
    >
      <Toolbar />
      <Divider />

      <List>
        {menuItems.map((item) => (
          <ListItem key={item.label} disablePadding>
            <ListItemButton
              component={NavLink}
              to={item.path}
              sx={{
                justifyContent: isExpanded ? 'center' : 'flex-start',
                px: isExpanded ? 1 : 2,
                height: 40,
                py: 2,
                borderRadius: 2,
                color: '#64748B',

                '&.active': {
                  backgroundColor: '#1e3a8a',
                  color: 'white',
                },

                '&.active .MuiListItemIcon-root': {
                  color: 'white',
                },

                '&:hover': {
                  backgroundColor: 'gray-100',
                },
              }}
            >
              <ListItemIcon
                sx={{
                  minWidth: 0,
                  mr: isExpanded ? 0 : 2,
                  color: 'inherit',
                }}
              >
                {item.icon}
              </ListItemIcon>

              {!isExpanded && <ListItemText primary={item.label} />}
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Drawer>
  );
};

export default Sidebar;
