// pages/dashboard/DashboardTheme.tsx
import React, { useState, useCallback } from 'react';
import DashboardLayout from '../../components/dashboard/DashboardLayout';
import Card from '../../components/Card';
import Button from '../../components/Button';
import Input from '../../components/Input';
import Label from '../../components/Label';
import { useTheme } from '../../context/ThemeContext';
import Alert from '../../components/Alert';
import { SunIcon, MoonIcon } from '@heroicons/react/24/outline';

const DashboardTheme: React.FC = () => {
  const { theme, toggleTheme, primaryColor, setPrimaryColor, resetTheme, applyThemeSettings } = useTheme();
  const [localPrimaryColor, setLocalPrimaryColor] = useState(primaryColor);
  const [localTheme, setLocalTheme] = useState(theme);
  const [showAlert, setShowAlert] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  React.useEffect(() => {
    setLocalPrimaryColor(primaryColor);
    setLocalTheme(theme);
  }, [primaryColor, theme]);

  const handleColorChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setLocalPrimaryColor(e.target.value);
  }, []);

  const handleThemeChange = useCallback((selectedTheme: 'light' | 'dark') => {
    setLocalTheme(selectedTheme);
  }, []);

  const handleSaveSettings = useCallback(() => {
    applyThemeSettings({ primaryColor: localPrimaryColor, theme: localTheme });
    setShowAlert({ type: 'success', message: 'Theme settings saved successfully!' });
  }, [applyThemeSettings, localPrimaryColor, localTheme]);

  const handleReset = useCallback(() => {
    resetTheme();
    setShowAlert({ type: 'success', message: 'Theme reset to default!' });
  }, [resetTheme]);

  return (
    <DashboardLayout>
      <h1 className="text-4xl font-extrabold text-text mb-8">Theme Settings</h1>

      {showAlert && (
        <Alert
          type={showAlert.type}
          message={showAlert.message}
          onClose={() => setShowAlert(null)}
          autoClose={5000}
          className="mb-6"
        />
      )}

      <Card className="p-8 max-w-2xl mx-auto">
        <h2 className="text-2xl font-bold text-text mb-6">Customize Your App's Look</h2>

        <div className="mb-6">
          <Label htmlFor="primary-color-picker">Primary Accent Color</Label>
          <div className="flex items-center gap-4 mt-2">
            <Input
              id="primary-color-picker"
              type="color"
              value={localPrimaryColor}
              onChange={handleColorChange}
              className="w-16 h-10 p-0 border-none cursor-pointer"
              inputClassName="!p-0 !border-none !w-full !h-full"
            />
            <Input
              id="primary-color-text"
              type="text"
              value={localPrimaryColor}
              onChange={handleColorChange}
              className="flex-grow"
              inputClassName="font-mono uppercase"
            />
          </div>
          <p className="text-sm text-text-secondary mt-2">
            This color is used for buttons, highlights, and primary UI elements.
          </p>
        </div>

        <div className="mb-8">
          <Label htmlFor="theme-mode">Theme Mode</Label>
          <div className="flex items-center gap-4 mt-2" id="theme-mode">
            <Button
              variant={localTheme === 'light' ? 'primary' : 'secondary'}
              onClick={() => handleThemeChange('light')}
              className="flex items-center"
            >
              <SunIcon className="h-5 w-5 mr-2" /> Light
            </Button>
            <Button
              variant={localTheme === 'dark' ? 'primary' : 'secondary'}
              onClick={() => handleThemeChange('dark')}
              className="flex items-center"
            >
              <MoonIcon className="h-5 w-5 mr-2" /> Dark
            </Button>
          </div>
          <p className="text-sm text-text-secondary mt-2">
            Switch between light and dark mode for optimal viewing experience.
          </p>
        </div>

        {/* Placeholder for fonts and layout if implemented */}
        <div className="mb-8">
            <h3 className="text-lg font-semibold text-text mb-2">Fonts & Layout (Planned)</h3>
            <p className="text-text-secondary text-sm">
                Advanced customization for fonts and overall layout will be available in future updates.
            </p>
        </div>


        <div className="flex justify-end gap-3 border-t border-secondary pt-6">
          <Button variant="ghost" onClick={handleReset}>
            Reset to Default
          </Button>
          <Button variant="primary" onClick={handleSaveSettings}>
            Save Settings
          </Button>
        </div>
      </Card>
    </DashboardLayout>
  );
};

export default DashboardTheme;