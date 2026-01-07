// ===== AUTH MODELS =====
import {
  User,
  Role,
  UserRole,
  RefreshToken,
  PasswordResetToken,
  EmailVerificationToken,
} from '../modules/auth/models';

// ===== GEOGRAPHY =====
import { City } from '../modules/geography/city/city.model';
import { Area } from '../modules/geography/area/area.model';
import { GeoPoint } from '../modules/geography/geopoint/geopoint.model';

// ===== GARBAGE =====
import { GarbageLocation } from '../modules/garbage-location/garbage-location.model';
import { GarbageStatusHistory } from '../modules/garbage-location/garbage-status-history.model';

// ===== FIELD OPERATIONS =====
import { FieldOperation } from '../modules/field-operation/field-operation.model';
import { FieldOperationLocation } from '../modules/field-operation/field-operation-location.model';

// ===== CLASSIFICATION =====
import { GarbageCategory } from '../modules/garbage-classification/garbage-category.model';
import { CollectedGarbage } from '../modules/garbage-classification/collected-garbage.model';

// ===== REPORTS =====
import { AreaGarbageReport } from '../modules/reports/area-garbage-report.model';

export const models = [
  User,
  Role,
  UserRole,
  RefreshToken,
  PasswordResetToken,
  EmailVerificationToken,

  City,
  Area,
  GeoPoint,

  GarbageLocation,
  GarbageStatusHistory,

  FieldOperation,
  FieldOperationLocation,

  GarbageCategory,
  CollectedGarbage,

  AreaGarbageReport,
];
