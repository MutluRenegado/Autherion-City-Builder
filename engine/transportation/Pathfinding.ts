/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { RoadGraph, RoadNode, roadGraph } from './RoadGraph';

interface PathNode {
  id: string;
  g: number; // Cost from start
  h: number; // Heuristic to end
  f: number; // Total cost (g + h)
  parent?: PathNode;
}

export class Pathfinding {
  public static findPath(startX: number, startY: number, endX: number, endY: number, graph: RoadGraph = roadGraph): RoadNode[] {
    const startNode = graph.getNode(startX, startY);
    const endNode = graph.getNode(endX, endY);
    if (!startNode || !endNode) return [];

    const openSet: Map<string, PathNode> = new Map();
    const closedSet: Set<string> = new Set();

    const startPathNode: PathNode = {
      id: startNode.id,
      g: 0,
      h: Math.hypot(endX - startX, endY - startY),
      f: Math.hypot(endX - startX, endY - startY)
    };

    openSet.set(startNode.id, startPathNode);

    while (openSet.size > 0) {
      // Find lowest F cost node
      let current: PathNode | undefined;
      openSet.forEach(node => {
        if (!current || node.f < current.f) {
          current = node;
        }
      });

      if (!current) break;

      if (current.id === endNode.id) {
        // Reconstruct path
        const path: RoadNode[] = [];
        let temp: PathNode | undefined = current;
        while (temp) {
          const graphNode = graph.getNode(
            parseInt(temp.id.split(',')[0]),
            parseInt(temp.id.split(',')[1])
          );
          if (graphNode) path.unshift(graphNode);
          temp = temp.parent;
        }
        return path;
      }

      openSet.delete(current.id);
      closedSet.add(current.id);

      const currentNodeObj = graph.getNode(
        parseInt(current.id.split(',')[0]),
        parseInt(current.id.split(',')[1])
      );

      if (!currentNodeObj) continue;

      for (const neighborId of currentNodeObj.neighbors) {
        if (closedSet.has(neighborId)) continue;

        const neighborNodeObj = graph.getNode(
          parseInt(neighborId.split(',')[0]),
          parseInt(neighborId.split(',')[1])
        );
        if (!neighborNodeObj) continue;

        const edge = graph.getEdge(current.id, neighborId);
        const edgeCost = edge ? edge.distance * (1 + edge.congestion * 2) : 1;
        const tentativeG = current.g + edgeCost;

        let neighborPathNode = openSet.get(neighborId);
        if (!neighborPathNode) {
          neighborPathNode = {
            id: neighborId,
            g: tentativeG,
            h: Math.hypot(endX - neighborNodeObj.x, endY - neighborNodeObj.y),
            f: 0,
            parent: current
          };
          neighborPathNode.f = neighborPathNode.g + neighborPathNode.h;
          openSet.set(neighborId, neighborPathNode);
        } else if (tentativeG < neighborPathNode.g) {
          neighborPathNode.g = tentativeG;
          neighborPathNode.f = neighborPathNode.g + neighborPathNode.h;
          neighborPathNode.parent = current;
        }
      }
    }

    return []; // No path found
  }
}
