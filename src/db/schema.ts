/**
 * Kontrak data aplikasi untuk Google Sheets.
 *
 * Nama properti tetap memakai camelCase agar seluruh domain aplikasi tidak
 * berubah. Header pada spreadsheet memakai snake_case agar mudah dibaca dan
 * tetap sama dengan nama kolom database lama.
 */

export type UserRole = "owner" | "admin" | "superadmin";
export type UserStatus = "pending" | "active" | "suspended";
export type UmkmStatus =
  | "draft"
  | "pending_review"
  | "needs_revision"
  | "approved"
  | "active"
  | "inactive"
  | "suspended"
  | "rejected"
  | "archived";
export type VerificationStatus = "unverified" | "pending" | "verified" | "rejected";
export type ProductStatus = "draft" | "pending_review" | "active" | "archived";
export type ProductAvailability = "available" | "unavailable" | "preorder";
export type PriceType = "fixed" | "from" | "contact";
export type SubmissionStatus = "draft" | "pending" | "needs_revision" | "approved" | "rejected";

export interface UserRow {
  id: string;
  fullName: string;
  email: string | null;
  phone: string | null;
  passwordHash: string | null;
  role: UserRole;
  status: UserStatus;
  emailVerifiedAt: Date | null;
  phoneVerifiedAt: Date | null;
  lastLoginAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface CategoryRow {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  icon: string | null;
  sortOrder: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface UmkmRow {
  id: string;
  slug: string;
  name: string;
  normalizedName: string;
  primaryCategoryId: string | null;
  summary: string;
  description: string;
  status: UmkmStatus;
  verificationStatus: VerificationStatus;
  featured: boolean;
  addressPublic: boolean;
  phonePublic: boolean;
  publishedAt: Date | null;
  lastVerifiedAt: Date | null;
  coverImage: string | null;
  logoImage: string | null;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date | null;
}

export interface UmkmOwnershipRow {
  id: string;
  umkmId: string;
  userId: string;
  ownershipRole: "owner" | "manager";
  status: "pending" | "active" | "revoked";
  verifiedBy: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface LocationRow {
  id: string;
  umkmId: string;
  label: string | null;
  addressLine: string;
  village: string;
  hamlet: string | null;
  district: string | null;
  latitude: string | null;
  longitude: string | null;
  serviceArea: string | null;
  isPrimary: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface ContactRow {
  id: string;
  umkmId: string;
  type: "whatsapp" | "phone" | "email" | "instagram" | "facebook" | "website";
  value: string;
  isPublic: boolean;
  isVerified: boolean;
  isPrimary: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface BusinessHourRow {
  id: string;
  umkmId: string;
  dayOfWeek: number;
  opensAt: string | null;
  closesAt: string | null;
  isClosed: boolean;
  note: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface ProductRow {
  id: string;
  umkmId: string;
  slug: string;
  name: string;
  description: string;
  priceType: PriceType;
  priceAmount: number | null;
  currency: string;
  availability: ProductAvailability;
  status: ProductStatus;
  featured: boolean;
  imageUrl: string | null;
  publishedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date | null;
}

export interface ProductVariantRow {
  id: string;
  productId: string;
  name: string;
  priceAmount: number | null;
  availability: "available" | "unavailable";
  sortOrder: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface MediaRow {
  id: string;
  ownerType: "umkm" | "product" | "submission" | "document";
  ownerId: string;
  storageKey: string;
  url: string;
  visibility: "public" | "private";
  mimeType: string;
  sizeBytes: number;
  width: number | null;
  height: number | null;
  altText: string | null;
  sortOrder: number;
  status: "pending" | "active" | "rejected";
  createdAt: Date;
}

export interface SubmissionRow {
  id: string;
  umkmId: string | null;
  submittedBy: string;
  type: "create" | "update" | "reactivate";
  payloadSnapshot: string;
  status: SubmissionStatus;
  version: number;
  adminNote: string | null;
  submittedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface ReviewActionRow {
  id: string;
  submissionId: string;
  reviewerId: string;
  action: "approve" | "request_revision" | "reject";
  note: string;
  submissionVersion: number;
  createdAt: Date;
}

export interface AuditLogRow {
  id: string;
  actorUserId: string | null;
  actorRole: string;
  action: string;
  entityType: string;
  entityId: string;
  beforeJson: string | null;
  afterJson: string | null;
  reason: string | null;
  requestId: string | null;
  createdAt: Date;
}

export interface NotificationRow {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: "info" | "success" | "warning" | "error";
  isRead: boolean;
  link: string | null;
  createdAt: Date;
}

export interface TableRowMap {
  users: UserRow;
  categories: CategoryRow;
  umkm: UmkmRow;
  umkmOwnerships: UmkmOwnershipRow;
  locations: LocationRow;
  contacts: ContactRow;
  businessHours: BusinessHourRow;
  products: ProductRow;
  productVariants: ProductVariantRow;
  media: MediaRow;
  submissions: SubmissionRow;
  reviewActions: ReviewActionRow;
  auditLogs: AuditLogRow;
  notifications: NotificationRow;
}

export type TableName = keyof TableRowMap;
export type CellKind = "string" | "number" | "boolean" | "date";

export interface ColumnDefinition<Row> {
  key: Extract<keyof Row, string>;
  header: string;
  kind: CellKind;
  required?: boolean;
  validationValues?: readonly string[];
  numberFormat?: string;
}

export interface TableDefinition<Row> {
  sheetName: string;
  columns: readonly ColumnDefinition<Row>[];
  uniqueBy: readonly (readonly Extract<keyof Row, string>[])[];
}

const col = <Row>(
  key: Extract<keyof Row, string>,
  header: string,
  kind: CellKind,
  options: Omit<ColumnDefinition<Row>, "key" | "header" | "kind"> = {}
): ColumnDefinition<Row> => ({ key, header, kind, ...options });

export const TABLE_DEFINITIONS: { [K in TableName]: TableDefinition<TableRowMap[K]> } = {
  users: {
    sheetName: "USERS",
    uniqueBy: [["id"], ["email"]],
    columns: [
      col<UserRow>("id", "id", "string", { required: true }),
      col<UserRow>("fullName", "full_name", "string", { required: true }),
      col<UserRow>("email", "email", "string"),
      col<UserRow>("phone", "phone", "string"),
      col<UserRow>("passwordHash", "password_hash", "string"),
      col<UserRow>("role", "role", "string", { required: true, validationValues: ["owner", "admin", "superadmin"] }),
      col<UserRow>("status", "status", "string", { required: true, validationValues: ["pending", "active", "suspended"] }),
      col<UserRow>("emailVerifiedAt", "email_verified_at", "date", { numberFormat: "yyyy-mm-dd hh:mm:ss" }),
      col<UserRow>("phoneVerifiedAt", "phone_verified_at", "date", { numberFormat: "yyyy-mm-dd hh:mm:ss" }),
      col<UserRow>("lastLoginAt", "last_login_at", "date", { numberFormat: "yyyy-mm-dd hh:mm:ss" }),
      col<UserRow>("createdAt", "created_at", "date", { required: true, numberFormat: "yyyy-mm-dd hh:mm:ss" }),
      col<UserRow>("updatedAt", "updated_at", "date", { required: true, numberFormat: "yyyy-mm-dd hh:mm:ss" }),
    ],
  },
  categories: {
    sheetName: "CATEGORIES",
    uniqueBy: [["id"], ["slug"]],
    columns: [
      col<CategoryRow>("id", "id", "string", { required: true }),
      col<CategoryRow>("name", "name", "string", { required: true }),
      col<CategoryRow>("slug", "slug", "string", { required: true }),
      col<CategoryRow>("description", "description", "string"),
      col<CategoryRow>("icon", "icon", "string"),
      col<CategoryRow>("sortOrder", "sort_order", "number", { required: true, numberFormat: "0" }),
      col<CategoryRow>("isActive", "is_active", "boolean", { required: true }),
      col<CategoryRow>("createdAt", "created_at", "date", { required: true, numberFormat: "yyyy-mm-dd hh:mm:ss" }),
      col<CategoryRow>("updatedAt", "updated_at", "date", { required: true, numberFormat: "yyyy-mm-dd hh:mm:ss" }),
    ],
  },
  umkm: {
    sheetName: "UMKM",
    uniqueBy: [["id"], ["slug"]],
    columns: [
      col<UmkmRow>("id", "id", "string", { required: true }),
      col<UmkmRow>("slug", "slug", "string", { required: true }),
      col<UmkmRow>("name", "name", "string", { required: true }),
      col<UmkmRow>("normalizedName", "normalized_name", "string", { required: true }),
      col<UmkmRow>("primaryCategoryId", "primary_category_id", "string"),
      col<UmkmRow>("summary", "summary", "string", { required: true }),
      col<UmkmRow>("description", "description", "string", { required: true }),
      col<UmkmRow>("status", "status", "string", {
        required: true,
        validationValues: ["draft", "pending_review", "needs_revision", "approved", "active", "inactive", "suspended", "rejected", "archived"],
      }),
      col<UmkmRow>("verificationStatus", "verification_status", "string", {
        required: true,
        validationValues: ["unverified", "pending", "verified", "rejected"],
      }),
      col<UmkmRow>("featured", "featured", "boolean", { required: true }),
      col<UmkmRow>("addressPublic", "address_public", "boolean", { required: true }),
      col<UmkmRow>("phonePublic", "phone_public", "boolean", { required: true }),
      col<UmkmRow>("publishedAt", "published_at", "date", { numberFormat: "yyyy-mm-dd hh:mm:ss" }),
      col<UmkmRow>("lastVerifiedAt", "last_verified_at", "date", { numberFormat: "yyyy-mm-dd hh:mm:ss" }),
      col<UmkmRow>("coverImage", "cover_image", "string"),
      col<UmkmRow>("logoImage", "logo_image", "string"),
      col<UmkmRow>("createdAt", "created_at", "date", { required: true, numberFormat: "yyyy-mm-dd hh:mm:ss" }),
      col<UmkmRow>("updatedAt", "updated_at", "date", { required: true, numberFormat: "yyyy-mm-dd hh:mm:ss" }),
      col<UmkmRow>("deletedAt", "deleted_at", "date", { numberFormat: "yyyy-mm-dd hh:mm:ss" }),
    ],
  },
  umkmOwnerships: {
    sheetName: "UMKM_OWNERSHIPS",
    uniqueBy: [["id"], ["umkmId", "userId"]],
    columns: [
      col<UmkmOwnershipRow>("id", "id", "string", { required: true }),
      col<UmkmOwnershipRow>("umkmId", "umkm_id", "string", { required: true }),
      col<UmkmOwnershipRow>("userId", "user_id", "string", { required: true }),
      col<UmkmOwnershipRow>("ownershipRole", "ownership_role", "string", { required: true, validationValues: ["owner", "manager"] }),
      col<UmkmOwnershipRow>("status", "status", "string", { required: true, validationValues: ["pending", "active", "revoked"] }),
      col<UmkmOwnershipRow>("verifiedBy", "verified_by", "string"),
      col<UmkmOwnershipRow>("createdAt", "created_at", "date", { required: true, numberFormat: "yyyy-mm-dd hh:mm:ss" }),
      col<UmkmOwnershipRow>("updatedAt", "updated_at", "date", { required: true, numberFormat: "yyyy-mm-dd hh:mm:ss" }),
    ],
  },
  locations: {
    sheetName: "LOCATIONS",
    uniqueBy: [["id"]],
    columns: [
      col<LocationRow>("id", "id", "string", { required: true }),
      col<LocationRow>("umkmId", "umkm_id", "string", { required: true }),
      col<LocationRow>("label", "label", "string"),
      col<LocationRow>("addressLine", "address_line", "string", { required: true }),
      col<LocationRow>("village", "village", "string", { required: true }),
      col<LocationRow>("hamlet", "hamlet", "string"),
      col<LocationRow>("district", "district", "string"),
      col<LocationRow>("latitude", "latitude", "string"),
      col<LocationRow>("longitude", "longitude", "string"),
      col<LocationRow>("serviceArea", "service_area", "string"),
      col<LocationRow>("isPrimary", "is_primary", "boolean", { required: true }),
      col<LocationRow>("createdAt", "created_at", "date", { required: true, numberFormat: "yyyy-mm-dd hh:mm:ss" }),
      col<LocationRow>("updatedAt", "updated_at", "date", { required: true, numberFormat: "yyyy-mm-dd hh:mm:ss" }),
    ],
  },
  contacts: {
    sheetName: "CONTACTS",
    uniqueBy: [["id"]],
    columns: [
      col<ContactRow>("id", "id", "string", { required: true }),
      col<ContactRow>("umkmId", "umkm_id", "string", { required: true }),
      col<ContactRow>("type", "type", "string", { required: true, validationValues: ["whatsapp", "phone", "email", "instagram", "facebook", "website"] }),
      col<ContactRow>("value", "value", "string", { required: true }),
      col<ContactRow>("isPublic", "is_public", "boolean", { required: true }),
      col<ContactRow>("isVerified", "is_verified", "boolean", { required: true }),
      col<ContactRow>("isPrimary", "is_primary", "boolean", { required: true }),
      col<ContactRow>("createdAt", "created_at", "date", { required: true, numberFormat: "yyyy-mm-dd hh:mm:ss" }),
      col<ContactRow>("updatedAt", "updated_at", "date", { required: true, numberFormat: "yyyy-mm-dd hh:mm:ss" }),
    ],
  },
  businessHours: {
    sheetName: "BUSINESS_HOURS",
    uniqueBy: [["id"], ["umkmId", "dayOfWeek"]],
    columns: [
      col<BusinessHourRow>("id", "id", "string", { required: true }),
      col<BusinessHourRow>("umkmId", "umkm_id", "string", { required: true }),
      col<BusinessHourRow>("dayOfWeek", "day_of_week", "number", { required: true, numberFormat: "0" }),
      col<BusinessHourRow>("opensAt", "opens_at", "string"),
      col<BusinessHourRow>("closesAt", "closes_at", "string"),
      col<BusinessHourRow>("isClosed", "is_closed", "boolean", { required: true }),
      col<BusinessHourRow>("note", "note", "string"),
      col<BusinessHourRow>("createdAt", "created_at", "date", { required: true, numberFormat: "yyyy-mm-dd hh:mm:ss" }),
      col<BusinessHourRow>("updatedAt", "updated_at", "date", { required: true, numberFormat: "yyyy-mm-dd hh:mm:ss" }),
    ],
  },
  products: {
    sheetName: "PRODUCTS",
    uniqueBy: [["id"], ["slug"]],
    columns: [
      col<ProductRow>("id", "id", "string", { required: true }),
      col<ProductRow>("umkmId", "umkm_id", "string", { required: true }),
      col<ProductRow>("slug", "slug", "string", { required: true }),
      col<ProductRow>("name", "name", "string", { required: true }),
      col<ProductRow>("description", "description", "string", { required: true }),
      col<ProductRow>("priceType", "price_type", "string", { required: true, validationValues: ["fixed", "from", "contact"] }),
      col<ProductRow>("priceAmount", "price_amount", "number", { numberFormat: "#,##0" }),
      col<ProductRow>("currency", "currency", "string", { required: true }),
      col<ProductRow>("availability", "availability", "string", { required: true, validationValues: ["available", "unavailable", "preorder"] }),
      col<ProductRow>("status", "status", "string", { required: true, validationValues: ["draft", "pending_review", "active", "archived"] }),
      col<ProductRow>("featured", "featured", "boolean", { required: true }),
      col<ProductRow>("imageUrl", "image_url", "string"),
      col<ProductRow>("publishedAt", "published_at", "date", { numberFormat: "yyyy-mm-dd hh:mm:ss" }),
      col<ProductRow>("createdAt", "created_at", "date", { required: true, numberFormat: "yyyy-mm-dd hh:mm:ss" }),
      col<ProductRow>("updatedAt", "updated_at", "date", { required: true, numberFormat: "yyyy-mm-dd hh:mm:ss" }),
      col<ProductRow>("deletedAt", "deleted_at", "date", { numberFormat: "yyyy-mm-dd hh:mm:ss" }),
    ],
  },
  productVariants: {
    sheetName: "PRODUCT_VARIANTS",
    uniqueBy: [["id"]],
    columns: [
      col<ProductVariantRow>("id", "id", "string", { required: true }),
      col<ProductVariantRow>("productId", "product_id", "string", { required: true }),
      col<ProductVariantRow>("name", "name", "string", { required: true }),
      col<ProductVariantRow>("priceAmount", "price_amount", "number", { numberFormat: "#,##0" }),
      col<ProductVariantRow>("availability", "availability", "string", { required: true, validationValues: ["available", "unavailable"] }),
      col<ProductVariantRow>("sortOrder", "sort_order", "number", { required: true, numberFormat: "0" }),
      col<ProductVariantRow>("createdAt", "created_at", "date", { required: true, numberFormat: "yyyy-mm-dd hh:mm:ss" }),
      col<ProductVariantRow>("updatedAt", "updated_at", "date", { required: true, numberFormat: "yyyy-mm-dd hh:mm:ss" }),
    ],
  },
  media: {
    sheetName: "MEDIA",
    uniqueBy: [["id"], ["storageKey"]],
    columns: [
      col<MediaRow>("id", "id", "string", { required: true }),
      col<MediaRow>("ownerType", "owner_type", "string", { required: true, validationValues: ["umkm", "product", "submission", "document"] }),
      col<MediaRow>("ownerId", "owner_id", "string", { required: true }),
      col<MediaRow>("storageKey", "storage_key", "string", { required: true }),
      col<MediaRow>("url", "url", "string", { required: true }),
      col<MediaRow>("visibility", "visibility", "string", { required: true, validationValues: ["public", "private"] }),
      col<MediaRow>("mimeType", "mime_type", "string", { required: true }),
      col<MediaRow>("sizeBytes", "size_bytes", "number", { required: true, numberFormat: "#,##0" }),
      col<MediaRow>("width", "width", "number", { numberFormat: "0" }),
      col<MediaRow>("height", "height", "number", { numberFormat: "0" }),
      col<MediaRow>("altText", "alt_text", "string"),
      col<MediaRow>("sortOrder", "sort_order", "number", { required: true, numberFormat: "0" }),
      col<MediaRow>("status", "status", "string", { required: true, validationValues: ["pending", "active", "rejected"] }),
      col<MediaRow>("createdAt", "created_at", "date", { required: true, numberFormat: "yyyy-mm-dd hh:mm:ss" }),
    ],
  },
  submissions: {
    sheetName: "SUBMISSIONS",
    uniqueBy: [["id"]],
    columns: [
      col<SubmissionRow>("id", "id", "string", { required: true }),
      col<SubmissionRow>("umkmId", "umkm_id", "string"),
      col<SubmissionRow>("submittedBy", "submitted_by", "string", { required: true }),
      col<SubmissionRow>("type", "type", "string", { required: true, validationValues: ["create", "update", "reactivate"] }),
      col<SubmissionRow>("payloadSnapshot", "payload_snapshot", "string", { required: true }),
      col<SubmissionRow>("status", "status", "string", { required: true, validationValues: ["draft", "pending", "needs_revision", "approved", "rejected"] }),
      col<SubmissionRow>("version", "version", "number", { required: true, numberFormat: "0" }),
      col<SubmissionRow>("adminNote", "admin_note", "string"),
      col<SubmissionRow>("submittedAt", "submitted_at", "date", { numberFormat: "yyyy-mm-dd hh:mm:ss" }),
      col<SubmissionRow>("createdAt", "created_at", "date", { required: true, numberFormat: "yyyy-mm-dd hh:mm:ss" }),
      col<SubmissionRow>("updatedAt", "updated_at", "date", { required: true, numberFormat: "yyyy-mm-dd hh:mm:ss" }),
    ],
  },
  reviewActions: {
    sheetName: "REVIEW_ACTIONS",
    uniqueBy: [["id"]],
    columns: [
      col<ReviewActionRow>("id", "id", "string", { required: true }),
      col<ReviewActionRow>("submissionId", "submission_id", "string", { required: true }),
      col<ReviewActionRow>("reviewerId", "reviewer_id", "string", { required: true }),
      col<ReviewActionRow>("action", "action", "string", { required: true, validationValues: ["approve", "request_revision", "reject"] }),
      col<ReviewActionRow>("note", "note", "string", { required: true }),
      col<ReviewActionRow>("submissionVersion", "submission_version", "number", { required: true, numberFormat: "0" }),
      col<ReviewActionRow>("createdAt", "created_at", "date", { required: true, numberFormat: "yyyy-mm-dd hh:mm:ss" }),
    ],
  },
  auditLogs: {
    sheetName: "AUDIT_LOGS",
    uniqueBy: [["id"]],
    columns: [
      col<AuditLogRow>("id", "id", "string", { required: true }),
      col<AuditLogRow>("actorUserId", "actor_user_id", "string"),
      col<AuditLogRow>("actorRole", "actor_role", "string", { required: true }),
      col<AuditLogRow>("action", "action", "string", { required: true }),
      col<AuditLogRow>("entityType", "entity_type", "string", { required: true }),
      col<AuditLogRow>("entityId", "entity_id", "string", { required: true }),
      col<AuditLogRow>("beforeJson", "before_json", "string"),
      col<AuditLogRow>("afterJson", "after_json", "string"),
      col<AuditLogRow>("reason", "reason", "string"),
      col<AuditLogRow>("requestId", "request_id", "string"),
      col<AuditLogRow>("createdAt", "created_at", "date", { required: true, numberFormat: "yyyy-mm-dd hh:mm:ss" }),
    ],
  },
  notifications: {
    sheetName: "NOTIFICATIONS",
    uniqueBy: [["id"]],
    columns: [
      col<NotificationRow>("id", "id", "string", { required: true }),
      col<NotificationRow>("userId", "user_id", "string", { required: true }),
      col<NotificationRow>("title", "title", "string", { required: true }),
      col<NotificationRow>("message", "message", "string", { required: true }),
      col<NotificationRow>("type", "type", "string", { required: true, validationValues: ["info", "success", "warning", "error"] }),
      col<NotificationRow>("isRead", "is_read", "boolean", { required: true }),
      col<NotificationRow>("link", "link", "string"),
      col<NotificationRow>("createdAt", "created_at", "date", { required: true, numberFormat: "yyyy-mm-dd hh:mm:ss" }),
    ],
  },
};

export const TABLE_NAMES = Object.keys(TABLE_DEFINITIONS) as TableName[];

const defaultFactories: { [K in TableName]: () => Partial<TableRowMap[K]> } = {
  users: () => ({ role: "owner", status: "active", createdAt: new Date(), updatedAt: new Date() }),
  categories: () => ({ sortOrder: 0, isActive: true, createdAt: new Date(), updatedAt: new Date() }),
  umkm: () => ({
    status: "draft",
    verificationStatus: "unverified",
    featured: false,
    addressPublic: true,
    phonePublic: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  }),
  umkmOwnerships: () => ({ ownershipRole: "owner", status: "active", createdAt: new Date(), updatedAt: new Date() }),
  locations: () => ({ label: "Lokasi Utama", village: "Desa Temon Wetan", district: "Kapanewon Temon", isPrimary: true, createdAt: new Date(), updatedAt: new Date() }),
  contacts: () => ({ isPublic: true, isVerified: false, isPrimary: true, createdAt: new Date(), updatedAt: new Date() }),
  businessHours: () => ({ isClosed: false, createdAt: new Date(), updatedAt: new Date() }),
  products: () => ({
    priceType: "fixed",
    currency: "IDR",
    availability: "available",
    status: "active",
    featured: false,
    createdAt: new Date(),
    updatedAt: new Date(),
  }),
  productVariants: () => ({ availability: "available", sortOrder: 0, createdAt: new Date(), updatedAt: new Date() }),
  media: () => ({ visibility: "public", sortOrder: 0, status: "active", createdAt: new Date() }),
  submissions: () => ({ type: "create", status: "pending", version: 1, createdAt: new Date(), updatedAt: new Date() }),
  reviewActions: () => ({ createdAt: new Date() }),
  auditLogs: () => ({ createdAt: new Date() }),
  notifications: () => ({ type: "info", isRead: false, createdAt: new Date() }),
};

const EXCEL_EPOCH_MS = Date.UTC(1899, 11, 30);

export function dateToSheetSerial(value: Date): number {
  return (value.getTime() - EXCEL_EPOCH_MS) / 86_400_000;
}

export function sheetSerialToDate(value: number): Date {
  return new Date(EXCEL_EPOCH_MS + value * 86_400_000);
}

function isBlank(value: unknown): boolean {
  return value === undefined || value === null || value === "";
}

function coerceCell(kind: CellKind, value: unknown): unknown {
  if (isBlank(value)) return null;
  if (kind === "string") return String(value);
  if (kind === "number") {
    const number = typeof value === "number" ? value : Number(value);
    if (!Number.isFinite(number)) throw new Error(`Nilai angka tidak valid: ${String(value)}`);
    return number;
  }
  if (kind === "boolean") {
    if (typeof value === "boolean") return value;
    if (typeof value === "number") return value !== 0;
    const normalized = String(value).trim().toLowerCase();
    if (["true", "1", "ya", "yes"].includes(normalized)) return true;
    if (["false", "0", "tidak", "no"].includes(normalized)) return false;
    throw new Error(`Nilai boolean tidak valid: ${String(value)}`);
  }
  if (value instanceof Date) return value;
  if (typeof value === "number") return sheetSerialToDate(value);
  const parsed = new Date(String(value));
  if (Number.isNaN(parsed.getTime())) throw new Error(`Nilai tanggal tidak valid: ${String(value)}`);
  return parsed;
}

export function prepareNewRow<K extends TableName>(
  table: K,
  input: Partial<TableRowMap[K]>
): TableRowMap[K] {
  const definition = TABLE_DEFINITIONS[table] as TableDefinition<TableRowMap[K]>;
  const source = { ...defaultFactories[table](), ...input } as Record<string, unknown>;
  const result: Record<string, unknown> = {};

  for (const column of definition.columns) {
    const value = coerceCell(column.kind, source[column.key]);
    if (column.required && isBlank(value)) {
      throw new Error(`Kolom wajib ${definition.sheetName}.${column.header} belum diisi.`);
    }
    if (column.validationValues && !isBlank(value) && !column.validationValues.includes(String(value))) {
      throw new Error(`Nilai ${definition.sheetName}.${column.header} tidak dikenali: ${String(value)}`);
    }
    result[column.key] = value;
  }

  return result as unknown as TableRowMap[K];
}

export function decodeSheetRow<K extends TableName>(
  table: K,
  values: readonly unknown[],
  rowNumber?: number
): TableRowMap[K] {
  const definition = TABLE_DEFINITIONS[table] as TableDefinition<TableRowMap[K]>;
  const result: Record<string, unknown> = {};

  for (let index = 0; index < definition.columns.length; index += 1) {
    const column = definition.columns[index];
    const value = coerceCell(column.kind, values[index]);
    if (column.required && isBlank(value)) {
      const location = rowNumber ? ` baris ${rowNumber}` : "";
      throw new Error(`Data ${definition.sheetName}${location}: kolom ${column.header} wajib diisi.`);
    }
    if (column.validationValues && !isBlank(value) && !column.validationValues.includes(String(value))) {
      const location = rowNumber ? ` baris ${rowNumber}` : "";
      throw new Error(`Data ${definition.sheetName}${location}: nilai ${column.header} tidak valid.`);
    }
    result[column.key] = value;
  }

  return result as unknown as TableRowMap[K];
}

export function encodeSheetRow<K extends TableName>(table: K, row: TableRowMap[K]): unknown[] {
  const definition = TABLE_DEFINITIONS[table] as TableDefinition<TableRowMap[K]>;
  const source = row as unknown as Record<string, unknown>;
  return definition.columns.map((column) => {
    const value = source[column.key];
    if (value === undefined || value === null) return "";
    if (column.kind === "date") return dateToSheetSerial(value as Date);
    return value;
  });
}

export function headersFor<K extends TableName>(table: K): string[] {
  return TABLE_DEFINITIONS[table].columns.map((column) => column.header);
}
