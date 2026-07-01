/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface EraConfig {
  id: number;
  name: string;
  description: string;
  theme: string;
  startLevel: number;
  endLevel: number;
}

// Helper to generate 101 Eras.
const generateEras = (): Record<number, EraConfig> => {
  const eras: Record<number, EraConfig> = {};
  
  for (let i = 1; i <= 101; i++) {
    eras[i] = {
      id: i,
      name: `Era ${i}`,
      description: `The ${i}th age of civilization.`,
      theme: 'default',
      startLevel: (i - 1) * 10 + 1,
      endLevel: i * 10
    };
  }
  
  // Custom definitions for early eras
  eras[1].name = "Pioneer Era";
  eras[1].description = "The founding of a new settlement.";
  
  eras[2].name = "Village Era";
  eras[2].description = "A thriving community begins to form.";
  
  eras[3].name = "Town Era";
  eras[3].description = "Commerce and trade start to boom.";
  
  eras[4].name = "City Era";
  eras[4].description = "Industry and urbanization take hold.";
  
  eras[101].name = "Legendary Final Era";
  eras[101].description = "The pinnacle of civilization.";
  eras[101].startLevel = 1001;
  eras[101].endLevel = 1001; // Just one level in the final era

  return eras;
};

export const ERAS: Record<number, EraConfig> = generateEras();
