import {
    AccountCircle as AccountCircleIcon,
    Analytics as AnalyticsIcon,
    Apps as AppsIcon,
    Assignment as AssignmentIcon,
    Brightness4 as DarkModeIcon,
    Dashboard as DashboardIcon,
    Description as DescriptionIcon,
    EventNote as EventNoteIcon,
    ExpandLess,
    ExpandMore,
    Help as HelpIcon,
    Inventory as InventoryIcon,
    Kitchen as KitchenIcon,
    Language as LanguageIcon,
    Brightness7 as LightModeIcon,
    Logout as LogoutIcon,
    Mail as MailIcon,
    Menu as MenuIcon,
    Notifications as NotificationsIcon,
    Payment as PaymentIcon,
    People as PeopleIcon,
    Restaurant as RestaurantIcon,
    Search as SearchIcon,
    Security as SecurityIcon,
    Settings as SettingsIcon,
} from '@mui/icons-material';
import {
    AppBar,
    Avatar,
    Badge,
    Box,
    Chip,
    Collapse,
    Divider,
    Drawer,
    IconButton,
    InputBase,
    List,
    ListItem,
    ListItemButton,
    ListItemIcon,
    ListItemText,
    Menu,
    MenuItem,
    Paper,
    Toolbar,
    Tooltip,
    Typography,
    useMediaQuery,
    useTheme
} from '@mui/material';
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

interface AppShellProps {
    children: React.ReactNode;
}

const drawerWidth = 280;

const sidebarItems = [
    {
        id: 'dashboard',
        label: 'Dashboard',
        icon: <DashboardIcon />,
        path: '/',
    },
    {
        id: 'events',
        label: 'Events',
        icon: <EventNoteIcon />,
        path: '/events',
        children: [
            { id: 'events-list', label: 'Event Liste', path: '/events' },
            { id: 'events-create', label: 'Event erstellen', path: '/events/create' },
            { id: 'events-calendar', label: 'Kalender', path: '/events/calendar' },
        ]
    },
    {
        id: 'products',
        label: 'Produkte',
        icon: <InventoryIcon />,
        path: '/products',
        children: [
            { id: 'products-list', label: 'Produktliste', path: '/products' },
            { id: 'products-categories', label: 'Kategorien', path: '/products/categories' },
            { id: 'products-inventory', label: 'Inventar', path: '/products/inventory' },
        ]
    },
    {
        id: 'customers',
        label: 'Kunden',
        icon: <PeopleIcon />,
        path: '/customers',
    },
    {
        id: 'catering',
        label: 'Catering',
        icon: <RestaurantIcon />,
        path: '/catering',
        children: [
            { id: 'catering-overview', label: 'Übersicht', path: '/catering' },
            { id: 'catering-new', label: 'Neue Planung', path: '/catering/plans/new' },
        ]
    },
    {
        id: 'ingredients',
        label: 'Zutaten & Rezepte',
        icon: <KitchenIcon />,
        path: '/ingredients',
        children: [
            { id: 'ingredients-list', label: 'Zutaten', path: '/ingredients' },
            { id: 'recipes-list', label: 'Rezepte', path: '/recipes' },
            { id: 'recipes-new', label: 'Neues Rezept', path: '/recipes/new' },
        ]
    },
    {
        id: 'master-data',
        label: 'Stammdaten',
        icon: <SettingsIcon />,
        path: '/master-data',
    },
    {
        id: 'analytics',
        label: 'Analytics',
        icon: <AnalyticsIcon />,
        path: '/analytics',
    },
    {
        id: 'messages',
        label: 'Nachrichten',
        icon: <MailIcon />,
        path: '/messages',
        badge: 4,
    },
];

const bottomSidebarItems = [
    {
        id: 'documentation',
        label: 'Dokumentation',
        icon: <DescriptionIcon />,
        path: '/docs',
    },
    {
        id: 'help',
        label: 'Hilfe',
        icon: <HelpIcon />,
        path: '/help',
    },
    {
        id: 'settings',
        label: 'Einstellungen',
        icon: <SettingsIcon />,
        path: '/settings',
    },
];

