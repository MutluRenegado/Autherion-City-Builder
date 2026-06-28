/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface RoadNode {
  id: string; // "x,y"
  x: number;
  y: number;
  neighbors: string[]; // Node IDs connected to this node
}

export interface RoadEdge {
  from: string;
  to: string;
  distance: number;
  congestion: number; // 0.0 (clear) to 1.0 (gridlock)
}

export class RoadGraph {
  private nodes: Map<string, RoadNode> = new Map();
  private edges: Map<string, RoadEdge> = new Map();

  private getNodeKey(x: number, y: number): string {
    return `${x},${y}`;
  }

  public addNode(x: number, y: number): RoadNode {
    const key = this.getNodeKey(x, y);
    if (this.nodes.has(key)) {
      return this.nodes.get(key)!;
    }
    const node: RoadNode = { id: key, x, y, neighbors: [] };
    this.nodes.set(key, node);
    return node;
  }

  public removeNode(x: number, y: number): void {
    const key = this.getNodeKey(x, y);
    const node = this.nodes.get(key);
    if (!node) return;

    // Disconnect neighbors
    node.neighbors.forEach(neighborKey => {
      const neighbor = this.nodes.get(neighborKey);
      if (neighbor) {
        neighbor.neighbors = neighbor.neighbors.filter(id => id !== key);
      }
      this.edges.delete(`${key}->${neighborKey}`);
      this.edges.delete(`${neighborKey}->${key}`);
    });

    this.nodes.delete(key);
  }

  public addEdge(x1: number, y1: number, x2: number, y2: number): void {
    const nodeA = this.addNode(x1, y1);
    const nodeB = this.addNode(x2, y2);

    if (!nodeA.neighbors.includes(nodeB.id)) nodeA.neighbors.push(nodeB.id);
    if (!nodeB.neighbors.includes(nodeA.id)) nodeB.neighbors.push(nodeA.id);

    const dist = Math.hypot(x2 - x1, y2 - y1);
    this.edges.set(`${nodeA.id}->${nodeB.id}`, { from: nodeA.id, to: nodeB.id, distance: dist, congestion: 0 });
    this.edges.set(`${nodeB.id}->${nodeA.id}`, { from: nodeB.id, to: nodeA.id, distance: dist, congestion: 0 });
  }

  public getNode(x: number, y: number): RoadNode | undefined {
    return this.nodes.get(this.getNodeKey(x, y));
  }

  public getAllNodes(): RoadNode[] {
    return Array.from(this.nodes.values());
  }

  public getEdge(fromId: string, toId: string): RoadEdge | undefined {
    return this.edges.get(`${fromId}->${toId}`);
  }
}

export const roadGraph = new RoadGraph();
