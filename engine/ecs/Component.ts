/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type EntityID = number;

export interface Component {
  readonly _type: string;
}

export type ComponentClass<T extends Component = Component> = new (...args: any[]) => T;
