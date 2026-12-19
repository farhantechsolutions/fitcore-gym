#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/17059d5c3a6340a7e0bbf0bbb8c7195a9ab5b036975f9248abb42f30278c5183/contract';
import endContract from '../../snapshots/17059d5c3a6340a7e0bbf0bbb8c7195a9ab5b036975f9248abb42f30278c5183/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/3bd00138cfdf48b4a6bf0161e4bdb22813a2da7755730cee69d91ef8561bd8e2/contract';
import startContract from '../../snapshots/3bd00138cfdf48b4a6bf0161e4bdb22813a2da7755730cee69d91ef8561bd8e2/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col, lit, sql } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.dropConstraint({
        schema: 'public',
        table: 'Attendance',
        constraint: 'Attendance_checkOutById_fkey',
        kind: 'foreignKey',
      }),
      this.dropConstraint({
        schema: 'public',
        table: 'Enquiry',
        constraint: 'Enquiry_assignedToId_fkey',
        kind: 'foreignKey',
      }),
      this.dropTable({ schema: 'public', table: 'Account' }),
      this.dropCheckConstraint({
        schema: 'public',
        table: 'Attendance',
        constraint: 'Attendance_source_check_1d69ea74',
      }),
      this.dropColumn({ schema: 'public', table: 'Attendance', column: 'source' }),
      this.dropIndex({
        schema: 'public',
        table: 'Attendance',
        index: 'Attendance_checkOutById_idx_5c96f0a9',
      }),
      this.dropColumn({ schema: 'public', table: 'Attendance', column: 'checkOutById' }),
      this.dropColumn({ schema: 'public', table: 'AuditLog', column: 'ipAddress' }),
      this.dropIndex({
        schema: 'public',
        table: 'Enquiry',
        index: 'Enquiry_assignedToId_idx_45a131c2',
      }),
      this.dropColumn({ schema: 'public', table: 'Enquiry', column: 'assignedToId' }),
      this.dropIndex({
        schema: 'public',
        table: 'Enquiry',
        index: 'Enquiry_convertedMemberId_idx_34484503',
      }),
      this.dropCheckConstraint({
        schema: 'public',
        table: 'Expense',
        constraint: 'Expense_category_check_440f3b98',
      }),
      this.dropCheckConstraint({
        schema: 'public',
        table: 'Expense',
        constraint: 'Expense_paymentMethod_check_ad5f9bf6',
      }),
      this.dropColumn({ schema: 'public', table: 'Expense', column: 'paymentMethod' }),
      this.dropColumn({ schema: 'public', table: 'Expense', column: 'receiptUrl' }),
      this.dropTable({ schema: 'public', table: 'FollowUp' }),
      this.dropTable({ schema: 'public', table: 'GymSetting' }),
      this.dropIndex({
        schema: 'public',
        table: 'Membership',
        index: 'Membership_endDate_idx_4a9a40fb',
      }),
      this.dropIndex({
        schema: 'public',
        table: 'Membership',
        index: 'Membership_status_idx_e98638ab',
      }),
      this.dropTable({ schema: 'public', table: 'Notification' }),
      this.dropTable({ schema: 'public', table: 'PasswordResetToken' }),
      this.dropCheckConstraint({
        schema: 'public',
        table: 'Payment',
        constraint: 'Payment_method_check_7ddde409',
      }),
      this.dropTable({ schema: 'public', table: 'RolePermission' }),
      this.dropTable({ schema: 'public', table: 'Permission' }),
      this.dropTable({ schema: 'public', table: 'Session' }),
      this.dropCheckConstraint({
        schema: 'public',
        table: 'User',
        constraint: 'User_status_check_56c81764',
      }),
      this.dropColumn({ schema: 'public', table: 'User', column: 'emailVerified' }),
      this.dropColumn({ schema: 'public', table: 'User', column: 'image' }),
      this.dropIndex({ schema: 'public', table: 'User', index: 'User_status_idx_e98638ab' }),
      this.dropColumn({ schema: 'public', table: 'User', column: 'status' }),
      this.dropTable({ schema: 'public', table: 'UserRole' }),
      this.dropTable({ schema: 'public', table: 'Role' }),
      this.dropTable({ schema: 'public', table: 'VerificationToken' }),
      this.addColumn({
        schema: 'public',
        table: 'Enquiry',
        column: col('followUpAt', 'timestamptz(3)', {
          codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
        }),
      }),
      this.addColumn({
        schema: 'public',
        table: 'Enquiry',
        column: col('interest', 'text', { codecRef: { codecId: 'pg/text@1' } }),
      }),
      this.addColumn({
        schema: 'public',
        table: 'Enquiry',
        column: col('kind', 'text', {
          notNull: true,
          default: lit('ENQUIRY'),
          codecRef: { codecId: 'pg/text@1' },
        }),
      }),
      this.addColumn({
        schema: 'public',
        table: 'Enquiry',
        column: col('notes', 'text', { codecRef: { codecId: 'pg/text@1' } }),
      }),
      this.addColumn({
        schema: 'public',
        table: 'Enquiry',
        column: col('preferredTime', 'text', { codecRef: { codecId: 'pg/text@1' } }),
      }),
      this.addColumn({
        schema: 'public',
        table: 'User',
        column: col('isActive', 'bool', {
          notNull: true,
          default: lit(true),
          codecRef: { codecId: 'pg/bool@1' },
        }),
      }),
      this.alterColumnType({
        schema: 'public',
        table: 'AuditLog',
        column: 'entityId',
        type: 'uuid',
      }),
      this.setDefault({
        schema: 'public',
        table: 'Enquiry',
        column: col('source', 'text', {
          default: lit('WEBSITE'),
          codecRef: { codecId: 'pg/text@1' },
        }),
      }),
      this.setNotNull({ schema: 'public', table: 'User', column: 'passwordHash' }),
      this.addRequiredColumnToEmptyTable({
        schema: 'public',
        table: 'User',
        column: 'role',
        type: 'text',
      }),
      this.removeStoredValue({
        schema: 'public',
        table: 'Expense',
        column: 'category',
        value: 'CLEANING',
        codecRef: { codecId: 'pg/text@1' },
        enumValue: { namespaceId: 'public', enum: 'ExpenseCategory', member: 'CLEANING' },
      }),
      this.removeStoredValue({
        schema: 'public',
        table: 'Payment',
        column: 'method',
        value: 'OTHER',
        codecRef: { codecId: 'pg/text@1' },
        enumValue: { namespaceId: 'public', enum: 'PaymentMethod', member: 'OTHER' },
      }),
      this.addCheckConstraint({
        schema: 'public',
        table: 'Attendance',
        constraint: 'Attendance_checkout_after_checkin_c0e018ed',
        expression: sql`"checkOutAt" IS NULL OR "checkOutAt" >= "checkInAt"`,
      }),
      this.addCheckConstraint({
        schema: 'public',
        table: 'Enquiry',
        constraint: 'Enquiry_kind_check_e0b9b0dc',
        expression: sql`"kind" IN ('ENQUIRY', 'FREE_TRIAL')`,
      }),
      this.addUnique({
        schema: 'public',
        table: 'Enquiry',
        constraint: 'Enquiry_convertedMemberId_key',
        columns: ['convertedMemberId'],
      }),
      this.addCheckConstraint({
        schema: 'public',
        table: 'Expense',
        constraint: 'Expense_amount_positive_ed0d10ac',
        expression: sql`"amount" > 0`,
      }),
      this.addCheckConstraint({
        schema: 'public',
        table: 'Expense',
        constraint: 'Expense_category_check_227d7912',
        expression: sql`"category" IN ('RENT', 'UTILITIES', 'EQUIPMENT', 'MAINTENANCE', 'SALARIES', 'MARKETING', 'OTHER')`,
      }),
      this.addCheckConstraint({
        schema: 'public',
        table: 'Membership',
        constraint: 'Membership_agreed_price_nonnegative_da327ef7',
        expression: sql`"agreedPrice" >= 0`,
      }),
      this.addCheckConstraint({
        schema: 'public',
        table: 'Membership',
        constraint: 'Membership_date_range_e041dc87',
        expression: sql`"endDate" > "startDate"`,
      }),
      this.addCheckConstraint({
        schema: 'public',
        table: 'MembershipFreeze',
        constraint: 'MembershipFreeze_date_range_5299bb00',
        expression: sql`"endDate" IS NULL OR "endDate" >= "startDate"`,
      }),
      this.addCheckConstraint({
        schema: 'public',
        table: 'MembershipPlan',
        constraint: 'MembershipPlan_duration_positive_539c34ff',
        expression: sql`"durationValue" > 0`,
      }),
      this.addCheckConstraint({
        schema: 'public',
        table: 'MembershipPlan',
        constraint: 'MembershipPlan_price_nonnegative_0b66b9e8',
        expression: sql`"price" >= 0`,
      }),
      this.addCheckConstraint({
        schema: 'public',
        table: 'Payment',
        constraint: 'Payment_amount_positive_ed0d10ac',
        expression: sql`"amount" > 0`,
      }),
      this.addCheckConstraint({
        schema: 'public',
        table: 'Payment',
        constraint: 'Payment_method_check_02ab1ec9',
        expression: sql`"method" IN ('CASH', 'BANK_TRANSFER', 'JAZZCASH', 'EASYPAISA')`,
      }),
      this.addCheckConstraint({
        schema: 'public',
        table: 'PaymentRefund',
        constraint: 'PaymentRefund_amount_positive_ed0d10ac',
        expression: sql`"amount" > 0`,
      }),
      this.addCheckConstraint({
        schema: 'public',
        table: 'User',
        constraint: 'User_role_check_b8159830',
        expression: sql`"role" IN ('OWNER', 'MANAGER', 'RECEPTIONIST', 'TRAINER')`,
      }),
      this.createIndex({
        schema: 'public',
        table: 'Enquiry',
        index: 'Enquiry_createdAt_idx_9575dbd7',
        columns: ['createdAt'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Enquiry',
        index: 'Enquiry_followUpAt_idx_99c7bd51',
        columns: ['followUpAt'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Expense',
        index: 'Expense_category_idx_f2600f8e',
        columns: ['category'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Member',
        index: 'Member_email_idx_46df9cad',
        columns: ['email'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Membership',
        index: 'Membership_status_endDate_idx_8842a65b',
        columns: ['status', 'endDate'],
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
