/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// Data-Oriented Design (DOD) Citizen Storage
// Flat typed arrays for maximum cache locality and performance
// Designed to support 100,000+ citizens efficiently

export const MAX_CITIZENS = 100_000;

export class CitizenDataStore {
  // IDs
  public ids: Uint32Array; // Unique internal ID
  
  // Demographics
  public ages: Uint8Array; // 0-255
  public genders: Uint8Array; // 0=Male, 1=Female, etc.
  public education: Uint8Array; // 0-100
  
  // Vital Stats
  public health: Uint8Array; // 0-100
  public happiness: Uint8Array; // 0-100
  public hunger: Uint8Array; // 0-100
  public energy: Uint8Array; // 0-100
  
  // Economy & Employment
  public wealth: Float32Array;
  public homeIds: Int32Array; // ECS Entity ID of home, -1 = homeless
  public workplaceIds: Int32Array; // ECS Entity ID of workplace, -1 = unemployed
  public companyIds: Int32Array; // ID of the company they work for, -1 = none
  public salaries: Float32Array; 

  // Lifecycle
  public isAlive: Uint8Array; // 0=Dead/Empty, 1=Alive
  
  // String data is stored separately since it doesn't fit in TypedArrays natively
  // We use standard arrays for these, accessed by the same index
  public names: string[];

  private activeCount: number = 0;
  private nextFreeIndex: number = 0;

  constructor(maxSize: number = MAX_CITIZENS) {
    this.ids = new Uint32Array(maxSize);
    this.ages = new Uint8Array(maxSize);
    this.genders = new Uint8Array(maxSize);
    this.education = new Uint8Array(maxSize);
    
    this.health = new Uint8Array(maxSize);
    this.happiness = new Uint8Array(maxSize);
    this.hunger = new Uint8Array(maxSize);
    this.energy = new Uint8Array(maxSize);
    
    this.wealth = new Float32Array(maxSize);
    this.homeIds = new Int32Array(maxSize).fill(-1);
    this.workplaceIds = new Int32Array(maxSize).fill(-1);
    this.companyIds = new Int32Array(maxSize).fill(-1);
    this.salaries = new Float32Array(maxSize);
    
    this.isAlive = new Uint8Array(maxSize);
    this.names = new Array(maxSize).fill("");
  }

  public getActiveCount(): number {
    return this.activeCount;
  }

  public spawnCitizen(name: string, age: number, gender: number = 0): number {
    if (this.activeCount >= MAX_CITIZENS) {
      console.warn("Max citizen capacity reached!");
      return -1;
    }

    // Find next free slot
    let idx = this.nextFreeIndex;
    while (this.isAlive[idx] !== 0) {
      idx = (idx + 1) % MAX_CITIZENS;
    }
    
    this.nextFreeIndex = (idx + 1) % MAX_CITIZENS;
    this.activeCount++;

    // Initialize defaults
    this.ids[idx] = idx; // Simple ID mapping for now
    this.names[idx] = name;
    this.ages[idx] = age;
    this.genders[idx] = gender;
    this.education[idx] = 0;
    
    this.health[idx] = 100;
    this.happiness[idx] = 80;
    this.hunger[idx] = 100;
    this.energy[idx] = 100;
    
    this.wealth[idx] = 100;
    this.homeIds[idx] = -1;
    this.workplaceIds[idx] = -1;
    this.companyIds[idx] = -1;
    this.salaries[idx] = 0;
    
    this.isAlive[idx] = 1;

    return idx;
  }

  public killCitizen(idx: number): void {
    if (this.isAlive[idx] === 1) {
      this.isAlive[idx] = 0;
      this.activeCount--;
      this.homeIds[idx] = -1;
      this.workplaceIds[idx] = -1;
      this.names[idx] = "";
    }
  }

  public reset(): void {
    this.activeCount = 0;
    this.nextFreeIndex = 0;
    this.isAlive.fill(0);
    this.homeIds.fill(-1);
    this.workplaceIds.fill(-1);
    this.companyIds.fill(-1);
  }

  public serialize(): any {
    const activeCitizens = [];
    for (let i = 0; i < MAX_CITIZENS; i++) {
      if (this.isAlive[i] === 1) {
        activeCitizens.push({
          i,
          n: this.names[i],
          a: this.ages[i],
          g: this.genders[i],
          e: this.education[i],
          h: this.health[i],
          hp: this.happiness[i],
          hu: this.hunger[i],
          en: this.energy[i],
          w: this.wealth[i],
          hm: this.homeIds[i],
          wp: this.workplaceIds[i],
          c: this.companyIds[i],
          s: this.salaries[i]
        });
      }
    }
    return activeCitizens;
  }

  public deserialize(data: any[]): void {
    this.reset();
    for (const c of data) {
      const idx = c.i;
      this.isAlive[idx] = 1;
      this.ids[idx] = idx;
      this.names[idx] = c.n;
      this.ages[idx] = c.a;
      this.genders[idx] = c.g;
      this.education[idx] = c.e;
      this.health[idx] = c.h;
      this.happiness[idx] = c.hp;
      this.hunger[idx] = c.hu;
      this.energy[idx] = c.en;
      this.wealth[idx] = c.w;
      this.homeIds[idx] = c.hm;
      this.workplaceIds[idx] = c.wp;
      this.companyIds[idx] = c.c;
      this.salaries[idx] = c.s;
      this.activeCount++;
    }
    
    // Recalculate next free
    let idx = 0;
    while (this.isAlive[idx] !== 0 && idx < MAX_CITIZENS) {
      idx++;
    }
    this.nextFreeIndex = idx % MAX_CITIZENS;
  }
}

export const citizenData = new CitizenDataStore();
