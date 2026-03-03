import * as React from 'react';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Box from '@mui/material/Box';
import { CalculatorForm } from './CalculatorForm';
import { ResultCard } from './ResultCard';
import { CalculatorApp } from './CalculatorApp';

interface TabPanelProps {
    children?: React.ReactNode;
    index: number;
    value: number;
}

function CustomTabPanel(props: TabPanelProps) {
    const { children, value, index, ...other } = props;

    return (
        <div
            role="tabpanel"
            hidden={value !== index}
            id={`simple-tabpanel-${index}`}
            aria-labelledby={`simple-tab-${index}`}
            {...other}
        >
            {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
        </div>
    );
}

function a11yProps(index: number) {
    return {
        id: `simple-tab-${index}`,
        'aria-controls': `simple-tabpanel-${index}`,
    };
}

export default function BasicTabs() {
    const [value, setValue] = React.useState(0);

    const handleChange = (event: React.SyntheticEvent, newValue: number) => {
        setValue(newValue);
    };

    return (
        <Box sx={{ width: '50%' }}>
            <Box sx={{ borderBottom: 1, borderColor: 'transparent' }}>
                <Tabs value={value} onChange={handleChange} aria-label="basic tabs example">
                    <Tab label="Calculator Form" {...a11yProps(0)} />
                    <Tab label="Calculator" {...a11yProps(1)} />
                </Tabs>
            </Box>
            <CustomTabPanel value={value} index={0}>
                <Box flex={{ xs: '1 1 auto', md: '0 0 35%' }} minWidth={{ md: '350px' }}>
                    <Box display="flex" flexDirection="column" gap={3}>
                        <CalculatorForm />
                        <ResultCard />
                    </Box>
                </Box>
            </CustomTabPanel>
            <CustomTabPanel value={value} index={1}>
                <Box flex={{ xs: '1 1 auto', md: '0 0 35%' }} minWidth={{ md: '350px' }}>
                    <Box display="flex" flexDirection="column" gap={3}>
                        <CalculatorApp />
                        <ResultCard />
                    </Box>
                </Box>
            </CustomTabPanel>
        </Box>
    );
}
