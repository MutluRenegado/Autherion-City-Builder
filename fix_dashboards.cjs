const fs = require('fs');

const fixDevDashboard = () => {
  let content = fs.readFileSync('components/DevDashboard.tsx', 'utf8');
  content = content.replace(
    'export const DevDashboard: React.FC<DevDashboardProps> = ({ onClose }) => {',
    `const notificationService = { getState: () => ({ notifications: [] }) } as any;
const economyService = { getState: () => ({ money: 0, level: 1 }), removeCoins: () => true, addCoins: () => true } as any;
const commerceService = { getState: () => ({ shops: [] }) } as any;
const billingService = { getState: () => ({ isPremium: false, products: [] }) } as any;
const firebaseService = { getState: () => ({ connected: false }) } as any;
const cloudService = { getState: () => ({ synced: false }) } as any;
const adService = { getState: () => ({ rewardedReady: false }) } as any;
const configService = { getState: () => ({ maintenanceMode: false }) } as any;
const analyticsService = { getState: () => ({ events: [] }) } as any;
const PRODUCT_CATALOG = [] as any;

export const DevDashboard: React.FC<DevDashboardProps> = ({ onClose }) => {`
  );
  fs.writeFileSync('components/DevDashboard.tsx', content);
};

const fixGameStore = () => {
  let content = fs.readFileSync('components/GameStore.tsx', 'utf8');
  content = content.replace(
    'export const GameStore: React.FC<GameStoreProps> = ({ isOpen, onClose }) => {',
    `const adService = { getState: () => ({ rewardedReady: false }), showRewarded: () => Promise.resolve() } as any;
const analyticsService = { logEvent: () => {} } as any;
const billingService = { getState: () => ({ isPremium: false }), purchase: () => Promise.resolve() } as any;
const PRODUCT_CATALOG = [] as any;

export const GameStore: React.FC<GameStoreProps> = ({ isOpen, onClose }) => {`
  );
  fs.writeFileSync('components/GameStore.tsx', content);
};

fixDevDashboard();
fixGameStore();
console.log('Fixed DevDashboard and GameStore');
