import indexHtmlRaw from './index.html?raw';
import mainTsxRaw from './main.tsx?raw';
import indexCssRaw from './index.css?raw';
import appTsxRaw from './App.tsx?raw';
import shopTypesRaw from './shopTypes.ts?raw';
import productVisualRaw from './ProductVisual.tsx?raw';
import headerRaw from './Header.tsx?raw';
import heroRaw from './Hero.tsx?raw';
import productCardRaw from './ProductCard.tsx?raw';
import productDetailsRaw from './ProductDetailsPage.tsx?raw';
import cartDrawerRaw from './CartDrawer.tsx?raw';
import footerRaw from './Footer.tsx?raw';
import adminPanelRaw from './AdminPanel.tsx?raw';
import zipBuilderRaw from './zipBuilder.ts?raw';
import sourceRegistryRaw from './sourceRegistry.ts?raw';
import packageJsonRaw from './package.json?raw';
import viteConfigRaw from './vite.config.ts?raw';
import tsconfigRaw from './tsconfig.json?raw';
import metadataRaw from './metadata.json?raw';
import {
  CategoryItem,
  DeliverySettings,
  PaymentMethodConfig,
  Product,
} from './shopTypes';

export interface ExportedSourceFile {
  filename: string;
  language: string;
  content: string;
  note?: string;
}

export function generateLiveShopDataTs(
  categories: CategoryItem[],
  products: Product[],
  paymentMethods: PaymentMethodConfig[],
  deliverySettings: DeliverySettings
): string {
  return `import {
  CategoryItem,
  DeliverySettings,
  PaymentMethodConfig,
  Product,
} from './shopTypes';

export const DEFAULT_CATEGORIES: CategoryItem[] = ${JSON.stringify(categories, null, 2)};

export const DEFAULT_PAYMENT_METHODS: PaymentMethodConfig[] = ${JSON.stringify(paymentMethods, null, 2)};

export const DEFAULT_DELIVERY_SETTINGS: DeliverySettings = ${JSON.stringify(deliverySettings, null, 2)};

export const DEFAULT_PRODUCTS: Product[] = ${JSON.stringify(products, null, 2)};
`;
}

export function getFlatExportFiles(
  categories: CategoryItem[],
  products: Product[],
  paymentMethods: PaymentMethodConfig[],
  deliverySettings: DeliverySettings
): ExportedSourceFile[] {
  return [
    {
      filename: 'shopData.ts',
      language: 'typescript',
      note: 'Live-synced with latest Categories, Products, Payment Settings & Delivery Settings',
      content: generateLiveShopDataTs(
        categories,
        products,
        paymentMethods,
        deliverySettings
      ),
    },
    { filename: 'index.html', language: 'html', content: indexHtmlRaw },
    { filename: 'main.tsx', language: 'tsx', content: mainTsxRaw },
    { filename: 'index.css', language: 'css', content: indexCssRaw },
    { filename: 'App.tsx', language: 'tsx', content: appTsxRaw },
    { filename: 'shopTypes.ts', language: 'typescript', content: shopTypesRaw },
    { filename: 'ProductVisual.tsx', language: 'tsx', content: productVisualRaw },
    { filename: 'Header.tsx', language: 'tsx', content: headerRaw },
    { filename: 'Hero.tsx', language: 'tsx', content: heroRaw },
    { filename: 'ProductCard.tsx', language: 'tsx', content: productCardRaw },
    { filename: 'ProductDetailsPage.tsx', language: 'tsx', content: productDetailsRaw },
    { filename: 'CartDrawer.tsx', language: 'tsx', content: cartDrawerRaw },
    { filename: 'Footer.tsx', language: 'tsx', content: footerRaw },
    { filename: 'AdminPanel.tsx', language: 'tsx', content: adminPanelRaw },
    { filename: 'zipBuilder.ts', language: 'typescript', content: zipBuilderRaw },
    { filename: 'sourceRegistry.ts', language: 'typescript', content: sourceRegistryRaw },
    { filename: 'package.json', language: 'json', content: packageJsonRaw },
    { filename: 'vite.config.ts', language: 'typescript', content: viteConfigRaw },
    { filename: 'tsconfig.json', language: 'json', content: tsconfigRaw },
    { filename: 'metadata.json', language: 'json', content: metadataRaw },
  ];
}
