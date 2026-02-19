
export const COLORS = {
  primary: '#1B5E20', // Forest Green
  secondary: '#263238', // Dark Grey
  accent: '#66BB6A', // Light Green
  danger: '#C62828',
  warning: '#FBC02D'
};

export const TREE_SPECIES = [
  'Teak (Tectona grandis)',
  'Neem (Azadirachta indica)',
  'Banyan (Ficus benghalensis)',
  'Peepal (Ficus religiosa)',
  'Mango (Mangifera indica)',
  'Sandalwood (Santalum album)',
  'Mahogany (Swietenia mahagoni)',
  'Sal (Shorea robusta)',
  'Bamboo (Bambusoideae)'
];

export const DISTRICTS = [
  'Central District',
  'North Forestry Zone',
  'Western Catchment',
  'Eastern Arid Region',
  'Southern Wetlands',
  'Highland Forest Block'
];

export const MOCK_LOGS = [
  { id: '101', location: 'Plot A-12', district: 'North Forestry Zone', species: 'Teak', score: 88, probability: 91, status: 'Approved', officer: 'L. Gupta', date: '2023-10-24' },
  { id: '102', location: 'Section B', district: 'Eastern Arid Region', species: 'Neem', score: 52, probability: 48, status: 'Not Recommended', officer: 'R. Sharma', date: '2023-10-22' },
  { id: '103', location: 'Hillside 4', district: 'Highland Forest Block', species: 'Mango', score: 68, probability: 72, status: 'Moderate Risk', officer: 'A. Khan', date: '2023-10-20' },
  { id: '104', location: 'Delta Plain', district: 'Southern Wetlands', species: 'Bamboo', score: 94, probability: 96, status: 'Approved', officer: 'M. Chen', date: '2023-10-18' },
];

export const IMPACT_DATA = [
  { month: 'Jan', approved: 45, rejected: 12 },
  { month: 'Feb', approved: 52, rejected: 15 },
  { month: 'Mar', approved: 48, rejected: 20 },
  { month: 'Apr', approved: 61, rejected: 8 },
  { month: 'May', approved: 75, rejected: 10 },
  { month: 'Jun', approved: 80, rejected: 5 },
];