export const AppShell: React.FC<AppShellProps> = ({ children }) => {
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('md'));
    const { user, logout } = useAuth();

    const navigate = useNavigate();

    const [mobileOpen, setMobileOpen] = useState(false);
    const [notificationAnchorEl, setNotificationAnchorEl] = useState<null | HTMLElement>(null);
    const [appsAnchorEl, setAppsAnchorEl] = useState<null | HTMLElement>(null);
    const [userAnchorEl, setUserAnchorEl] = useState<null | HTMLElement>(null);
    const [languageAnchorEl, setLanguageAnchorEl] = useState<null | HTMLElement>(null);
    const [expandedItems, setExpandedItems] = useState<{ [key: string]: boolean }>({});
    const [darkMode, setDarkMode] = useState(false);

    const handleDrawerToggle = () => {
        setMobileOpen(!mobileOpen);
    };

    const handleNotificationClick = (event: React.MouseEvent<HTMLElement>) => {
        setNotificationAnchorEl(event.currentTarget);
    };

    const handleAppsClick = (event: React.MouseEvent<HTMLElement>) => {
        setAppsAnchorEl(event.currentTarget);
    };

    const handleUserClick = (event: React.MouseEvent<HTMLElement>) => {
        setUserAnchorEl(event.currentTarget);
    };

    const handleLanguageClick = (event: React.MouseEvent<HTMLElement>) => {
        setLanguageAnchorEl(event.currentTarget);
    };

    const handleMenuClose = () => {
        setNotificationAnchorEl(null);
        setAppsAnchorEl(null);
        setUserAnchorEl(null);
        setLanguageAnchorEl(null);
    };

    const handleNavigate = (path: string) => {
        navigate(path);
    }

    const handleExpandClick = (itemId: string) => {
        setExpandedItems(prev => ({
            ...prev,
            [itemId]: !prev[itemId]
        }));
    };

    const toggleDarkMode = () => {
        setDarkMode(!darkMode);
    };

    const handleLogout = () => {
        logout();
        handleMenuClose();
    };

    const drawer = (
        <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
            {/* Search Bar in Sidebar (Mobile only) */}
            {isMobile && (
                <Box sx={{ p: 2 }}>
                    <Paper
                        component="form"
                        sx={{
                            p: '2px 4px',
                            display: 'flex',
                            alignItems: 'center',
                            backgroundColor: 'grey.100',
                        }}
                    >
                        <SearchIcon sx={{ p: '10px', color: 'grey.500' }} />
                        <InputBase
                            sx={{ ml: 1, flex: 1 }}
                            placeholder="Suchen..."
                            inputProps={{ 'aria-label': 'suchen' }}
                        />
                    </Paper>
                </Box>
            )}

            {/* Main Navigation */}
            <List sx={{ flexGrow: 1, px: 2 }}>
                {sidebarItems.map((item) => (
                    <React.Fragment key={item.id}>
                        <ListItem disablePadding sx={{ mb: 0.5 }}>
                            <ListItemButton
                                onClick={item.children ? () => handleExpandClick(item.id) : () => handleNavigate(item.path)}
                                sx={{
                                    borderRadius: 2,
                                    '&:hover': {
                                        backgroundColor: 'primary.50',
                                    },
                                    '&.Mui-selected': {
                                        backgroundColor: 'primary.100',
                                        '&:hover': {
                                            backgroundColor: 'primary.200',
                                        },
                                    },
                                }}
                            >
                                <ListItemIcon sx={{ color: 'text.secondary', minWidth: 40 }}>
                                    {item.icon}
                                </ListItemIcon>
                                <ListItemText
                                    primary={item.label}
                                    primaryTypographyProps={{
                                        variant: 'body2',
                                        fontWeight: 500,
                                    }}
                                />
                                {item.badge && (
                                    <Chip
                                        label={item.badge}
                                        size="small"
                                        color="primary"
                                        sx={{ ml: 1, height: 20, fontSize: '0.75rem' }}
                                    />
                                )}
                                {item.children && (
                                    expandedItems[item.id] ? <ExpandLess /> : <ExpandMore />
                                )}
                            </ListItemButton>
                        </ListItem>

                        {item.children && (
                            <Collapse in={expandedItems[item.id]} timeout="auto" unmountOnExit>
                                <List component="div" disablePadding>
                                    {item.children.map((childItem) => (
                                        <ListItem key={childItem.id} disablePadding sx={{ pl: 2 }}>
                                            <ListItemButton
                                                component={Link}
                                                to={childItem.path}
                                                sx={{
                                                    borderRadius: 2,
                                                    pl: 6,
                                                    '&:hover': {
                                                        backgroundColor: 'grey.50',
                                                    },
                                                }}
                                            >
                                                <ListItemText
                                                    primary={childItem.label}
                                                    primaryTypographyProps={{
                                                        variant: 'body2',
                                                        fontSize: '0.875rem',
                                                    }}
                                                />
                                            </ListItemButton>
                                        </ListItem>
                                    ))}
                                </List>
                            </Collapse>
                        )}
                    </React.Fragment>
                ))}
            </List>

            <Divider sx={{ mx: 2 }} />

            {/* Bottom Navigation */}
            <List sx={{ px: 2, pb: 2 }}>
                {bottomSidebarItems.map((item) => (
                    <ListItem key={item.id} disablePadding sx={{ mb: 0.5 }}>
                        <ListItemButton
                            sx={{
                                borderRadius: 2,
                                '&:hover': {
                                    backgroundColor: 'grey.50',
                                },
                            }}
                        >
                            <ListItemIcon sx={{ color: 'text.secondary', minWidth: 40 }}>
                                {item.icon}
                            </ListItemIcon>
                            <ListItemText
                                primary={item.label}
                                primaryTypographyProps={{
                                    variant: 'body2',
                                    fontWeight: 500,
                                }}
                            />
                        </ListItemButton>
                    </ListItem>
                ))}
            </List>

            {/* Bottom Controls */}
            <Box sx={{ p: 2, borderTop: 1, borderColor: 'divider' }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Tooltip title="Sprache wechseln">
                        <IconButton onClick={handleLanguageClick} size="small">
                            <LanguageIcon />
                        </IconButton>
                    </Tooltip>
                    <Tooltip title={darkMode ? "Hell-Modus" : "Dunkel-Modus"}>
                        <IconButton onClick={toggleDarkMode} size="small">
                            {darkMode ? <LightModeIcon /> : <DarkModeIcon />}
                        </IconButton>
                    </Tooltip>
                    <Tooltip title="Einstellungen">
                        <IconButton size="small">
                            <SettingsIcon />
                        </IconButton>
                    </Tooltip>
                </Box>
            </Box>
        </Box>
    );

    return (
        <Box sx={{ display: 'flex', minHeight: '100vh' }}>
            {/* Top AppBar */}
            <AppBar
                position="fixed"
                elevation={1}
                sx={{
                    width: { md: `calc(100% - ${drawerWidth}px)` },
                    ml: { md: `${drawerWidth}px` },
                    backgroundColor: 'background.paper',
                    color: 'text.primary',
                    borderBottom: 1,
                    borderColor: 'divider',
                }}
            >
                <Toolbar>
                    {/* Mobile Menu Button */}
                    <IconButton
                        color="inherit"
                        aria-label="menu öffnen"
                        edge="start"
                        onClick={handleDrawerToggle}
                        sx={{ mr: 2, display: { md: 'none' } }}
                    >
                        <MenuIcon />
                    </IconButton>

                    {/* Logo and Brand */}
                    <Box sx={{ display: 'flex', alignItems: 'center', mr: 4 }}>
                        <Box
                            component="img"
                            src="/logo.svg"
                            alt="Evently Logo"
                            sx={{
                                height: 32,
                                mr: 2,
                                // Fallback if logo doesn't exist
                                display: { xs: 'none', sm: 'block' }
                            }}
                            onError={(e) => {
                                e.currentTarget.style.display = 'none';
                            }}
                        />
                        <Typography
                            variant="h6"
                            noWrap
                            component="div"
                            sx={{
                                fontWeight: 600,
                                color: 'primary.main',
                                display: { xs: 'none', sm: 'block' }
                            }}
                        >
                            Evently
                        </Typography>
                    </Box>

                    {/* Search Bar (Desktop only) */}
                    <Paper
                        component="form"
                        sx={{
                            p: '2px 4px',
                            display: { xs: 'none', md: 'flex' },
                            alignItems: 'center',
                            width: 320,
                            backgroundColor: 'grey.50',
                            boxShadow: 'none',
                            border: 1,
                            borderColor: 'grey.300',
                        }}
                    >
                        <SearchIcon sx={{ p: '10px', color: 'grey.500' }} />
                        <InputBase
                            sx={{ ml: 1, flex: 1 }}
                            placeholder="Suchen..."
                            inputProps={{ 'aria-label': 'suchen' }}
                        />
                    </Paper>

                    <Box sx={{ flexGrow: 1 }} />

                    {/* Action Buttons */}
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        {/* Search Icon (Mobile only) */}
                        <IconButton
                            color="inherit"
                            sx={{ display: { xs: 'block', md: 'none' } }}
                        >
                            <SearchIcon />
                        </IconButton>

                        {/* Notifications */}
                        <Tooltip title="Benachrichtigungen">
                            <IconButton color="inherit" onClick={handleNotificationClick}>
                                <Badge badgeContent={3} color="error">
                                    <NotificationsIcon />
                                </Badge>
                            </IconButton>
                        </Tooltip>

                        {/* Apps */}
                        <Tooltip title="Apps">
                            <IconButton color="inherit" onClick={handleAppsClick}>
                                <AppsIcon />
                            </IconButton>
                        </Tooltip>

                        {/* User Menu */}
                        <Tooltip title="Benutzerprofil">
                            <IconButton
                                onClick={handleUserClick}
                                sx={{ p: 0.5 }}
                            >
                                <Avatar
                                    sx={{ width: 32, height: 32 }}
                                    src="/user-avatar.jpg"
                                    alt="User Avatar"
                                >
                                    <AccountCircleIcon />
                                </Avatar>
                            </IconButton>
                        </Tooltip>
                    </Box>
                </Toolbar>
            </AppBar>

            {/* Sidebar */}
            <Box
                component="nav"
                sx={{ width: { md: drawerWidth }, flexShrink: { md: 0 } }}
            >
                <Drawer
                    variant={isMobile ? 'temporary' : 'permanent'}
                    open={isMobile ? mobileOpen : true}
                    onClose={handleDrawerToggle}
                    ModalProps={{
                        keepMounted: true, // Better open performance on mobile.
                    }}
                    sx={{
                        '& .MuiDrawer-paper': {
                            boxSizing: 'border-box',
                            width: drawerWidth,
                            borderRight: 1,
                            borderColor: 'divider',
                            backgroundColor: 'background.paper',
                        },
                    }}
                >
                    <Toolbar />
                    {drawer}
                </Drawer>
            </Box>

            {/* Main Content */}
            <Box
                component="main"
                sx={{
                    flexGrow: 1,
                    p: { xs: 2 },
                    py: { xs: 4 },
                    width: { md: `calc(100% - ${drawerWidth}px)` },
                    mt: { xs: 7 },
                    ml: { xs: 0, lg: 4 },
                    mr: { xs: 0, lg: 4 },
                    backgroundColor: 'grey.50',
                    minHeight: '100vh',
                }}
            >
                {children}
            </Box>

            {/* Menus */}
            {/* Notifications Menu */}
            <Menu
                anchorEl={notificationAnchorEl}
                open={Boolean(notificationAnchorEl)}
                onClose={handleMenuClose}
                sx={{ mt: 1 }}
            >
                <Box sx={{ p: 2, borderBottom: 1, borderColor: 'divider' }}>
                    <Typography variant="h6">Benachrichtigungen</Typography>
                </Box>
                <MenuItem onClick={handleMenuClose}>
                    <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2, width: 300 }}>
                        <Avatar sx={{ width: 40, height: 40 }}>B</Avatar>
                        <Box>
                            <Typography variant="body2">
                                <strong>Bonnie Green</strong>: "Hey, wie läuft die Vorbereitung?"
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                                vor wenigen Minuten
                            </Typography>
                        </Box>
                    </Box>
                </MenuItem>
                <MenuItem onClick={handleMenuClose}>
                    <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2, width: 300 }}>
                        <Avatar sx={{ width: 40, height: 40 }}>J</Avatar>
                        <Box>
                            <Typography variant="body2">
                                <strong>Jese Leos</strong> und 5 andere folgen dir jetzt.
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                                vor 10 Minuten
                            </Typography>
                        </Box>
                    </Box>
                </MenuItem>
                <Divider />
                <MenuItem onClick={handleMenuClose}>
                    <Typography variant="body2" color="primary">
                        Alle ansehen
                    </Typography>
                </MenuItem>
            </Menu>

            {/* Apps Menu */}
            <Menu
                anchorEl={appsAnchorEl}
                open={Boolean(appsAnchorEl)}
                onClose={handleMenuClose}
                sx={{ mt: 1 }}
            >
                <Box sx={{ p: 2, borderBottom: 1, borderColor: 'divider' }}>
                    <Typography variant="h6">Apps</Typography>
                </Box>
                <Box sx={{ p: 2, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 1 }}>
                    {[
                        { name: 'Verkäufe', icon: <AssignmentIcon /> },
                        { name: 'Benutzer', icon: <PeopleIcon /> },
                        { name: 'Nachrichten', icon: <MailIcon /> },
                        { name: 'Profil', icon: <AccountCircleIcon /> },
                        { name: 'Einstellungen', icon: <SettingsIcon /> },
                        { name: 'Abrechnung', icon: <PaymentIcon /> },
                    ].map((app) => (
                        <Box
                            key={app.name}
                            sx={{
                                p: 2,
                                textAlign: 'center',
                                borderRadius: 1,
                                cursor: 'pointer',
                                '&:hover': { backgroundColor: 'grey.100' },
                            }}
                        >
                            {app.icon}
                            <Typography variant="caption" display="block" sx={{ mt: 1 }}>
                                {app.name}
                            </Typography>
                        </Box>
                    ))}
                </Box>
            </Menu>

            {/* User Menu */}
            <Menu
                anchorEl={userAnchorEl}
                open={Boolean(userAnchorEl)}
                onClose={handleMenuClose}
                sx={{ mt: 1 }}
            >
                <Box sx={{ p: 2, borderBottom: 1, borderColor: 'divider' }}>
                    <Typography variant="subtitle1" fontWeight={600}>
                        {user?.name || 'Benutzer'}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                        {user?.email || 'user@example.com'}
                    </Typography>
                </Box>
                <MenuItem onClick={handleMenuClose}>
                    <ListItemIcon><AccountCircleIcon /></ListItemIcon>
                    Mein Profil
                </MenuItem>
                <MenuItem onClick={handleMenuClose}>
                    <ListItemIcon><SettingsIcon /></ListItemIcon>
                    Kontoeinstellungen
                </MenuItem>
                <Divider />
                <MenuItem onClick={handleMenuClose}>
                    <ListItemIcon><SecurityIcon /></ListItemIcon>
                    Sicherheit
                </MenuItem>
                <Divider />
                <MenuItem onClick={handleLogout}>
                    <ListItemIcon><LogoutIcon /></ListItemIcon>
                    Abmelden
                </MenuItem>
            </Menu>

            {/* Language Menu */}
            <Menu
                anchorEl={languageAnchorEl}
                open={Boolean(languageAnchorEl)}
                onClose={handleMenuClose}
                sx={{ mt: 1 }}
            >
                <MenuItem onClick={handleMenuClose}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                        🇩🇪 Deutsch
                    </Box>
                </MenuItem>
                <MenuItem onClick={handleMenuClose}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                        🇺🇸 English (US)
                    </Box>
                </MenuItem>
                <MenuItem onClick={handleMenuClose}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                        🇮🇹 Italiano
                    </Box>
                </MenuItem>
            </Menu>
        </Box>
    );
};
