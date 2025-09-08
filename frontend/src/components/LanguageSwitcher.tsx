import LanguageIcon from '@mui/icons-material/Language';
import { Box, Button, Menu, MenuItem } from '@mui/material';
import React, { useState } from 'react';
import { useLanguage } from '../i18n/useLanguage';

interface LanguageSwitcherProps {
  variant?: 'button' | 'menu';
  size?: 'small' | 'medium' | 'large';
}

const languageNames = {
  de: 'Deutsch',
  en: 'English',
};

export const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({
  variant = 'menu',
  size = 'medium',
}) => {
  const { currentLanguage, availableLanguages, changeLanguage } = useLanguage();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleLanguageChange = (language: string) => {
    changeLanguage(language);
    handleClose();
  };

  if (variant === 'button') {
    return (
      <Box sx={{ display: 'flex', gap: 1 }}>
        {availableLanguages.map(lang => (
          <Button
            key={lang}
            onClick={() => changeLanguage(lang)}
            variant={
              currentLanguage.startsWith(lang) ? 'contained' : 'outlined'
            }
            size={size}
            sx={{ minWidth: 60 }}
          >
            {lang.toUpperCase()}
          </Button>
        ))}
      </Box>
    );
  }

  return (
    <>
      <Button
        aria-controls={open ? 'language-menu' : undefined}
        aria-haspopup='true'
        aria-expanded={open ? 'true' : undefined}
        onClick={handleClick}
        startIcon={<LanguageIcon />}
        size={size}
        sx={{
          textTransform: 'none',
          color: 'inherit',
        }}
      >
        {languageNames[
          currentLanguage.split('-')[0] as keyof typeof languageNames
        ] || currentLanguage.toUpperCase()}
      </Button>
      <Menu
        id='language-menu'
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        slotProps={{ list: { 'aria-labelledby': 'language-button' } }}
      >
        {availableLanguages.map(lang => (
          <MenuItem
            key={lang}
            onClick={() => handleLanguageChange(lang)}
            selected={currentLanguage.startsWith(lang)}
          >
            {languageNames[lang as keyof typeof languageNames] ||
              lang.toUpperCase()}
          </MenuItem>
        ))}
      </Menu>
    </>
  );
};
