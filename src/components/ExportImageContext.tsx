import { createContext, useContext } from 'react';
import type { ExportAssetBundle } from '../utils/exportAssets';

const ExportImageContext = createContext<ExportAssetBundle | null>(null);

export const ExportImageProvider = ExportImageContext.Provider;

export function useExportImages(): ExportAssetBundle | null {
  return useContext(ExportImageContext);
}
