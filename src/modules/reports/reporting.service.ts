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
      const total = locations.length;
      const collectionRate = total > 0 ? ((collected / total) * 100).toFixed(2) + '%' : '0%';

      reports.push({
        areaId: area.id,
        areaName: area.name,
        totalLocations: total,
        collected,
        uncollected: total - collected,
        collectionRate,
        cityName: area.city?.name,
      });
    }

    return reports;
  }

  static async operationalSummary() {
    const total = await GarbageLocation.count();
    const collected = await GarbageLocation.count({
      where: { status: 'COLLECTED' },
    });
    const areasCount = await Area.count();

    return {
      totalLocations: total,
      collected,
      uncollected: total - collected,
      collectionRate: total ? ((collected / total) * 100).toFixed(2) + '%' : '0%',
      areasCovered: areasCount,
      timestamp: new Date().toISOString(), // Add timestamp
    };
  }
}
