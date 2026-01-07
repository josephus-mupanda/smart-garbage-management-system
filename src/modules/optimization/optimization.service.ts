import { GarbageLocation } from '../garbage-location/garbage-location.model';
import { haversineDistance } from '../../utils/geo-distance.util';

export class OptimizationService {
  /**
   * Group garbage locations by administrative area
   */
  static async groupByArea() {
    const locations = await GarbageLocation.findAll({ include: { all: true } });

    const groups: Record<string, GarbageLocation[]> = {};

    for (const loc of locations) {
      if (!groups[loc.areaId]) {
        groups[loc.areaId] = [];
      }
      groups[loc.areaId].push(loc);
    }

    return groups;
  }

  /**
   * Group nearby locations within a distance threshold (km)
   */
  static groupByDistance(locations: GarbageLocation[], thresholdKm = 0.5): GarbageLocation[][] {
    const clusters: GarbageLocation[][] = [];
    const visited = new Set<string>();

    for (const loc of locations) {
      if (visited.has(loc.id)) continue;

      const cluster: GarbageLocation[] = [loc];
      visited.add(loc.id);

      for (const other of locations) {
        if (visited.has(other.id)) continue;

        const distance = haversineDistance(
          loc.coordinates.latitude,
          loc.coordinates.longitude,
          other.coordinates.latitude,
          other.coordinates.longitude,
        );

        if (distance <= thresholdKm) {
          cluster.push(other);
          visited.add(other.id);
        }
      }

      clusters.push(cluster);
    }

    return clusters;
  }

  /**
   * Optimized batches ready for field operations
   */
  static async optimizedBatches(thresholdKm = 0.5) {
    const areaGroups = await this.groupByArea();

    const result: any[] = [];

    for (const areaId of Object.keys(areaGroups)) {
      const clusters = this.groupByDistance(areaGroups[areaId], thresholdKm);

      result.push({
        areaId,
        batches: clusters.map((cluster, index) => ({
          batchNumber: index + 1,
          locations: cluster,
        })),
      });
    }

    return result;
  }
}
