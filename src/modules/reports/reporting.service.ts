import { Area } from '../geography/area/area.model';
import { GarbageLocation } from '../garbage-location/garbage-location.model';

export class ReportingService {
  static async generateAreaReports() {
    const areas = await Area.findAll();

    const reports = [];

    for (const area of areas) {
      const locations = await GarbageLocation.findAll({
        where: { areaId: area.id },
      });

      const collected = locations.filter((l) => l.status === 'COLLECTED').length;

      reports.push({
        areaId: area.id,
        areaName: area.name,
        totalLocations: locations.length,
        collected,
        uncollected: locations.length - collected,
      });
    }

    return reports;
  }

  static async operationalSummary() {
    const total = await GarbageLocation.count();
    const collected = await GarbageLocation.count({
      where: { status: 'COLLECTED' },
    });

    return {
      totalLocations: total,
      collected,
      uncollected: total - collected,
      collectionRate: total ? ((collected / total) * 100).toFixed(2) + '%' : '0%',
    };
  }
}
